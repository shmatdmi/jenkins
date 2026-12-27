#!/usr/bin/env python3
"""Create an editable Jenkins log dashboard through Grafana's local API."""
import base64
import json
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request

raw_env = subprocess.check_output(
    ["docker", "inspect", "grafana", "--format", "{{json .Config.Env}}"], text=True
)
env = dict(item.split("=", 1) for item in json.loads(raw_env) if "=" in item)
user = env.get("GF_SECURITY_ADMIN_USER", "admin")
password = env.get("GF_SECURITY_ADMIN_PASSWORD")
if not password:
    sys.exit("Grafana admin password is not available in the container configuration")
token = base64.b64encode(f"{user}:{password}".encode()).decode()
base = "http://127.0.0.1:3000"


def api(path, method="GET", body=None):
    data = None if body is None else json.dumps(body, ensure_ascii=False).encode()
    req = urllib.request.Request(base + path, data=data, method=method)
    req.add_header("Authorization", "Basic " + token)
    if data is not None:
        req.add_header("Content-Type", "application/json")
    try:
        with urllib.request.urlopen(req, timeout=15) as response:
            return json.load(response)
    except urllib.error.HTTPError as error:
        if error.code == 404:
            return None
        sys.exit(f"Grafana API returned HTTP {error.code} for {path}")


datasource = api("/api/datasources/uid/weather-loki")
if not datasource or datasource.get("type") != "loki":
    sys.exit("Expected Loki data source was not found")

uid = "jenkins-logs"
existing = api("/api/dashboards/uid/" + uid)
if existing:
    if existing.get("dashboard", {}).get("title") == "Jenkins":
        print("An existing Jenkins dashboard already uses this UID; no changes made.")
        sys.exit(0)
    sys.exit("Dashboard UID is already in use; no changes made")

ds = {"type": "loki", "uid": "weather-loki"}
selector = '{job="jenkins"}'
errors = selector + ' |~ `(?i)\\b(ERROR|SEVERE)\\b`'
warnings = selector + ' |~ `(?i)\\b(WARN|WARNING)\\b`'
problems = selector + ' |~ `(?i)\\b(WARN|WARNING|ERROR|SEVERE)\\b`'

for expr in (selector, errors, warnings):
    query = "sum(count_over_time(" + expr + "[6h])) or vector(0)"
    path = "/api/datasources/proxy/uid/weather-loki/loki/api/v1/query?" + urllib.parse.urlencode({"query": query})
    response = api(path)
    if not response or response.get("status") != "success":
        sys.exit("Loki query validation failed")


def stat(panel_id, title, expr, x, color):
    return {
        "id": panel_id, "type": "stat", "title": title, "datasource": ds,
        "gridPos": {"h": 5, "w": 8, "x": x, "y": 0},
        "targets": [{"refId": "A", "expr": "sum(count_over_time(" + expr + "[$__range])) or vector(0)", "queryType": "instant"}],
        "fieldConfig": {"defaults": {"unit": "short", "color": {"mode": "fixed", "fixedColor": color}, "decimals": 0}, "overrides": []},
        "options": {"reduceOptions": {"values": False, "calcs": ["lastNotNull"]}, "colorMode": "value", "graphMode": "none", "textMode": "auto"},
    }


def logs(panel_id, title, expr, y, height):
    return {
        "id": panel_id, "type": "logs", "title": title, "datasource": ds,
        "gridPos": {"h": height, "w": 24, "x": 0, "y": y},
        "targets": [{"refId": "A", "expr": expr, "queryType": "range"}],
        "options": {"showTime": True, "showLabels": False, "showCommonLabels": False,
                    "wrapLogMessage": True, "prettifyLogMessage": False,
                    "sortOrder": "Descending", "enableLogDetails": True},
    }


dashboard = {
    "uid": uid, "title": "Jenkins", "tags": ["jenkins", "logs", "loki"],
    "description": "Системный журнал контейнера Jenkins, собранный через Alloy и Loki.",
    "editable": True, "timezone": "browser", "schemaVersion": 39,
    "refresh": "30s", "time": {"from": "now-6h", "to": "now"},
    "panels": [
        stat(1, "Все сообщения", selector, 0, "blue"),
        stat(2, "Строки с ERROR / SEVERE", errors, 8, "red"),
        stat(3, "Строки с WARN / WARNING", warnings, 16, "orange"),
        logs(4, "Журнал Jenkins", selector, 5, 18),
        logs(5, "Предупреждения и ошибки", problems, 23, 12),
    ],
}
result = api("/api/dashboards/db", "POST", {"dashboard": dashboard, "folderId": 0, "overwrite": False, "message": "Create Jenkins log dashboard"})
if not result or result.get("status") != "success":
    sys.exit("Grafana did not confirm dashboard creation")
check = api("/api/dashboards/uid/" + uid)
if not check or check.get("dashboard", {}).get("title") != "Jenkins" or len(check["dashboard"].get("panels", [])) != 5:
    sys.exit("The dashboard was created but could not be verified")
print(json.dumps({"status": "created", "uid": uid, "url": result.get("url"), "panel_count": len(check["dashboard"]["panels"]), "datasource": datasource.get("name")}, ensure_ascii=False))
