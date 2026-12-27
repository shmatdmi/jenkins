"""Use the existing Jenkins connection without printing its authentication data."""
import argparse
import json
import os
from pathlib import Path
import ssl
import tomllib
import xml.etree.ElementTree as ET
import zipfile
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

BASE = 'https://84.54.57.64:8282'
ROOT = Path(__file__).resolve().parents[1]


def headers():
    config = tomllib.loads((Path.home() / '.codex/config.toml').read_text(encoding='utf-8'))
    server = config['mcp_servers']['jenkins']
    result = dict(server.get('http_headers', {}))
    for name, variable in server.get('env_http_headers', {}).items():
        value = os.environ.get(variable)
        if not value:
            raise SystemExit('The environment variable for the Jenkins connection is missing: ' + variable)
        result[name] = value
    return result


AUTH = headers()
CONTEXT = ssl.create_default_context()


def request(path, data=None, content_type=None):
    outgoing = dict(AUTH)
    if content_type:
        outgoing['Content-Type'] = content_type + '; charset=UTF-8'
    if data is not None:
        try:
            crumb = json.loads(request('/crumbIssuer/api/json')[1])
            outgoing[crumb['crumbRequestField']] = crumb['crumb']
        except HTTPError as error:
            if error.code != 404:
                raise
    with urlopen(Request(BASE + path, data=data, headers=outgoing), context=CONTEXT, timeout=45) as response:
        return response.status, response.read()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('action', choices=['inspect', 'validate', 'verify-local-archive', 'create-credential', 'create-job', 'update-parameters', 'diagnose-checkout', 'cancel-duplicate-retry', 'verify'])
    args = parser.parse_args()
    if args.action == 'inspect':
        identity = json.loads(request('/whoAmI/api/json')[1])
        print(json.dumps({key: identity.get(key) for key in ['name', 'authenticated', 'anonymous']}))
        status, content = request('/api/json?tree=jobs[name,url]')
        print(content.decode())
    elif args.action == 'validate':
        body = urlencode({'jenkinsfile': (ROOT / 'sast.groovy').read_text(encoding='utf-8')}).encode()
        status, content = request('/pipeline-model-converter/validate', body, 'application/x-www-form-urlencoded')
        print(content.decode())
        if status != 200 or 'Jenkinsfile successfully validated.' not in content.decode():
            raise SystemExit(1)
    elif args.action == 'verify-local-archive':
        path = ROOT / 'tmp/sast-lfs-check.zip'
        lfs_files = ['drizzle/0009_composed_rule_catalog_70000.sql',
                     'drizzle/0010_expression_rule_catalog_150000.sql',
                     'drizzle/0014_transform_expressions_catalog_380000.sql']
        with zipfile.ZipFile(path) as archive:
            names = set(archive.namelist())
            assert not any(name in names for name in lfs_files)
            assert 'app/api/auth/login/route.ts' in names
            assert 'app/components/SastWorkspace.tsx' in names
            assert not any(name.startswith('.git/') for name in names)
            assert path.stat().st_size <= 25 * 1024 * 1024
            print(json.dumps({'files': len(names), 'zipBytes': path.stat().st_size,
                              'excludedLfsFiles': lfs_files, 'sourceFilesPresent': True}))
    elif args.action == 'create-credential':
        credential_path = '/credentials/store/system/domain/_/credential/sast-login/config.xml'
        try:
            request(credential_path)
        except HTTPError as error:
            if error.code != 404:
                raise
        else:
            raise SystemExit('Credential sast-login already exists; no changes made.')
        credential = {'credentials': {
            'scope': 'GLOBAL', 'id': 'sast-login',
            'description': 'CodeSentry SAST API: fill in the password before the first build',
            'username': 'shmatdmi', 'password': '',
            '$class': 'com.cloudbees.plugins.credentials.impl.UsernamePasswordCredentialsImpl',
        }}
        body = urlencode({'json': json.dumps(credential)}).encode()
        request('/credentials/store/system/domain/_/createCredentials', body,
                'application/x-www-form-urlencoded')
        saved = ET.fromstring(request(credential_path)[1])
        if saved.findtext('id') != 'sast-login' or saved.findtext('username') != 'shmatdmi':
            raise SystemExit('Credential verification failed.')
        print('Created sast-login: username shmatdmi; password intentionally empty.')
    elif args.action == 'create-job':
        try:
            request('/job/sast/api/json?tree=name')
        except HTTPError as error:
            if error.code != 404:
                raise
        else:
            raise SystemExit('Job sast already exists; no changes made.')
        # Copy the proven Git setup, including its credential and host verification.
        source = ET.fromstring(request('/job/sport/config.xml')[1])
        definition = source.find('definition')
        if definition is None or definition.get('class') != 'org.jenkinsci.plugins.workflow.cps.CpsScmFlowDefinition':
            raise SystemExit('Unexpected source job definition.')
        if definition.findtext('.//url') != 'https://github.com/shmatdmi/jenkins.git':
            raise SystemExit('Unexpected Git repository.')
        if definition.findtext('.//branches//name') != '*/educations':
            raise SystemExit('Unexpected Git branch.')
        definition.find('scriptPath').text = 'sast.groovy'
        job = ET.Element('flow-definition', {'plugin': 'workflow-job'})
        ET.SubElement(job, 'actions')
        ET.SubElement(job, 'description').text = (
            'SAST for shmatdmi/jenkins, branch educations. '
            'Two stages: obtain access_token; upload Git ZIP for scanning. '
            'Fill in the password in credential sast-login before the first build.')
        ET.SubElement(job, 'keepDependencies').text = 'false'
        ET.SubElement(job, 'properties')
        job.append(definition)
        ET.SubElement(job, 'triggers')
        ET.SubElement(job, 'disabled').text = 'false'
        request('/createItem?name=sast', ET.tostring(job, encoding='utf-8', xml_declaration=True),
                'application/xml')
        print('Created https://84.54.57.64:8282/job/sast/')
    elif args.action == 'update-parameters':
        original = request('/job/sast/config.xml')[1]
        job = ET.fromstring(original)
        if job.findtext('.//scriptPath') != 'sast.groovy':
            raise SystemExit('Unexpected pipeline script; no changes made.')
        backup = ROOT / 'tmp/sast-job-config.before-parameters.xml'
        if not backup.exists():
            backup.write_bytes(original)
        properties = job.find('properties')
        if properties is None:
            properties = ET.SubElement(job, 'properties')
        parameters = properties.find('hudson.model.ParametersDefinitionProperty')
        if parameters is None:
            parameters = ET.SubElement(properties, 'hudson.model.ParametersDefinitionProperty')
        definitions = parameters.find('parameterDefinitions')
        if definitions is None:
            definitions = ET.SubElement(parameters, 'parameterDefinitions')
        desired = [
            ('REPOSITORY_URL', 'https://github.com/shmatdmi/jenkins.git',
             'URL Git-репозитория для сканирования: HTTPS или SSH'),
            ('BRANCH', 'educations',
             'Название ветки для сканирования, например main или feature/my-branch'),
            ('GITHUB_API_CREDENTIALS_ID', '',
             'Для закрытого GitHub: ID Username with password, пароль — PAT. Для публичного репозитория оставьте пустым'),
            ('PROJECT_NAME', 'test new image', 'Название проекта в SAST'),
            ('RELEASE', '', 'Обязательный параметр. Укажите релиз перед запуском, например sast-104'),
        ]
        for definition in list(definitions):
            if definition.findtext('name') == 'GIT_CREDENTIALS_ID':
                definitions.remove(definition)
        for name, default, description in desired:
            for definition in list(definitions):
                if definition.findtext('name') == name:
                    definitions.remove(definition)
            definition = ET.SubElement(definitions, 'hudson.model.StringParameterDefinition')
            ET.SubElement(definition, 'name').text = name
            ET.SubElement(definition, 'description').text = description
            ET.SubElement(definition, 'defaultValue').text = default
            ET.SubElement(definition, 'trim').text = 'true'
        request('/job/sast/config.xml', ET.tostring(job, encoding='utf-8', xml_declaration=True),
                'application/xml')
        saved = ET.fromstring(request('/job/sast/config.xml')[1])
        actual = saved.findall('./properties/hudson.model.ParametersDefinitionProperty/parameterDefinitions/*')
        print(json.dumps({'parameters': [{'name': p.findtext('name'),
                                          'defaultValue': p.findtext('defaultValue'),
                                          'description': p.findtext('description')}
                                         for p in actual]}, ensure_ascii=True))
        by_name = {p.findtext('name'): p for p in actual}
        if any(name not in by_name or (by_name[name].findtext('defaultValue') or '') != default
               for name, default, description in desired):
            raise SystemExit('Saved parameter verification failed.')
    elif args.action == 'diagnose-checkout':
        script = '''
import groovy.json.JsonOutput
import jenkins.model.Jenkins
import java.lang.ProcessHandle
def j = Jenkins.get()
j.checkPermission(Jenkins.ADMINISTER)
def processes = []
def stream = ProcessHandle.allProcesses()
try {
    stream.forEach { p ->
        def info = p.info()
        def command = info.command().orElse('')
        def name = command.tokenize('/').last()
        if (name.startsWith('git')) {
            def arguments = info.arguments().orElse(new String[0])
            processes << [pid:p.pid(), parent:p.parent().isPresent() ? p.parent().get().pid() : null,
                command:name, operation:arguments.length ? arguments[0] : null,
                started:info.startInstant().isPresent() ? info.startInstant().get().toString() : null,
                cpuMillis:info.totalCpuDuration().isPresent() ? info.totalCpuDuration().get().toMillis() : null]
        }
    }
} finally { stream.close() }
def work = new File(j.rootDir, 'workspace/sast/sast-source')
def incomplete = new File(work, '.git/lfs/incomplete')
def files = incomplete.isDirectory() ? incomplete.listFiles().collect {
    [name:it.name, bytes:it.length(), modified:it.lastModified()]
} : []
def attrs = new File(work, '.gitattributes')
println JsonOutput.toJson([processes:processes, lfsDownloads:files,
    lfsAttributes:attrs.isFile() ? attrs.readLines('UTF-8').findAll { it.contains('filter=lfs') } : [],
    diskFreeBytes:j.rootDir.usableSpace])
'''
        print(request('/scriptText', urlencode({'script': script}).encode(),
                      'application/x-www-form-urlencoded')[1].decode('utf-8'))
    elif args.action == 'cancel-duplicate-retry':
        # This queue item was created by this session while build #5 was running
        # with exactly the same parameters. Leave the user's build untouched.
        item = json.loads(request('/queue/item/1611/api/json?tree=id,cancelled,executable[number],task[name]')[1])
        executable = item.get('executable')
        if executable:
            number = int(executable['number'])
            build = json.loads(request('/job/sast/' + str(number) + '/api/json?tree=queueId,building')[1])
            if build.get('queueId') != 1611:
                raise SystemExit('Queue ownership check failed; no changes made.')
            if build.get('building'):
                request('/job/sast/' + str(number) + '/stop', b'')
                print('Stopped only the duplicate retry from queue 1611: build ' + str(number))
            else:
                print('Duplicate retry already completed: build ' + str(number))
        elif item.get('cancelled'):
            print('Duplicate retry already cancelled.')
        else:
            if item.get('task', {}).get('name') != 'sast':
                raise SystemExit('Unexpected queued job; no changes made.')
            request('/queue/cancelItem?id=1611', b'')
            print('Cancelled duplicate retry in queue 1611.')
    elif args.action == 'verify':
        config = ET.fromstring(request('/job/sast/config.xml')[1])
        credential = ET.fromstring(request('/credentials/store/system/domain/_/credential/sast-login/config.xml')[1])
        details = {'job': 'sast', 'scriptPath': config.findtext('.//scriptPath'),
                   'repository': config.findtext('.//url'),
                   'branch': config.findtext('.//branches//name'),
                   'credential': {'id': credential.findtext('id'),
                                  'username': credential.findtext('username'),
                                  'type': credential.tag}}
        print(json.dumps(details, ensure_ascii=False))


if __name__ == '__main__':
    try:
        main()
    except HTTPError as error:
        raise SystemExit('Jenkins request failed with HTTP ' + str(error.code)) from None
