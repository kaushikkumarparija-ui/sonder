# ════════════════════════════════════════════════
#  SONDER — Zero-dependency static dev server
#  Usage:  powershell -ExecutionPolicy Bypass -File serve.ps1 [port]
# ════════════════════════════════════════════════
param([int]$Port = 8080)

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path

$Mime = @{
  '.html'='text/html; charset=utf-8'; '.css'='text/css; charset=utf-8';
  '.js'='application/javascript; charset=utf-8'; '.json'='application/json; charset=utf-8';
  '.png'='image/png'; '.jpg'='image/jpeg'; '.jpeg'='image/jpeg'; '.gif'='image/gif';
  '.svg'='image/svg+xml'; '.ico'='image/x-icon'; '.woff'='font/woff'; '.woff2'='font/woff2';
  '.webp'='image/webp'; '.map'='application/json'
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Prefixes.Add("http://127.0.0.1:$Port/")
try { $listener.Start() }
catch { Write-Host "Could not bind port $Port. $_"; exit 1 }

Write-Host "SONDER dev server running:"
Write-Host "   http://localhost:$Port/"
Write-Host "Serving: $Root"
Write-Host "Press Ctrl+C to stop."

while ($listener.IsListening) {
  try {
    $ctx = $listener.GetContext()
    $req = $ctx.Request
    $res = $ctx.Response

    $rel = [System.Uri]::UnescapeDataString($req.Url.AbsolutePath.TrimStart('/'))
    if ([string]::IsNullOrEmpty($rel)) { $rel = 'index.html' }
    $path = Join-Path $Root $rel
    if ((Test-Path $path -PathType Container)) { $path = Join-Path $path 'index.html' }

    if (Test-Path $path -PathType Leaf) {
      $ext = [System.IO.Path]::GetExtension($path).ToLower()
      $ct = $Mime[$ext]; if (-not $ct) { $ct = 'application/octet-stream' }
      $bytes = [System.IO.File]::ReadAllBytes($path)
      $res.ContentType = $ct
      $res.Headers.Add('Cache-Control','no-cache')
      $res.ContentLength64 = $bytes.Length
      $res.OutputStream.Write($bytes, 0, $bytes.Length)
      Write-Host ("200  /{0}" -f $rel)
    } else {
      $msg = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found: /$rel")
      $res.StatusCode = 404
      $res.OutputStream.Write($msg, 0, $msg.Length)
      Write-Host ("404  /{0}" -f $rel)
    }
    $res.OutputStream.Close()
  } catch {
    Write-Host "err: $_"
  }
}
