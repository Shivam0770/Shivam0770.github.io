# Replaces the SITE_URL placeholder (used for SEO + LinkedIn/WhatsApp link previews)
# with your real website address.
#
# Usage (from this folder):
#   powershell -ExecutionPolicy Bypass -File .\tools\set-site-url.ps1 -Url "yourname.github.io"

param(
  [Parameter(Mandatory = $true)][string]$Url
)

$host_ = ($Url -replace '^https?://', '').TrimEnd('/')
$root = Split-Path -Parent $PSScriptRoot
$files = @('index.html', 'robots.txt', 'sitemap.xml') | ForEach-Object { Join-Path $root $_ }

foreach ($f in $files) {
  $content = [System.IO.File]::ReadAllText($f)
  if ($content -notmatch 'SITE_URL') { Write-Host "Skipped (already set): $f"; continue }
  [System.IO.File]::WriteAllText($f, $content.Replace('SITE_URL', $host_), (New-Object System.Text.UTF8Encoding($false)))
  Write-Host "Updated: $f"
}
Write-Host "Done. Site URL set to https://$host_/"
