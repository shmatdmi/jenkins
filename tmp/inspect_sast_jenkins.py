import crypt
import json
import pathlib
import subprocess
import xml.etree.ElementTree as ET

home = pathlib.Path('/opt/docker/volumes/jenkins')
password_path = home / 'secrets/initialAdminPassword'
initial_password = password_path.read_text().strip() if password_path.is_file() else ''
matching_users = []
for path in (home / 'users').glob('*/config.xml'):
    user = ET.parse(path).getroot()
    hashed = user.findtext('.//passwordHash') or ''
    if initial_password and hashed.startswith('#jbcrypt:'):
        hashed = hashed[len('#jbcrypt:'):]
        if crypt.crypt(initial_password, hashed) == hashed:
            matching_users.append(user.findtext('id'))

credentials = []
credential_file = home / 'credentials.xml'
if credential_file.is_file():
    root = ET.parse(credential_file).getroot()
    for element in root.iter():
        credential_id = element.findtext('id')
        if credential_id:
            credentials.append({'id': credential_id, 'type': element.tag,
                                'description': element.findtext('description')})

job_path = home / 'jobs/sport/config.xml'
job = ET.parse(job_path).getroot()
definition = job.find('definition')
scm = definition.find('scm')
plugins = sorted(p.name.removesuffix('.jpi').removesuffix('.hpi')
                 for p in (home / 'plugins').glob('*') if p.suffix in ('.jpi', '.hpi'))
commands = subprocess.run(['docker', 'exec', 'jenkins', 'sh', '-c',
    'for x in curl jq python3 node git zip unzip; do command -v "$x" || true; done'],
    check=True, capture_output=True, text=True).stdout.splitlines()
print(json.dumps({'initial_password_matching_users': matching_users,
    'credentials': credentials,
    'scm': {'definition': definition.attrib, 'scriptPath': definition.findtext('scriptPath'),
            'url': scm.findtext('.//url'), 'credentialsId': scm.findtext('.//credentialsId'),
            'branch': scm.findtext('.//branches//name')},
    'plugins': plugins, 'commands': commands}, ensure_ascii=False, indent=2))
