
import Plot from 'react-plotly.js';

function FiyatGrafigi({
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
  return (
    <>
      <div className="teknik-gosterge-secimleri">
        <strong>Teknik Göstergeler: </strong>

        <label>
          <input
            type="checkbox"
            checked={ma20Goster}
            onChange={(e) => setMa20Goster(e.target.checked)}
          />
          MA20
        </label>

        <label>
          <input
            type="checkbox"
            checked={ma50Goster}
            onChange={(e) => setMa50Goster(e.target.checked)}
          />
          MA50
        </label>

        <label>
          <input
            type="checkbox"
            checked={rsi14Goster}
            onChange={(e) => setRsi14Goster(e.target.checked)}
          />
          RSI14
        </label>
      </div>

      <div className="teknik-gosterge-bilgilendirme">
        {ma20Goster && !ma20VerisiVar && (
          <p>
            MA20: Hesaplama için yeterli geçmiş fiyat
            verisi bulunmamaktadır.
          </p>
        )}

        {ma50Goster && !ma50VerisiVar && (
          <p>
            MA50: Hesaplama için yeterli geçmiş fiyat
            verisi bulunmamaktadır.
          </p>
        )}

        {rsi14Goster && !rsi14VerisiVar && (
          <p>
            RSI14: Hesaplama için yeterli geçmiş fiyat
            verisi bulunmamaktadır.
          </p>
        )}
      </div>

      <Plot
        data={[
          {
            x: fiyatlar.map((fiyat) => fiyat.date),
            y: fiyatlar.map((fiyat) => fiyat.close),
            type: 'scatter',
            mode: 'lines',
            name: 'Kapanış Fiyatı',
            line: {
              color: '#2563eb',
              width: 2,
            },
          },
          ...(ma20Goster && ma20VerisiVar
            ? [
                {
                  x: fiyatlar.map((fiyat) => fiyat.date),
                  y: fiyatlar.map((fiyat) => fiyat.ma20),
                  type: 'scatter',
                  mode: 'lines',
                  name: 'MA20',
                  connectgaps: false,
                  line: {
                    color: '#d97706',
                    width: 2,
                  },
                },
              ]
            : []),
          ...(ma50Goster && ma50VerisiVar
            ? [
                {
                  x: fiyatlar.map((fiyat) => fiyat.date),
                  y: fiyatlar.map((fiyat) => fiyat.ma50),
                  type: 'scatter',
                  mode: 'lines',
                  name: 'MA50',
                  connectgaps: false,
                  line: {
                    color: '#8b5cf6',
                    width: 2,
                  },
                },
              ]
            : []),
        ]}
        layout={{
          title: {
            text: `${seciliHisse} Kapanış Fiyatları`,
          },
          xaxis: {
            title: { text: 'Tarih' },
          },
          yaxis: {
            title: { text: 'Fiyat (TL)' },
          },
          autosize: true,
          hovermode: 'x unified',
          legend: {
            orientation: 'h',
          },
        }}
        useResizeHandler={true}
        style={{ width: '100%', height: '450px' }}
        config={{
          responsive: true,
          displaylogo: false,
        }}
      />

      {rsi14Goster && rsi14VerisiVar && (
        <div className="rsi-grafigi">
          <Plot
            data={[
              {
                x: fiyatlar.map((fiyat) => fiyat.date),
                y: fiyatlar.map((fiyat) => fiyat.rsi14),
                type: 'scatter',
                mode: 'lines',
                name: 'RSI14',
                connectgaps: false,
                line: {
                  color: '#8b5cf6',
                  width: 2,
                },
                hovertemplate: 'RSI14: %{y:.2f}<extra></extra>',
              },
            ]}
            layout={{
              title: {
                text: `${seciliHisse} RSI (14)`,
              },
              xaxis: {
                title: { text: 'Tarih' },
              },
              yaxis: {
                title: { text: 'RSI' },
                range: [0, 100],
                tickvals: [0, 30, 50, 70, 100],
                fixedrange: true,
              },
              shapes: [
                {
                  type: 'line',
                  xref: 'paper',
                  x0: 0,
                  x1: 1,
                  y0: 70,
                  y1: 70,
                  line: {
                    color: '#dc2626',
                    width: 1,
                    dash: 'dash',
                  },
                },
                {
                  type: 'line',
                  xref: 'paper',
                  x0: 0,
                  x1: 1,
                  y0: 30,
                  y1: 30,
                  line: {
                    color: '#16a34a',
                    width: 1,
                    dash: 'dash',
                  },
                },
              ],
              autosize: true,
              hovermode: 'x unified',
            }}
            useResizeHandler={true}
            style={{ width: '100%', height: '300px' }}
            config={{
              responsive: true,
              displaylogo: false,
            }}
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
