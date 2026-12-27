Add-Type -AssemblyName System.IO.Compression.FileSystem
$ErrorActionPreference = 'Stop'
$archivePath = Join-Path $PSScriptRoot 'test_code.zip'
$archive = [IO.Compression.ZipFile]::OpenRead($archivePath)
try {
    if ($archive.Entries.Count -ne 35) { throw 'Expected exactly 35 archive entries' }
    $sha = [Security.Cryptography.SHA256]::Create()
    try {
        foreach ($entry in $archive.Entries) {
            if ($entry.Name -notmatch '^part-\d{2}\.js$' -or $entry.Length -ge 1048576) {
                throw "Unexpected archive entry: $($entry.FullName)"
            }
            $part = Join-Path (Join-Path $PSScriptRoot 'parts') $entry.Name
            $entryStream = $entry.Open()
            try { $fromArchive = [Convert]::ToBase64String($sha.ComputeHash($entryStream)) }
            finally { $entryStream.Dispose() }
            $fileStream = [IO.File]::OpenRead($part)
            try { $fromFile = [Convert]::ToBase64String($sha.ComputeHash($fileStream)) }
            finally { $fileStream.Dispose() }
            if ($fromArchive -ne $fromFile) { throw "Hash mismatch for $($entry.Name)" }
        }
    }
    finally { $sha.Dispose() }
    Write-Output "Verified $($archive.Entries.Count) files against the split source."
}
finally { $archive.Dispose() }
Get-Item -LiteralPath $archivePath | Select-Object FullName, Length
