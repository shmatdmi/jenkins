Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem
$ErrorActionPreference = 'Stop'

$sourcePath = Join-Path $PSScriptRoot 'sast-million-lines.js'
$rangesPath = Join-Path $PSScriptRoot 'ranges-500.json'
$archivePath = Join-Path $PSScriptRoot 'test_code_500.zip'
$source = [IO.File]::ReadAllBytes($sourcePath)
$ranges = @(Get-Content -Raw -LiteralPath $rangesPath | ConvertFrom-Json)
if ($ranges.Count -ne 500) { throw 'Expected exactly 500 ranges' }

$stream = [IO.File]::Open($archivePath, [IO.FileMode]::CreateNew, [IO.FileAccess]::Write, [IO.FileShare]::None)
try {
    $archive = [IO.Compression.ZipArchive]::new($stream, [IO.Compression.ZipArchiveMode]::Create, $false)
    try {
        foreach ($range in $ranges) {
            $entry = $archive.CreateEntry([string]$range.name, [IO.Compression.CompressionLevel]::Optimal)
            $entryStream = $entry.Open()
            try {
                $header = [Text.Encoding]::ASCII.GetBytes([string]$range.header)
                $padding = [Text.Encoding]::ASCII.GetBytes(('/*' + (' ' * ([int]$range.padding - 5)) + "*/`n"))
                $entryStream.Write($header, 0, $header.Length)
                $entryStream.Write($source, [int]$range.start, [int]$range.length)
                $entryStream.Write($padding, 0, $padding.Length)
            }
            finally { $entryStream.Dispose() }
        }
    }
    finally { $archive.Dispose() }
}
finally { $stream.Dispose() }

$archive = [IO.Compression.ZipFile]::OpenRead($archivePath)
try {
    if ($archive.Entries.Count -ne 500) { throw 'Archive entry count is not 500' }
    $buffer = [byte[]]::new(65536)
    foreach ($entry in $archive.Entries) {
        if ($entry.Length -ne 921600 -or $entry.Name -notmatch '^code_\d{4}\.js$') {
            throw "Unexpected archive entry: $($entry.FullName)"
        }
        $entryStream = $entry.Open()
        try {
            $total = 0
            while (($read = $entryStream.Read($buffer, 0, $buffer.Length)) -gt 0) { $total += $read }
            if ($total -ne 921600) { throw "Unable to read complete entry: $($entry.FullName)" }
        }
        finally { $entryStream.Dispose() }
    }
    Write-Output "Verified $($archive.Entries.Count) files of 921600 bytes each."
}
finally { $archive.Dispose() }
Get-Item -LiteralPath $archivePath | Select-Object FullName, Length
