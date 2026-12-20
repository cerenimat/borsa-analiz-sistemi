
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

function HacimGrafigi({
  grafikAraligi,
  grafikDegisti,
  fiyatlar,
  seciliHisse
}) {
  const x = fiyatlar.map(f => f.date);
  const y = fiyatlar.map(f => f.volume);
  const ortalama = y.reduce((a, b) => a + b, 0) / y.length;

  return (
    <Plot
      data={[{
        x,
        y,
        type: 'bar',
        name: 'İşlem Hacmi',
        marker: { color: '#0d9488', opacity: 0.8 },
        hovertemplate: '%{y:,.0f} adet<extra>İşlem hacmi</extra>'
      }]}
      onRelayout={grafikDegisti}
      layout={{
        ...ortak,
        xaxis: {
          ...ortak.xaxis,
          automargin: false,
          range: grafikAraligi || [
            new Date(Date.parse(x[0]) - 43200000).toISOString(),
            new Date(Date.parse(x.at(-1)) + 43200000).toISOString()
          ],
          autorange: false
        },
        title: {
          text: `${seciliHisse} İşlem Hacmi`,
          font: { size: 16 }
        },
        yaxis: {
          ...koyuEksen,
          title: { text: 'İşlem Hacmi (Adet)' },
          rangemode: 'tozero',
          tickformat: '~s',
          automargin: false
        },
        shapes: Number.isFinite(ortalama) ? [{
          type: 'line',
          xref: 'paper',
          x0: 0,
          x1: 1,
          y0: ortalama,
          y1: ortalama,
          line: {
            color: '#8ea0b8',
            dash: 'dash',
            width: 1
          }
        }] : [],
        annotations: Number.isFinite(ortalama) ? [{
          xref: 'paper',
          x: 1,
          y: ortalama,
          xanchor: 'right',
          yanchor: 'bottom',
          showarrow: false,
          text: 'Ortalama: ' + ortalama.toLocaleString('tr-TR', {
            maximumFractionDigits: 0
          }) + ' adet',
          bgcolor: '#061A2E',
          font: { size: 11, color: '#e2e8f0' }
        }] : [],
        margin: { l: 95, r: 110, t: 48, b: 65 }
      }}
      useResizeHandler
      style={{ width: '100%', height: '260px' }}
      config={config}
    />
  );
}

export default HacimGrafigi;
