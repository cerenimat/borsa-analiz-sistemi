import React, { useState } from 'react';
import IsiHaritasi from './IsiHaritasi';

export default function IsiHaritasiDrawer({ onHisseSec }) {
  const [acik, setAcik] = useState(false);

  return (
    <div
      style={{
        position: 'fixed',
        top: 'calc(50% + 40px)',
        right: 0,
        transform: acik
          ? 'translate(0, -50%)'
          : 'translate(calc(100% - 44px), -50%)',
        transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {/* Sağ kenardaki tıklanabilir dikey kulakçık (aç / kapat) */}
      <button
        type="button"
        onClick={() => setAcik((onceki) => !onceki)}
        aria-label={acik ? 'Isı haritasını kapat' : 'Isı haritasını aç'}
        style={{
          width: '44px',
          height: acik ? '300px' : '260px',
          background: acik
            ? 'linear-gradient(180deg, #1e3a5f 0%, #0A2540 100%)'
            : 'linear-gradient(180deg, #0f2d4a 0%, #0A2540 100%)',
          border: '1px solid rgba(56, 189, 248, 0.45)',
          borderRight: 'none',
          borderRadius: '14px 0 0 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '-4px 0 18px rgba(0, 0, 0, 0.4)',
          userSelect: 'none',
          padding: 0,
          transition: 'height 0.25s ease, background 0.2s ease',
        }}
      >
        <span
          style={{
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)',
            color: '#f8fafc',
            fontSize: '0.88rem',
            fontWeight: 700,
            letterSpacing: '0.1em',
            whiteSpace: 'nowrap',
          }}
        >
          {acik ? '✕  KAPAT' : 'BIST 50 ISI HARİTASI'}
        </span>
      </button>

      {/* Genişletilmiş ısı haritası paneli */}
      <div
        style={{
          width: 'min(1150px, 88vw)',
          maxHeight: 'calc(100vh - 120px)',
          overflowY: 'auto',
          background: '#0A2540',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          borderRight: 'none',
          borderRadius: '14px 0 0 14px',
          padding: '16px',
          boxShadow: '-12px 0 40px rgba(0, 0, 0, 0.6)',
        }}
      >
        <IsiHaritasi
          onHisseSec={(sembol) => {
            setAcik(false);
            if (onHisseSec) onHisseSec(sembol);
          }}
        />
      </div>
    </div>
  );
}