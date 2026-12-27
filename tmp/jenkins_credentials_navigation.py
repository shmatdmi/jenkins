"""Inspect and configure the Jenkins credentials navigation without printing secrets."""
import argparse
import base64
from html.parser import HTMLParser
import json
from pathlib import Path
from urllib.parse import urlencode

from manage_sast_jenkins import request


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.current = None

    def handle_starttag(self, tag, attrs):
        if tag == 'a':
            self.current = {'href': dict(attrs).get('href', ''), 'text': ''}

    def handle_data(self, data):
        if self.current is not None:
            self.current['text'] += data

    def handle_endtag(self, tag):
        if tag == 'a' and self.current is not None:
            self.current['text'] = ' '.join(self.current['text'].split())
            if self.current['text']:
                self.links.append(self.current)
            self.current = None


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('action', choices=['inspect', 'inspect-actions', 'inspect-view', 'enable', 'verify'])
    args = parser.parse_args()
    if args.action == 'enable':
        source = (Path(__file__).resolve().parents[1] /
                  'server/init.groovy.d/20-credentials-sidebar.groovy').read_bytes()
        encoded = base64.b64encode(source).decode('ascii')
        script = '''
import groovy.json.JsonOutput
import jenkins.model.Jenkins
import java.nio.charset.StandardCharsets
def j = Jenkins.get()
j.checkPermission(Jenkins.ADMINISTER)
def source = new String(Base64.decoder.decode('SOURCE_BASE64'), StandardCharsets.UTF_8)
def parsed = new GroovyShell(j.pluginManager.uberClassLoader).parse(source)
def target = new File(j.rootDir, 'init.groovy.d/20-credentials-sidebar.groovy')
def previous = target.exists() ? target.getText('UTF-8') : null
if (previous != null && previous != source) {
    def backup = new File(target.parentFile, target.name + '.bak-' + System.currentTimeMillis())
    backup.setText(previous, 'UTF-8')
}
if (!target.parentFile.isDirectory() && !target.parentFile.mkdirs()) {
    throw new IOException('Unable to create init.groovy.d')
}
try {
    target.setText(source, 'UTF-8')
    j.actions.findAll { it.class.name == 'CredentialsSidebarShortcut' }.each { j.actions.remove(it) }
    parsed.run()
} catch (Throwable failure) {
    if (previous == null) { target.delete() } else { target.setText(previous, 'UTF-8') }
    throw failure
}
println JsonOutput.toJson([file:target.absolutePath,
    shortcutCount:j.primaryView.actions.count { it.class.name == 'CredentialsSidebarShortcut' }])
'''.replace('SOURCE_BASE64', encoded)
        print(request('/scriptText', urlencode({'script': script}).encode(),
                      'application/x-www-form-urlencoded')[1].decode('utf-8'))
        return
    if args.action == 'verify':
        status, content = request('/')
        links = Links()
        links.feed(content.decode('utf-8'))
        shortcuts = [link for link in links.links
                     if link['href'] == '/manage/credentials/' and link['text'] == 'Credentials']
        if len(shortcuts) != 1:
            raise SystemExit('Expected exactly one Credentials dashboard shortcut.')
        if request(shortcuts[0]['href'])[0] != 200:
            raise SystemExit('Credentials target is unavailable.')
        script = '''
import groovy.json.JsonOutput
import hudson.security.ACL
import jenkins.model.Jenkins
def j = Jenkins.get()
def actions = j.primaryView.actions.findAll { it.class.name == 'CredentialsSidebarShortcut' }
assert actions.size() == 1
def shortcut = actions[0]
assert shortcut.iconFileName == 'symbol-credentials plugin-credentials'
def anonymousHidden
def scope = ACL.as2(Jenkins.ANONYMOUS2)
try { anonymousHidden = shortcut.iconFileName == null } finally { scope.close() }
assert anonymousHidden
def target = new File(j.rootDir, 'init.groovy.d/20-credentials-sidebar.groovy')
assert target.isFile()
new GroovyShell(j.pluginManager.uberClassLoader).evaluate(target.getText('UTF-8'))
assert j.primaryView.actions.count { it.class.name == 'CredentialsSidebarShortcut' } == 1
println JsonOutput.toJson([persistent:true, anonymousHidden:anonymousHidden, idempotent:true])
'''
        output = request('/scriptText', urlencode({'script': script}).encode(),
                         'application/x-www-form-urlencoded')[1].decode('utf-8')
        result = json.loads(output)
        print(json.dumps({'dashboard_link': shortcuts[0], **result}))
        return
    if args.action == 'inspect-actions':
        script = '''
import groovy.json.JsonOutput
import jenkins.model.Jenkins
def j = Jenkins.get()
def actions = j.getActions().findAll { it.urlName?.contains('credentials') }.collect { a ->
    [type:a.class.name, icon:a.iconFileName, displayName:a.displayName, url:a.urlName,
     fields:a.class.declaredFields.collect { [name:it.name, type:it.type.name] }]
}
println JsonOutput.toJson([version:Jenkins.VERSION, actions:actions])
'''
        print(request('/scriptText', urlencode({'script': script}).encode(),
                      'application/x-www-form-urlencoded')[1].decode('utf-8'))
        return
    if args.action == 'inspect-view':
        script = '''
import jenkins.model.Jenkins
import hudson.model.View
import groovy.json.JsonOutput
def j = Jenkins.get()
println JsonOutput.toJson([viewActions:j.primaryView.actions.collect {
    [type:it.class.name, name:it.displayName, url:it.urlName, icon:it.iconFileName]
}])
for (path in ['/hudson/model/View/sidepanel.jelly', '/lib/hudson/actions.jelly',
              '/jenkins/model/Jenkins/sidepanel.jelly']) {
    def resource = j.pluginManager.uberClassLoader.getResource(path.substring(1))
    println 'RESOURCE ' + path
    println(resource != null ? resource.getText('UTF-8') : 'missing')
}
'''
        print(request('/scriptText', urlencode({'script': script}).encode(),
                      'application/x-www-form-urlencoded')[1].decode('utf-8'))
        return
    for path in ['/', '/manage/', '/credentials/']:
        status, content = request(path)
        links = Links()
        links.feed(content.decode('utf-8'))
        print(json.dumps({'path': path, 'status': status, 'links': links.links}, ensure_ascii=True))
    status, content = request('/pluginManager/api/json?tree=plugins[shortName,version,enabled,active]')
    plugins = json.loads(content)['plugins']
    print(json.dumps({'plugins': [p for p in plugins if p['shortName'] in
        ['credentials', 'simple-theme-plugin', 'sidebar-link', 'customizable-header']]}))


if __name__ == '__main__':
    main()
