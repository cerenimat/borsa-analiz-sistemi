import Plot from 'react-plotly.js';
const ortak = {autosize:true,paper_bgcolor:'#fff',plot_bgcolor:'#fff',separators:',.',font:{family:'Inter, Segoe UI, Arial, sans-serif',size:12,color:'#334155'},hovermode:'x unified',hoverlabel:{bgcolor:'#fff',font:{color:'#14243b'}},margin:{l:65,r:65,t:48,b:65},legend:{orientation:'h',y:-0.22},xaxis:{type:'date',tickformat:'%d.%m.%y',showgrid:false,automargin:true}};
const config = {responsive:true,displaylogo:false};
function HacimGrafigi({fiyatlar,seciliHisse}) {
 const x=fiyatlar.map(f=>f.date); const y=fiyatlar.map(f=>f.volume); const ortalama=y.reduce((a,b)=>a+b,0)/y.length;
 return <Plot data={[{x,y,type:'bar',name:'İşlem Hacmi',marker:{color:'#0d9488',opacity:0.8},hovertemplate:'%{y:,.0f} adet<extra>İşlem hacmi</extra>'}]} layout={{...ortak,title:{text:`${seciliHisse} İşlem Hacmi`,font:{size:16}},yaxis:{title:{text:'İşlem Hacmi (Adet)'},rangemode:'tozero',tickformat:'~s',gridcolor:'#e2e8f0',automargin:true},shapes:Number.isFinite(ortalama)?[{type:'line',xref:'paper',x0:0,x1:1,y0:ortalama,y1:ortalama,line:{color:'#64748b',dash:'dash',width:1}}]:[],annotations:Number.isFinite(ortalama)?[{xref:'paper',x:1,y:ortalama,xanchor:'right',yanchor:'bottom',showarrow:false,text:'Ortalama: '+ortalama.toLocaleString('tr-TR',{maximumFractionDigits:0})+' adet',bgcolor:'#fff',font:{size:11}}]:[],margin:{l:65,r:25,t:48,b:40}}} useResizeHandler style={{width:'100%',height:'260px'}} config={config}/>;
}
export default HacimGrafigi;
