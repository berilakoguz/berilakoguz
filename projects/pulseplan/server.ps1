param(
  [int]$Port = 3000
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$EnvFilePath = Join-Path $ProjectRoot ".env"
$StaticFiles = @{
  "/" = "index.html"
  "/index.html" = "index.html"
  "/styles.css" = "styles.css"
  "/app.js" = "app.js"
}

function Load-EnvFile {
  param([string]$Path)

  $values = @{}
  if (-not (Test-Path -LiteralPath $Path)) {
    return $values
  }

  Get-Content -LiteralPath $Path | ForEach-Object {
    $line = $_.Trim()

    if (-not $line -or $line.StartsWith("#")) {
      return
    }

    $parts = $line -split "=", 2
    if ($parts.Count -ne 2) {
      return
    }

    $name = $parts[0].Trim()
    $value = $parts[1].Trim().Trim("'").Trim('"')

    if ($name) {
      $values[$name] = $value
    }
  }

  return $values
}

function Get-ConfigValue {
  param(
    [hashtable]$EnvValues,
    [string]$Name,
    [string]$DefaultValue = ""
  )

  $envValue = [Environment]::GetEnvironmentVariable($Name)
  if ($envValue) {
    return $envValue
  }

  if ($EnvValues.ContainsKey($Name) -and $EnvValues[$Name]) {
    return $EnvValues[$Name]
  }

  return $DefaultValue
}

function Write-JsonResponse {
  param(
    [System.Net.HttpListenerResponse]$Response,
    [int]$StatusCode,
    $Payload
  )

  $json = $Payload | ConvertTo-Json -Depth 12
  $buffer = [System.Text.Encoding]::UTF8.GetBytes($json)
  $Response.StatusCode = $StatusCode
  $Response.ContentType = "application/json; charset=utf-8"
  $Response.ContentEncoding = [System.Text.Encoding]::UTF8
  $Response.OutputStream.Write($buffer, 0, $buffer.Length)
  $Response.Close()
}

function Write-FileResponse {
  param(
    [System.Net.HttpListenerResponse]$Response,
    [string]$FilePath
  )

  if (-not (Test-Path -LiteralPath $FilePath)) {
    Write-JsonResponse -Response $Response -StatusCode 404 -Payload @{ error = "Dosya bulunamadi." }
    return
  }

  $extension = [System.IO.Path]::GetExtension($FilePath).ToLowerInvariant()
  $contentTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".css" = "text/css; charset=utf-8"
    ".js" = "application/javascript; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
  }

  $contentType = $contentTypes[$extension]
  if (-not $contentType) {
    $contentType = "application/octet-stream"
  }

  $bytes = [System.IO.File]::ReadAllBytes($FilePath)
  $Response.StatusCode = 200
  $Response.ContentType = $contentType
  $Response.OutputStream.Write($bytes, 0, $bytes.Length)
  $Response.Close()
}

function Read-RequestJson {
  param([System.Net.HttpListenerRequest]$Request)

  $encoding = if ($Request.ContentEncoding) {
    $Request.ContentEncoding
  } else {
    [System.Text.Encoding]::UTF8
  }

  $reader = New-Object System.IO.StreamReader($Request.InputStream, $encoding)
  try {
    $body = $reader.ReadToEnd()
  } finally {
    $reader.Dispose()
  }

  if (-not $body) {
    return $null
  }

  return $body | ConvertFrom-Json
}

function Get-OpenAiPayload {
  param(
    [pscustomobject]$Task,
    [string]$Model,
    [string]$ReasoningEffort
  )

  $prompt = @"
Baslik: $($Task.title)
Notlar: $($Task.notes)
Son tarih: $($Task.dueDate)
Efor: $($Task.effort)
"@.Trim()

  $schema = @{
    type = "object"
    properties = @{
      score = @{
        type = "integer"
        minimum = 20
        maximum = 99
      }
      priority = @{
        type = "string"
        enum = @("Kritik", "Yuksek", "Orta", "Dusuk")
      }
      category = @{
        type = "string"
        enum = @("Is", "Egitim", "Saglik", "Ev", "Finans", "Kisisel", "Genel")
      }
      reasons = @{
        type = "array"
        items = @{ type = "string" }
        minItems = 3
        maxItems = 4
      }
      firstStep = @{
        type = "string"
      }
      summary = @{
        type = "string"
      }
    }
    required = @("score", "priority", "category", "reasons", "firstStep", "summary")
    additionalProperties = $false
  }

  return @{
    model = $Model
    store = $false
    max_output_tokens = 400
    reasoning = @{
      effort = $ReasoningEffort
    }
    input = @(
      @{
        role = "system"
        content = @"
You analyze to-do items for a productivity app.
Return compact JSON only.
The language of every string value must be Turkish.
Score must reflect urgency, impact, due date, and effort.
Reasons must be short and concrete.
firstStep must be a practical next action the user can start immediately.
"@.Trim()
      },
      @{
        role = "user"
        content = $prompt
      }
    )
    text = @{
      format = @{
        type = "json_schema"
        name = "todo_analysis"
        schema = $schema
        strict = $true
      }
    }
  }
}

function Invoke-OpenAiAnalysis {
  param(
    [pscustomobject]$Task,
    [string]$ApiKey,
    [string]$Model,
    [string]$ReasoningEffort
  )

  $payload = Get-OpenAiPayload -Task $Task -Model $Model -ReasoningEffort $ReasoningEffort
  $headers = @{
    Authorization = "Bearer $ApiKey"
  }

  $response = Invoke-RestMethod `
    -Method Post `
    -Uri "https://api.openai.com/v1/responses" `
    -Headers $headers `
    -ContentType "application/json" `
    -Body ($payload | ConvertTo-Json -Depth 20)

  if (-not $response.output_text) {
    throw "OpenAI yanitinda output_text bulunamadi."
  }

  return $response.output_text | ConvertFrom-Json
}

function Get-ErrorMessage {
  param([System.Exception]$Exception)

  if ($Exception.Response -and $Exception.Response.GetResponseStream) {
    $stream = $Exception.Response.GetResponseStream()
    if ($stream) {
      $reader = New-Object System.IO.StreamReader($stream)
      try {
        $body = $reader.ReadToEnd()
        if ($body) {
          return $body
        }
      } finally {
        $reader.Dispose()
      }
    }
  }

  return $Exception.Message
}

$envValues = Load-EnvFile -Path $EnvFilePath
$apiKey = Get-ConfigValue -EnvValues $envValues -Name "OPENAI_API_KEY"
$model = Get-ConfigValue -EnvValues $envValues -Name "OPENAI_MODEL" -DefaultValue "gpt-5-mini"
$reasoningEffort = Get-ConfigValue -EnvValues $envValues -Name "OPENAI_REASONING_EFFORT" -DefaultValue "minimal"

$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()

Write-Host ""
Write-Host "PulsePlan server calisiyor: http://localhost:$Port" -ForegroundColor Green
if ($apiKey) {
  Write-Host "OpenAI modeli hazir: $model" -ForegroundColor Cyan
} else {
  Write-Host "OPENAI_API_KEY bulunamadi. Uygulama yerel yedek modla acilacak." -ForegroundColor Yellow
}
Write-Host "Durdurmak icin Ctrl+C kullan." -ForegroundColor DarkGray
Write-Host ""

try {
  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response
    $path = $request.Url.AbsolutePath

    try {
      if ($request.HttpMethod -eq "GET" -and $path -eq "/api/config") {
        Write-JsonResponse -Response $response -StatusCode 200 -Payload @{
          apiConfigured = [bool]$apiKey
          model = $model
        }
        continue
      }

      if ($request.HttpMethod -eq "POST" -and $path -eq "/api/analyze") {
        if (-not $apiKey) {
          Write-JsonResponse -Response $response -StatusCode 503 -Payload @{
            error = "OPENAI_API_KEY tanimli degil. Once .env dosyasini doldur."
          }
          continue
        }

        $task = Read-RequestJson -Request $request
        if (-not $task -or -not $task.title) {
          Write-JsonResponse -Response $response -StatusCode 400 -Payload @{
            error = "Gecerli bir gorev gonderilmedi."
          }
          continue
        }

        $analysis = Invoke-OpenAiAnalysis `
          -Task $task `
          -ApiKey $apiKey `
          -Model $model `
          -ReasoningEffort $reasoningEffort

        Write-JsonResponse -Response $response -StatusCode 200 -Payload @{
          analysis = $analysis
        }
        continue
      }

      if ($request.HttpMethod -eq "GET" -and $StaticFiles.ContainsKey($path)) {
        $targetFile = Join-Path $ProjectRoot $StaticFiles[$path]
        Write-FileResponse -Response $response -FilePath $targetFile
        continue
      }

      Write-JsonResponse -Response $response -StatusCode 404 -Payload @{
        error = "Istek yolu bulunamadi."
      }
    } catch {
      Write-JsonResponse -Response $response -StatusCode 500 -Payload @{
        error = (Get-ErrorMessage -Exception $_.Exception)
      }
    }
  }
} finally {
  $listener.Stop()
  $listener.Close()
}
