
import { useState } from 'react';
import Plot from 'react-plotly.js';
import { koyuDuzen, koyuEksen } from '../plotlyTema';

const ortak = {
    ...koyuDuzen,
    autosize: true,
    hovermode: 'x unified',
    margin: { l: 65, r: 65, t: 48, b: 65 },
    legend: { orientation: 'h', y: -0.22 },
    xaxis: {
        ...koyuEksen,
        type: 'date',
        tickformat: '%d.%m.%y',
        showgrid: false,
        automargin: true
    }
};

const config = {
    responsive: true,
    displaylogo: false
};

function FiyatGrafigi({
    grafikAraligi,
    grafikDegisti,
    fiyatlar,
    seciliHisse,
    ma20Goster,
    setMa20Goster,
    ma50Goster,
    setMa50Goster,
    rsi14Goster,
    setRsi14Goster,
    ma20VerisiVar,
    ma50VerisiVar,
    rsi14VerisiVar
}) {
    const [grafikTuru, setGrafikTuru] = useState('cizgi');
    const x = fiyatlar.map(f => f.date);
    const son = fiyatlar.at(-1);
    const mumSerisi = {
        x,
        open: fiyatlar.map(f => f.open),
        high: fiyatlar.map(f => f.high),
        low: fiyatlar.map(f => f.low),
        close: fiyatlar.map(f => f.close),
        type: 'candlestick',
        name: 'Mum Grafiği',
        increasing: {
            line: { color: '#10b981' },
            fillcolor: '#10b981'
        },
        decreasing: {
            line: { color: '#ef4444' },
            fillcolor: '#ef4444'
        }
    };

    const seri = (key, name, color) => ({
        x,
        y: fiyatlar.map(f => f[key]),
        type: 'scatter',
        mode: fiyatlar.length === 1 ? 'markers' : 'lines',
        marker: { size: 6, color },
        name,
        connectgaps: false,
        line: { color, width: 2 },
        hovertemplate: '%{y:.2f} TL<extra>' + name + '</extra>'
    });

    const secimler = [
        ['MA20', ma20Goster, setMa20Goster, ma20VerisiVar],
        ['MA50', ma50Goster, setMa50Goster, ma50VerisiVar],
        ['RSI14', rsi14Goster, setRsi14Goster, rsi14VerisiVar]
    ];

    return (
        <>
            <div
                className="hizli-tarihler"
                style={{
                    display: 'flex',
                    gap: '8px',
                    marginBottom: '12px'
                }}
            >
                <button
                    type="button"
                    aria-pressed={grafikTuru === 'cizgi'}
                    onClick={() => setGrafikTuru('cizgi')}
                >
                    Çizgi Grafiği
                </button>

                <button
                    type="button"
                    aria-pressed={grafikTuru === 'mum'}
                    onClick={() => setGrafikTuru('mum')}
                >
                    Mum Grafiği
                </button>
            </div>

            <div className="teknik-gosterge-secimleri">
                <strong>Teknik Göstergeler: </strong>
                {secimler.map(([ad, checked, set]) => (
                    <label key={ad}>
                        <input
                            type="checkbox"
                            checked={checked}
                            onChange={e => set(e.target.checked)}
                        />
                        {ad}
                    </label>
                ))}
            </div>

            <div className="teknik-gosterge-bilgilendirme">
                {secimler
                    .filter(([, checked, , varMi]) => checked && !varMi)
                    .map(([ad]) => (
                        <p key={ad}>
                            {ad}: Hesaplama için yeterli geçmiş fiyat verisi bulunmamaktadır.
                        </p>
                    ))}
            </div>

            <Plot
                data={[
                    grafikTuru === 'mum'
                        ? mumSerisi
                        : seri('close', 'Kapanış Fiyatı', '#60a5fa'),
                    ...(ma20Goster && ma20VerisiVar
                        ? [seri('ma20', 'MA20', '#f59e0b')]
                        : []),
                    ...(ma50Goster && ma50VerisiVar
                        ? [seri('ma50', 'MA50', '#a78bfa')]
                        : [])
                ]}
                onRelayout={grafikDegisti}
                layout={{
                    ...ortak,
                    xaxis: {
                        ...ortak.xaxis,
                        rangeslider: { visible: false },
                        automargin: false,
                        range: grafikAraligi || [
                            new Date(Date.parse(x[0]) - 43200000).toISOString(),
                            new Date(Date.parse(x.at(-1)) + 43200000).toISOString()
                        ],
                        autorange: false
                    },
                    margin: { l: 95, r: 110, t: 48, b: 65 },
                    title: {
                        text: grafikTuru === 'mum'
                            ? `${seciliHisse} Mum Grafiği`
                            : `${seciliHisse} Kapanış Fiyatları`,
                        font: { size: 16 }
                    },
                    yaxis: {
                        ...koyuEksen,
                        title: { text: 'Fiyat (TL)' },
                        tickformat: '.2f',
                        side: 'right',
                        automargin: false,
                        standoff: 12
                    },
                    annotations: son ? [{
                        xref: 'paper',
                        x: 1,
                        y: son.close,
                        xanchor: 'right',
                        yanchor: 'bottom',
                        text: son.close.toLocaleString('tr-TR', {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                        }) + ' TL',
                        showarrow: false,
                        bgcolor: '#2563eb',
                        font: { color: '#fff', size: 11 },
                        borderpad: 4
                    }] : []
                }}
                useResizeHandler
                style={{ width: '100%', height: '370px' }}
                config={config}
            />

            {rsi14Goster && rsi14VerisiVar && (
                <div className="rsi-grafigi">
                    <Plot
                        data={[{
                            ...seri('rsi14', 'RSI14', '#a78bfa'),
                            hovertemplate: 'RSI14: %{y:.2f}<extra></extra>'
                        }]}
                        layout={{
                            ...ortak,
                            title: {
                                text: `${seciliHisse} RSI (14)`,
                                font: { size: 15 }
                            },
                            yaxis: {
                                ...koyuEksen,
                                title: { text: 'RSI' },
                                range: [0, 100],
                                tickvals: [0, 30, 50, 70, 100],
                                fixedrange: true
                            },
                            shapes: [
                                {
                                    type: 'rect',
                                    xref: 'paper',
                                    x0: 0,
                                    x1: 1,
                                    y0: 70,
                                    y1: 100,
                                    fillcolor: 'rgba(248,113,113,0.08)',
                                    line: { width: 0 },
                                    layer: 'below'
                                },
                                {
                                    type: 'rect',
                                    xref: 'paper',
                                    x0: 0,
                                    x1: 1,
                                    y0: 0,
                                    y1: 30,
                                    fillcolor: 'rgba(52,211,153,0.08)',
                                    line: { width: 0 },
                                    layer: 'below'
                                },
                                ...[[70, '#f87171'], [30, '#34d399']].map(
                                    ([y, color]) => ({
                                        type: 'line',
                                        xref: 'paper',
                                        x0: 0,
                                        x1: 1,
                                        y0: y,
                                        y1: y,
                                        line: { color, width: 1, dash: 'dash' }
                                    })
                                )
                            ]
                        }}
                        useResizeHandler
                        style={{ width: '100%', height: '260px' }}
                        config={config}
                    />
                    <p>
                        RSI değerinin 70'in üzerinde olması aşırı alım,
                        30'un altında olması aşırı satım bölgesi olarak
                        yorumlanabilir. Bu gösterge tek başına yatırım
                        kararı vermek için yeterli değildir.
                    </p>
                </div>
            )}
        </>
    );
}

export default FiyatGrafigi;
