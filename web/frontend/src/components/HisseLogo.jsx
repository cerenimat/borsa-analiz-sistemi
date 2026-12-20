import React, { useState } from 'react';

const RENK_HAVUZU = [
  '#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6',
  '#ec4899', '#14b8a6', '#f97316', '#6366f1', '#22c55e',
];

function renkSec(kod) {
  let toplam = 0;
  for (let i = 0; i < kod.length; i++) toplam += kod.charCodeAt(i);
  return RENK_HAVUZU[toplam % RENK_HAVUZU.length];
}

export default function HisseLogo({ kod, boyut = 28 }) {
  const [hata, setHata] = useState(false);
  const temizKod = (kod || '').replace('.IS', '');

  if (!hata && temizKod) {
    return (
      <img
        src={`/logos/${temizKod}.png`}
        alt={temizKod}
        onError={() => setHata(true)}
        style={{
          width: `${boyut}px`,
          height: `${boyut}px`,
          borderRadius: '50%',
          objectFit: 'contain',
          background: '#ffffff',
          padding: '2px',
          flexShrink: 0,
        }}
      />
    );
  }

  return (
    <div
      style={{
        width: `${boyut}px`,
        height: `${boyut}px`,
        borderRadius: '50%',
        background: renkSec(temizKod),
        color: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: `${Math.max(9, Math.round(boyut * 0.36))}px`,
        fontWeight: 800,
        flexShrink: 0,
      }}
    >
      {temizKod.slice(0, 2)}
    </div>
  );
}