$ErrorActionPreference = 'Stop'
$approvedRoots = @(
    'C:/Users/User/AppData/Local/Docker',
    'C:/Users/User/.VirtualBox'
) | ForEach-Object { [System.IO.Path]::GetFullPath($_).TrimEnd([char]92) }
$logPaths = @(Get-Content -LiteralPath 'C:/data/codex/jenkins/tmp/docker-vbox-log-candidates.txt' -Encoding UTF8)
$checkedLogs = @()
$skippedLogs = @()
foreach ($logPath in $logPaths) {
    $absoluteLogPath = [System.IO.Path]::GetFullPath($logPath)
    $insideApprovedRoot = $false
    foreach ($approvedRoot in $approvedRoots) {
        if ($absoluteLogPath.StartsWith($approvedRoot + [char]92, [System.StringComparison]::OrdinalIgnoreCase)) {
            $insideApprovedRoot = $true
        }
    }
    if (-not $insideApprovedRoot) { throw "Unexpected deletion target: $absoluteLogPath" }
    if (-not (Test-Path -LiteralPath $absoluteLogPath -PathType Leaf)) { continue }
    $logItem = Get-Item -LiteralPath $absoluteLogPath -Force
    if (($logItem.Attributes -band [System.IO.FileAttributes]::ReparsePoint) -ne 0) {
        throw "Refusing linked file: $absoluteLogPath"
    }
    if ($logItem.Name -notmatch '\.log(?:\.\d+)?$|\.log\.\d{8}-\d{6}\.\d+$|\.leases(?:-prev)?$|^(?:log|install-log)(?:\.\d+)?\.txt$') {
        $skippedLogs += $absoluteLogPath
        continue
    }
    if ($logItem.LastWriteTime -lt [datetime]'2026-11-07') { $checkedLogs += $logItem }
}
$freeBefore = ([System.IO.DriveInfo]::new('C:')).AvailableFreeSpace
docker scout cache prune --sboms --force
if ($LASTEXITCODE -ne 0) { throw 'Docker Scout cache cleanup failed' }
$deletedLogs = @()
$failedLogs = @()
foreach ($checkedLog in $checkedLogs) {
    try {
        Remove-Item -LiteralPath $checkedLog.FullName -Force -ErrorAction Stop
        $deletedLogs += [pscustomobject]@{Path=$checkedLog.FullName;Bytes=$checkedLog.Length}
    } catch {
        $failedLogs += [pscustomobject]@{Path=$checkedLog.FullName;Reason=$_.Exception.Message}
    }
}
$cleanupResult = [pscustomobject]@{
    DeletedLogCount=$deletedLogs.Count
    DeletedLogBytes=($deletedLogs | Measure-Object Bytes -Sum).Sum
    Failed=$failedLogs
    Skipped=$skippedLogs
    FreeSpaceChangeBytes=(([System.IO.DriveInfo]::new('C:')).AvailableFreeSpace-$freeBefore)
    DeletedLogs=$deletedLogs
}
$cleanupResult | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath 'C:/data/codex/jenkins/tmp/docker-vbox-cleanup-result.json' -Encoding UTF8
$cleanupResult | Select-Object DeletedLogCount,DeletedLogBytes,Failed,Skipped,FreeSpaceChangeBytes | ConvertTo-Json -Depth 4 -Compress
docker system df
docker ps --format 'table {{.Names}}\t{{.Status}}'
& 'C:/Program Files/Oracle/VirtualBox/VBoxManage.exe' --version
