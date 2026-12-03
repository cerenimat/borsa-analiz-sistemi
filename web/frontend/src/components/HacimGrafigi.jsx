
import Plot from 'react-plotly.js';

function HacimGrafigi({ fiyatlar, seciliHisse }) {
  return (
    <Plot
      data={[
        {
          x: fiyatlar.map((fiyat) => fiyat.date),
          y: fiyatlar.map((fiyat) => fiyat.volume),
          type: 'bar',
          name: 'İşlem Hacmi',
          marker: {
            color: '#0d9488',
          },
        },
      ]}
      layout={{
        title: {
          text: `${seciliHisse} İşlem Hacmi`,
        },
        xaxis: {
          title: { text: 'Tarih' },
        },
        yaxis: {
          title: { text: 'İşlem Hacmi (Adet)' },
        },
        autosize: true,
      }}
      useResizeHandler={true}
      style={{ width: '100%', height: '300px' }}
      config={{
        responsive: true,
        displaylogo: false,
      }}
    />
  );
}

export default HacimGrafigi;
