def hareketli_ortalama_hesapla(fiyatlar, periyot):
    sonuclar = []

    for i in range(len(fiyatlar)):
        if i + 1 < periyot:
            sonuclar.append(None)
        else:
            pencere = fiyatlar[i - periyot + 1:i + 1]
            ortalama = sum(pencere) / periyot
            sonuclar.append(ortalama)

    return sonuclar


def rsi_degeri_hesapla(ortalama_kazanc, ortalama_kayip):
    if ortalama_kazanc == 0 and ortalama_kayip == 0:
        return 50.0

    if ortalama_kayip == 0:
        return 100.0

    if ortalama_kazanc == 0:
        return 0.0

    rs = ortalama_kazanc / ortalama_kayip

    return 100 - (100 / (1 + rs))


def rsi_hesapla(fiyatlar, periyot=14):
    sonuclar = [None] * len(fiyatlar)

    if len(fiyatlar) <= periyot:
        return sonuclar

    degisimler = [
        fiyatlar[i] - fiyatlar[i - 1]
        for i in range(1, len(fiyatlar))
    ]

    kazançlar = [max(degisim, 0) for degisim in degisimler]
    kayiplar = [max(-degisim, 0) for degisim in degisimler]

    ortalama_kazanc = sum(kazançlar[:periyot]) / periyot
    ortalama_kayip = sum(kayiplar[:periyot]) / periyot

    sonuclar[periyot] = rsi_degeri_hesapla(
        ortalama_kazanc,
        ortalama_kayip
    )

    for i in range(periyot + 1, len(fiyatlar)):
        ortalama_kazanc = (
            ortalama_kazanc * (periyot - 1)
            + kazançlar[i - 1]
        ) / periyot

        ortalama_kayip = (
            ortalama_kayip * (periyot - 1)
            + kayiplar[i - 1]
        ) / periyot

        sonuclar[i] = rsi_degeri_hesapla(
            ortalama_kazanc,
            ortalama_kayip
        )

    return sonuclar
