$ErrorActionPreference = "Stop"

function Send-JsonResponse {
    param(
        [System.Net.HttpListenerContext]$Context,
        [int]$StatusCode,
        [object]$Data
    )

    $json = ConvertTo-Json -InputObject $Data -Depth 5 -Compress
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
    $Context.Response.StatusCode = $StatusCode
    $Context.Response.ContentType = "application/json; charset=utf-8"
    $Context.Response.ContentLength64 = $bytes.Length
    $Context.Response.Headers["Cache-Control"] = "no-store"
    $Context.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    $Context.Response.Close()
}

function Send-StaticFile {
    param(
        [System.Net.HttpListenerContext]$Context,
        [string]$FileName
    )

    $filePath = Join-Path (Join-Path $PSScriptRoot "src") $FileName
    if (-not (Test-Path -LiteralPath $filePath -PathType Leaf)) {
        Send-JsonResponse $Context 404 @{ error = "Tiedostoa ei löydy." }
        return
    }

    $contentType = switch ([System.IO.Path]::GetExtension($filePath)) {
        ".html" { "text/html; charset=utf-8" }
        ".css"  { "text/css; charset=utf-8" }
        ".js"   { "text/javascript; charset=utf-8" }
    }
    $bytes = [System.IO.File]::ReadAllBytes($filePath)
    $Context.Response.StatusCode = 200
    $Context.Response.ContentType = $contentType
    $Context.Response.ContentLength64 = $bytes.Length
    $Context.Response.Headers["Cache-Control"] = "no-cache"
    $Context.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    $Context.Response.Close()
}

function Handle-Request {
    param([System.Net.HttpListenerContext]$Context)

    if ($Context.Request.HttpMethod -ne "GET") {
        Send-JsonResponse $Context 405 @{ error = "Vain GET-pyynnöt ovat sallittuja." }
        return
    }

    $fileName = switch ($Context.Request.Url.AbsolutePath) {
        "/"             { "index.html" }
        "/index.html"   { "index.html" }
        "/game.html"    { "game.html" }
        "/game.css"     { "game.css" }
        "/game.js"      { "game.js" }
        "/game-data.js" { "game-data.js" }
        "/style.css"    { "style.css" }
        default         { $null }
    }

    if ($null -eq $fileName) {
        Send-JsonResponse $Context 404 @{ error = "Sivua ei löydy." }
        return
    }

    Send-StaticFile $Context $fileName
}

$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add("http://localhost:8765/")
$listener.Start()
Write-Host "Peli on osoitteessa http://localhost:8765/"
Write-Host "Pysäytä palvelin painamalla Ctrl+C."

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        try {
            Handle-Request $context
        }
        catch {
            Write-Warning ("Pyyntö epäonnistui: " + $_.Exception.Message)
            if ($context.Response.OutputStream.CanWrite) {
                Send-JsonResponse $context 500 @{ error = "Tiedoston lataus epäonnistui." }
            }
        }
    }
}
finally {
    $listener.Stop()
    $listener.Close()
}
