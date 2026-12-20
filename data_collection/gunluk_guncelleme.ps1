# Borsa veritabanını günceller. Windows Görev Zamanlayıcı her iş günü 19:00'da çalıştırır.
# 1) Fiyatlar (update.py)
# 2) KAP, haber, YouTube ve forum + BERTurk puanı (update_sentiment.py, data/work.db üzerinde)
# 3) borsa.db yedeği (son 3 yedek tutulur), sonra yeni içerikler borsa.db'ye birleştirilir (merge_sources.py)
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

function Yaz($metin) { $metin | Out-File $log -Append -Encoding utf8 }

# Bir Python betiğini çalıştırır, çıktısını loga yazar, çıkış kodunu döndürür.
function Calistir($ad, $argumanlar) {
    Yaz "----- $ad -----"
    & $python @argumanlar *>&1 | Out-File $log -Append -Encoding utf8
    $kod = $LASTEXITCODE
    Yaz "$ad cikis kodu: $kod"
    return $kod
}

$baslangic = Get-Date
$hata = 0
Yaz "===== $(Get-Date -Format 'yyyy-MM-dd HH:mm') ====="

# 1) Fiyatlar
if ((Calistir 'Fiyatlar' @('data_collection\update.py')) -ne 0) { $hata = 1 }

# 2) İçerikler ve BERTurk puanları (data\work.db'ye yazar, yenileri data\updates\ altına çıkarır)
if ((Calistir 'Haber ve duygu' @('sentiment\update_sentiment.py')) -ne 0) { $hata = 1 }

# 3) Bu çalıştırmanın çıkardığı dosyayı bul, yedek al, birleştir
$dosya = Get-ChildItem 'data\updates\update_*.db' |
    Where-Object LastWriteTime -ge $baslangic |
    Sort-Object LastWriteTime | Select-Object -Last 1

if ($dosya) {
    New-Item -ItemType Directory -Force -Path 'data\yedek' | Out-Null
    Copy-Item 'data\borsa.db' ('data\yedek\borsa_{0:yyyy-MM-dd_HHmm}.db' -f (Get-Date))
    Get-ChildItem 'data\yedek\borsa_*.db' | Sort-Object LastWriteTime -Descending |
        Select-Object -Skip 3 | Remove-Item

    if ((Calistir 'Birlestirme' @('sentiment\merge_sources.py', $dosya.FullName, '--target', 'data\borsa.db')) -ne 0) { $hata = 1 }
} else {
    Yaz 'Yeni guncelleme dosyasi olusmadi, birlestirme atlandi.'
    $hata = 1
}

Yaz "Toplam sure: $([math]::Round(((Get-Date) - $baslangic).TotalMinutes, 1)) dk"
Yaz "Cikis kodu: $hata`r`n"
exit $hata