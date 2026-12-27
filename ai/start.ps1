$ErrorActionPreference = 'Stop'
$toolRoot = if ($env:STUDYNOTE_AI_HOME) { $env:STUDYNOTE_AI_HOME } else { 'D:/tool/studynote-ai' }
$python = Join-Path $toolRoot 'venv/Scripts/python.exe'
if (!(Test-Path -LiteralPath $python)) {
    throw '请先安装 requirements.txt 中的依赖，并把 STUDYNOTE_AI_HOME 指向工具目录'
}
# 本机私有配置（不随项目分发）：STUDYNOTE_MODEL_URL / STUDYNOTE_MODEL / STUDYNOTE_MODEL_KEY
# 这里只接 OpenAI 兼容的线上 API，不下载或启动本地模型。
$onlineConfig = Join-Path $toolRoot 'online.env'
if (Test-Path -LiteralPath $onlineConfig) {
    foreach ($line in Get-Content -LiteralPath $onlineConfig) {
        $trim = $line.Trim()
        if (!$trim -or $trim.StartsWith('#')) { continue }
        $split = $trim.IndexOf('=')
        if ($split -lt 1) { continue }
        $name = $trim.Substring(0, $split).Trim()
        $value = $trim.Substring($split + 1).Trim().Trim('"')
        if ($name -in @('STUDYNOTE_MODEL_URL', 'STUDYNOTE_MODEL', 'STUDYNOTE_MODEL_KEY') -and
            ![Environment]::GetEnvironmentVariable($name)) {
            [Environment]::SetEnvironmentVariable($name, $value, 'Process')
        }
    }
}
foreach ($name in @('STUDYNOTE_MODEL_URL', 'STUDYNOTE_MODEL')) {
    if (![Environment]::GetEnvironmentVariable($name)) {
        throw "缺少 $name：请在 $onlineConfig 或环境变量中配置 OpenAI 兼容 API（本脚本不下载本地模型）"
    }
}
if (!$env:STUDYNOTE_FFMPEG) { $env:STUDYNOTE_FFMPEG = 'D:/tool/ffmpeg/bin/ffmpeg.exe' }
$env:STUDYNOTE_SPEECH_CACHE = Join-Path $toolRoot 'speech'
$speechModel = Join-Path $toolRoot 'speech/base'
if ((Test-Path "$speechModel/model.bin") -and !$env:STUDYNOTE_WHISPER) {
    $env:STUDYNOTE_WHISPER = $speechModel
}
Push-Location $PSScriptRoot
try {
    & $python -m uvicorn server:app --host 127.0.0.1 --port 18763
} finally {
    Pop-Location
}
