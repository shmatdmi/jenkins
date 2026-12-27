#!/bin/sh
set -eu
cd /opt/dcomp/monitoring-loki
stamp=$(date +%Y%m%d%H%M%S)
cp config.alloy "config.alloy.bak-$stamp"
cp docker-compose.yml "docker-compose.yml.bak-$stamp"
python3 - <<'PY'
from pathlib import Path
p = Path('config.alloy')
s = p.read_text(encoding='utf-8-sig')
if 'loki.source.docker "jenkins"' not in s:
    s += '''
discovery.docker "jenkins" {
  host = "unix:///var/run/docker.sock"
  filter {
    name = "name"
    values = ["^/jenkins$"]
  }
}
discovery.relabel "jenkins" {
  targets = discovery.docker.jenkins.targets
  rule {
    target_label = "job"
    replacement = "jenkins"
  }
}
loki.source.docker "jenkins" {
  host = "unix:///var/run/docker.sock"
  targets = discovery.relabel.jenkins.output
  forward_to = [loki.write.local.receiver]
}
'''
p.write_text(s, encoding='utf-8')
p = Path('docker-compose.yml')
s = p.read_text(encoding='utf-8-sig')
mount = '      - /var/run/docker.sock:/var/run/docker.sock:ro\n'
if mount not in s:
    s = s.replace('      - ./config.alloy:/etc/alloy/config.alloy:ro\n', '      - ./config.alloy:/etc/alloy/config.alloy:ro\n' + mount)
p.write_text(s, encoding='utf-8')
PY
if ! docker compose config -q || ! docker run --rm -v "$PWD/config.alloy:/etc/alloy/config.alloy:ro" --entrypoint /bin/alloy grafana/alloy:v1.12.2 validate /etc/alloy/config.alloy; then
  cp "config.alloy.bak-$stamp" config.alloy
  cp "docker-compose.yml.bak-$stamp" docker-compose.yml
  exit 1
fi
if ! docker compose up -d --no-deps alloy; then
  cp "config.alloy.bak-$stamp" config.alloy
  cp "docker-compose.yml.bak-$stamp" docker-compose.yml
  docker compose up -d --no-deps alloy
  exit 1
fi
echo "Backups: $stamp"
