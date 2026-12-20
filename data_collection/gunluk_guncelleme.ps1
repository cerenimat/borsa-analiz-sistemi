# Borsa veritabanını günceller. Windows Görev Zamanlayıcı her iş günü 19:00'da çalıştırır.
# Çıktı data\logs\guncelleme_YYYY-MM.log dosyasına eklenir (her ay yeni dosya).
$ErrorActionPreference = 'Continue'

$proje = Split-Path -Parent $PSScriptRoot
Set-Location $proje

$python = Join-Path $proje '.venv\Scripts\python.exe'
$logKlasoru = Join-Path $proje 'data\logs'
New-Item -ItemType Directory -Force -Path $logKlasoru | Out-Null
$log = Join-Path $logKlasoru ('guncelleme_{0:yyyy-MM}.log' -f (Get-Date))

# Türkçe karakterler log dosyasında bozulmasın.
$env:PYTHONUTF8 = '1'
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
"===== $(Get-Date -Format 'yyyy-MM-dd HH:mm') =====" | Out-File $log -Append -Encoding utf8
& $python 'data_collection\update.py' *>&1 | Out-File $log -Append -Encoding utf8
$kod = $LASTEXITCODE
"Çıkış kodu: $kod`r`n" | Out-File $log -Append -Encoding utf8

exit $kod