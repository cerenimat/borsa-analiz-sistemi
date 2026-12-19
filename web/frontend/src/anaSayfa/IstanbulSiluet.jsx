// İstanbul silueti: solda Ataşehir, ortada Boğaziçi Köprüsü, sağda Levent finans merkezi.
// Kuleler gerçek binaların (Metropol İstanbul, Sapphire, İş Kuleleri, Sabancı Center…) sadeleştirilmiş
// siluetleridir. Koordinatlar bir Python betiğiyle üretildi (1440 × 360 birimlik çizim alanı).
// Renkler `renk` prop'undan gelir (gökyüzü durumuna göre değişir),
// `kaydirma` ise fare hareketine göre katmanları kaydırarak derinlik hissi verir.
export default function IstanbulSiluet({ renk, kaydirma = { px1: 0, px2: 0, px3: 0 }, filtre = 'none' }) {
  return (
    <div className="siluet" aria-hidden="true" style={{ filter: filtre }}>
      <div className="siluet-ufuk" style={{ background: `linear-gradient(0deg, ${renk.rimGlow}, transparent)` }} />
      <svg viewBox="0 0 1440 360" preserveAspectRatio="xMidYMax slice" className="siluet-svg">
      <defs>
      <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={renk.sil1Ust} />
      <stop offset="1" stopColor={renk.sil1} />
      </linearGradient>
      <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={renk.sil2Ust} />
      <stop offset=".6" stopColor={renk.sil2} />
      </linearGradient>
      <linearGradient id="g3" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={renk.sil3Ust} />
      <stop offset=".6" stopColor={renk.sil3} />
      </linearGradient>
      <linearGradient id="cam" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={renk.camUst} />
      <stop offset="1" stopColor={renk.camAlt} />
      </linearGradient>
      <linearGradient id="camg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={renk.camAlt} />
      <stop offset="1" stopColor={renk.sil3} />
      </linearGradient>
      <pattern id="kat" width="8" height="6" patternUnits="userSpaceOnUse">
      <rect x="0" y="0" width="8" height="1" fill={renk.katCizgi} />
      </pattern>
      <linearGradient id="pus" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={renk.pus} stopOpacity="0" />
      <stop offset="1" stopColor={renk.pus} stopOpacity=".5" />
      </linearGradient>
      <linearGradient id="su" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={renk.suUst} />
      <stop offset="1" stopColor={renk.su} />
      </linearGradient>
      <radialGradient id="yans" cx="50%" cy="0%" r="100%">
      <stop offset="0" stopColor={renk.yansima} />
      <stop offset="1" stopColor={renk.yansima} stopOpacity="0" />
      </radialGradient>
      <filter id="bul" x="-5%" y="-20%" width="110%" height="140%">
      <feGaussianBlur stdDeviation="1.4 3.2" />
      </filter>
      <clipPath id="suk">
      <rect x="0" y="272" width="1440" height="88" />
      </clipPath>
      </defs>
      <g style={{ transform: `translateX(${kaydirma.px1}px)` }} className="paralaks">
      <path fill="url(#g1)" d="M0,222 C140,210 260,218 380,212 S600,204 760,212 S1000,198 1160,206 S1340,200 1440,205 L1440,274 L0,274 Z" />
      <g fill={renk.sil1Kopru}>
      <rect x="450" y="230" width="540" height="3" />
      <rect x="586" y="142" width="3" height="90" />
      <rect x="591" y="142" width="3" height="90" />
      <rect x="585" y="147" width="10" height="2.4" />
      <rect x="585" y="174" width="10" height="2.4" />
      <rect x="846" y="142" width="3" height="90" />
      <rect x="851" y="142" width="3" height="90" />
      <rect x="845" y="147" width="10" height="2.4" />
      <rect x="845" y="174" width="10" height="2.4" />
      <path d="M450,224 Q520,196 590,142 Q720,270 850,142 Q920,196 990,230" fill="none" stroke={renk.sil1Kopru} strokeWidth="1.6" />
      <path d="M600,151.5V230 M610,160.2V230 M620,168.1V230 M630,175.3V230 M640,181.8V230 M650,187.4V230 M660,192.4V230 M670,196.5V230 M680,199.9V230 M690,202.6V230 M700,204.5V230 M710,205.6V230 M720,206V230 M730,205.6V230 M740,204.5V230 M750,202.6V230 M760,199.9V230 M770,196.5V230 M780,192.4V230 M790,187.4V230 M800,181.8V230 M810,175.3V230 M820,168.1V230 M830,160.2V230 M840,151.5V230 M460,219.9V230 M470,215.5V230 M480,210.8V230 M490,205.9V230 M500,200.7V230 M510,195.2V230 M520,189.5V230 M530,183.5V230 M540,177.3V230 M550,170.7V230 M560,163.9V230 M570,156.9V230 M580,149.6V230 M860,149.6V230 M870,157V230 M880,164.2V230 M890,171.2V230 M900,178V230 M910,184.6V230 M920,191V230 M930,197.2V230 M940,203.2V230 M950,208.9V230 M960,214.5V230 M970,219.9V230 M980,225V230" fill="none" stroke={renk.sil1Kopru} strokeWidth=".6" opacity=".7" />
      </g>
      <g opacity={renk.isikOpak} fill="none" strokeLinecap="round">
      <path d="M450,224 Q520,196 590,142 Q720,270 850,142 Q920,196 990,230" stroke="#7dd3fc" strokeWidth="2.2" opacity=".85" />
      <path d="M450,231 H990" stroke="#fde68a" strokeWidth="1.6" opacity=".7" />
      <rect x="586" y="142" width="8" height="88" stroke="none" fill="#7dd3fc" opacity=".35" />
      <rect x="846" y="142" width="8" height="88" stroke="none" fill="#7dd3fc" opacity=".35" />
      </g>
      <g fill="#fde68a" opacity={renk.isikOpak}>
      <circle cx="454" cy="229" r="1.5" />
      <circle cx="466" cy="229" r="1.5" />
      <circle cx="478" cy="229" r="1.5" />
      <circle cx="490" cy="229" r="1.5" />
      <circle cx="502" cy="229" r="1.5" />
      <circle cx="514" cy="229" r="1.5" />
      <circle cx="526" cy="229" r="1.5" />
      <circle cx="538" cy="229" r="1.5" />
      <circle cx="550" cy="229" r="1.5" />
      <circle cx="562" cy="229" r="1.5" />
      <circle cx="574" cy="229" r="1.5" />
      <circle cx="586" cy="229" r="1.5" />
      <circle cx="598" cy="229" r="1.5" />
      <circle cx="610" cy="229" r="1.5" />
      <circle cx="622" cy="229" r="1.5" />
      <circle cx="634" cy="229" r="1.5" />
      <circle cx="646" cy="229" r="1.5" />
      <circle cx="658" cy="229" r="1.5" />
      <circle cx="670" cy="229" r="1.5" />
      <circle cx="682" cy="229" r="1.5" />
      <circle cx="694" cy="229" r="1.5" />
      <circle cx="706" cy="229" r="1.5" />
      <circle cx="718" cy="229" r="1.5" />
      <circle cx="730" cy="229" r="1.5" />
      <circle cx="742" cy="229" r="1.5" />
      <circle cx="754" cy="229" r="1.5" />
      <circle cx="766" cy="229" r="1.5" />
      <circle cx="778" cy="229" r="1.5" />
      <circle cx="790" cy="229" r="1.5" />
      <circle cx="802" cy="229" r="1.5" />
      <circle cx="814" cy="229" r="1.5" />
      <circle cx="826" cy="229" r="1.5" />
      <circle cx="838" cy="229" r="1.5" />
      <circle cx="850" cy="229" r="1.5" />
      <circle cx="862" cy="229" r="1.5" />
      <circle cx="874" cy="229" r="1.5" />
      <circle cx="886" cy="229" r="1.5" />
      <circle cx="898" cy="229" r="1.5" />
      <circle cx="910" cy="229" r="1.5" />
      <circle cx="922" cy="229" r="1.5" />
      <circle cx="934" cy="229" r="1.5" />
      <circle cx="946" cy="229" r="1.5" />
      <circle cx="958" cy="229" r="1.5" />
      <circle cx="970" cy="229" r="1.5" />
      <circle cx="982" cy="229" r="1.5" />
      <circle cx="590" cy="140" r="1.6" fill="#f87171" />
      <circle cx="850" cy="140" r="1.6" fill="#f87171" />
      </g>
      </g>
      <g style={{ transform: `translateX(${kaydirma.px2}px)` }} className="paralaks">
      <g fill="url(#g2)">
      <path d="M0,248 C90,240 220,236 330,238 S520,236 600,242 C630,244 650,246 664,248 L664,274 L0,274 Z" />
      <path d="M880,250 C960,244 1080,240 1200,242 S1360,244 1440,246 L1440,274 L880,274 Z" />
      <rect x="0" y="225" width="17" height="27" />
      <rect x="23" y="223" width="21" height="29" />
      <rect x="48" y="233" width="28" height="19" />
      <rect x="77" y="220" width="23" height="32" />
      <rect x="102" y="225" width="13" height="27" />
      <rect x="121" y="224" width="25" height="28" />
      <rect x="152" y="227" width="15" height="25" />
      <rect x="168" y="233" width="26" height="19" />
      <rect x="198" y="233" width="16" height="19" />
      <rect x="218" y="236" width="19" height="16" />
      <rect x="239" y="235" width="14" height="17" />
      <rect x="256" y="221" width="16" height="31" />
      <rect x="526" y="233" width="15" height="19" />
      <rect x="544" y="237" width="17" height="15" />
      <rect x="567" y="225" width="19" height="27" />
      <rect x="588" y="227" width="12" height="25" />
      <rect x="602" y="233" width="19" height="19" />
      <rect x="627" y="237" width="27" height="15" />
      <rect x="655" y="229" width="20" height="23" />
      </g>
      <g>
      <rect x="262" y="196" width="13.6" height="54" fill="url(#cam)" />
      <rect x="275.6" y="196" width="8.4" height="54" fill="url(#camg)" />
      <rect x="262" y="196" width="22" height="54" fill="url(#kat)" />
      <rect x="261" y="193" width="24" height="4" fill={renk.camAlt} />
      <rect x="288" y="176" width="16.1" height="74" fill="url(#cam)" />
      <rect x="304.1" y="176" width="9.9" height="74" fill="url(#camg)" />
      <rect x="288" y="176" width="26" height="74" fill="url(#kat)" />
      <rect x="287" y="173" width="28" height="4" fill={renk.camAlt} />
      <polygon points="318,120 348,138 318,138" fill="url(#cam)" />
      <rect x="318" y="138" width="18.6" height="112" fill="url(#cam)" />
      <rect x="336.6" y="138" width="11.4" height="112" fill="url(#camg)" />
      <rect x="318" y="138" width="30" height="112" fill="url(#kat)" />
      <polygon points="352,138 378,156 352,156" fill="url(#cam)" />
      <rect x="352" y="156" width="16.1" height="94" fill="url(#cam)" />
      <rect x="368.1" y="156" width="9.9" height="94" fill="url(#camg)" />
      <rect x="352" y="156" width="26" height="94" fill="url(#kat)" />
      <rect x="388" y="34" width="22" height="22" fill="url(#cam)" />
      <rect x="386" y="40" width="26" height="2" fill={renk.camKenar} />
      <rect x="398" y="4" width="2" height="31" fill={renk.camAlt} />
      <rect x="384" y="56" width="18.6" height="194" fill="url(#cam)" />
      <rect x="402.6" y="56" width="11.4" height="194" fill="url(#camg)" />
      <rect x="384" y="56" width="30" height="194" fill="url(#kat)" />
      <polygon points="420,180 434,150 448,180" fill="url(#cam)" />
      <rect x="420" y="180" width="17.4" height="70" fill="url(#cam)" />
      <rect x="437.4" y="180" width="10.6" height="70" fill="url(#camg)" />
      <rect x="420" y="180" width="28" height="70" fill="url(#kat)" />
      <rect x="452" y="172" width="14.9" height="78" fill="url(#cam)" />
      <rect x="466.9" y="172" width="9.1" height="78" fill="url(#camg)" />
      <rect x="452" y="172" width="24" height="78" fill="url(#kat)" />
      <rect x="451" y="169" width="26" height="4" fill={renk.camAlt} />
      <polygon points="480,188 510,206 480,206" fill="url(#cam)" />
      <rect x="480" y="206" width="18.6" height="44" fill="url(#cam)" />
      <rect x="498.6" y="206" width="11.4" height="44" fill="url(#camg)" />
      <rect x="480" y="206" width="30" height="44" fill="url(#kat)" />
      <rect x="912" y="190" width="16.1" height="60" fill="url(#cam)" />
      <rect x="928.1" y="190" width="9.9" height="60" fill="url(#camg)" />
      <rect x="912" y="190" width="26" height="60" fill="url(#kat)" />
      <rect x="911" y="187" width="28" height="4" fill={renk.camAlt} />
      <path d="M942,178 Q944,160 976,164 L976,178 Z" fill="url(#cam)" />
      <rect x="942" y="178" width="21.1" height="72" fill="url(#cam)" />
      <rect x="963.1" y="178" width="12.9" height="72" fill="url(#camg)" />
      <rect x="942" y="178" width="34" height="72" fill="url(#kat)" />
      <rect x="985" y="144" width="24" height="12" fill="url(#cam)" />
      <polygon points="988,144 997,132 1006,144" fill="url(#cam)" />
      <rect x="982" y="156" width="18.6" height="94" fill="url(#cam)" />
      <rect x="1000.6" y="156" width="11.4" height="94" fill="url(#camg)" />
      <rect x="982" y="156" width="30" height="94" fill="url(#kat)" />
      <rect x="1019" y="162" width="20" height="12" fill="url(#cam)" />
      <polygon points="1022,162 1029,150 1036,162" fill="url(#cam)" />
      <rect x="1016" y="174" width="16.1" height="76" fill="url(#cam)" />
      <rect x="1032.1" y="174" width="9.9" height="76" fill="url(#camg)" />
      <rect x="1016" y="174" width="26" height="76" fill="url(#kat)" />
      <polygon points="1050,130 1069,104 1088,130" fill="url(#cam)" />
      <rect x="1050" y="130" width="38" height="3" fill={renk.camAlt} />
      <rect x="1052" y="130" width="21.1" height="120" fill="url(#cam)" />
      <rect x="1073.1" y="130" width="12.9" height="120" fill="url(#camg)" />
      <rect x="1052" y="130" width="34" height="120" fill="url(#kat)" />
      <rect x="1092" y="150" width="18.6" height="100" fill="url(#cam)" />
      <rect x="1110.6" y="150" width="11.4" height="100" fill="url(#camg)" />
      <rect x="1092" y="150" width="30" height="100" fill="url(#kat)" />
      <rect x="1091" y="147" width="32" height="4" fill={renk.camAlt} />
      <rect x="1126" y="158" width="18.6" height="92" fill="url(#cam)" />
      <rect x="1144.6" y="158" width="11.4" height="92" fill="url(#camg)" />
      <rect x="1126" y="158" width="30" height="92" fill="url(#kat)" />
      <rect x="1125" y="155" width="32" height="4" fill={renk.camAlt} />
      <polygon points="1166,76 1196,54 1196,76" fill="url(#cam)" />
      <rect x="1193" y="14" width="2" height="42" fill={renk.camAlt} />
      <rect x="1166" y="76" width="18.6" height="174" fill="url(#cam)" />
      <rect x="1184.6" y="76" width="11.4" height="174" fill="url(#camg)" />
      <rect x="1166" y="76" width="30" height="174" fill="url(#kat)" />
      <rect x="1206" y="126" width="19.8" height="124" fill="url(#cam)" />
      <rect x="1225.8" y="126" width="12.2" height="124" fill="url(#camg)" />
      <rect x="1206" y="126" width="32" height="124" fill="url(#kat)" />
      <rect x="1205" y="123" width="34" height="4" fill={renk.camAlt} />
      <polygon points="1244,190 1270,168 1270,190" fill="url(#cam)" />
      <rect x="1267" y="128" width="2" height="42" fill={renk.camAlt} />
      <rect x="1244" y="190" width="16.1" height="60" fill="url(#cam)" />
      <rect x="1260.1" y="190" width="9.9" height="60" fill="url(#camg)" />
      <rect x="1244" y="190" width="26" height="60" fill="url(#kat)" />
      <rect x="1276" y="140" width="21.1" height="110" fill="url(#cam)" />
      <rect x="1297.1" y="140" width="12.9" height="110" fill="url(#camg)" />
      <rect x="1276" y="140" width="34" height="110" fill="url(#kat)" />
      <rect x="1275" y="137" width="36" height="4" fill={renk.camAlt} />
      <polygon points="1316,206 1328,176 1340,206" fill="url(#cam)" />
      <rect x="1316" y="206" width="14.9" height="44" fill="url(#cam)" />
      <rect x="1330.9" y="206" width="9.1" height="44" fill="url(#camg)" />
      <rect x="1316" y="206" width="24" height="44" fill="url(#kat)" />
      <rect x="1346" y="184" width="24.8" height="66" fill="url(#cam)" />
      <rect x="1370.8" y="184" width="15.2" height="66" fill="url(#camg)" />
      <rect x="1346" y="184" width="40" height="66" fill="url(#kat)" />
      <rect x="1345" y="181" width="42" height="4" fill={renk.camAlt} />
      <rect x="1392" y="196" width="18.6" height="54" fill="url(#cam)" />
      <rect x="1410.6" y="196" width="11.4" height="54" fill="url(#camg)" />
      <rect x="1392" y="196" width="30" height="54" fill="url(#kat)" />
      <rect x="1391" y="193" width="32" height="4" fill={renk.camAlt} />
      </g>
      <g fill={renk.camKenar}>
      <rect x="275" y="196" width="1.2" height="54" />
      <rect x="303.5" y="176" width="1.2" height="74" />
      <rect x="336" y="138" width="1.2" height="112" />
      <rect x="367.5" y="156" width="1.2" height="94" />
      <rect x="402" y="56" width="1.2" height="194" />
      <rect x="436.8" y="180" width="1.2" height="70" />
      <rect x="466.3" y="172" width="1.2" height="78" />
      <rect x="498" y="206" width="1.2" height="44" />
      <rect x="927.5" y="190" width="1.2" height="60" />
      <rect x="962.5" y="178" width="1.2" height="72" />
      <rect x="1000" y="156" width="1.2" height="94" />
      <rect x="1031.5" y="174" width="1.2" height="76" />
      <rect x="1072.5" y="130" width="1.2" height="120" />
      <rect x="1110" y="150" width="1.2" height="100" />
      <rect x="1144" y="158" width="1.2" height="92" />
      <rect x="1184" y="76" width="1.2" height="174" />
      <rect x="1225.2" y="126" width="1.2" height="124" />
      <rect x="1259.5" y="190" width="1.2" height="60" />
      <rect x="1296.5" y="140" width="1.2" height="110" />
      <rect x="1330.3" y="206" width="1.2" height="44" />
      <rect x="1370.2" y="184" width="1.2" height="66" />
      <rect x="1410" y="196" width="1.2" height="54" />
      </g>
      <g fill="#fde68a" opacity={renk.isikOpak}>
      <rect x="265" y="201" width="2.6" height="2.4" />
      <rect x="275" y="213" width="2.6" height="2.4" />
      <rect x="280" y="231" width="2.6" height="2.4" />
      <rect x="275" y="237" width="2.6" height="2.4" />
      <rect x="306" y="181" width="2.6" height="2.4" />
      <rect x="291" y="187" width="2.6" height="2.4" />
      <rect x="296" y="187" width="2.6" height="2.4" />
      <rect x="301" y="187" width="2.6" height="2.4" />
      <rect x="291" y="193" width="2.6" height="2.4" />
      <rect x="306" y="193" width="2.6" height="2.4" />
      <rect x="291" y="205" width="2.6" height="2.4" />
      <rect x="296" y="205" width="2.6" height="2.4" />
      <rect x="296" y="211" width="2.6" height="2.4" />
      <rect x="301" y="217" width="2.6" height="2.4" />
      <rect x="291" y="223" width="2.6" height="2.4" />
      <rect x="301" y="223" width="2.6" height="2.4" />
      <rect x="306" y="229" width="2.6" height="2.4" />
      <rect x="306" y="241" width="2.6" height="2.4" />
      <rect x="336" y="149" width="2.6" height="2.4" />
      <rect x="341" y="155" width="2.6" height="2.4" />
      <rect x="321" y="161" width="2.6" height="2.4" />
      <rect x="326" y="161" width="2.6" height="2.4" />
      <rect x="326" y="167" width="2.6" height="2.4" />
      <rect x="336" y="173" width="2.6" height="2.4" />
      <rect x="321" y="191" width="2.6" height="2.4" />
      <rect x="341" y="209" width="2.6" height="2.4" />
      <rect x="336" y="215" width="2.6" height="2.4" />
      <rect x="321" y="221" width="2.6" height="2.4" />
      <rect x="321" y="227" width="2.6" height="2.4" />
      <rect x="331" y="239" width="2.6" height="2.4" />
      <rect x="341" y="239" width="2.6" height="2.4" />
      <rect x="370" y="161" width="2.6" height="2.4" />
      <rect x="365" y="167" width="2.6" height="2.4" />
      <rect x="355" y="173" width="2.6" height="2.4" />
      <rect x="355" y="179" width="2.6" height="2.4" />
      <rect x="365" y="179" width="2.6" height="2.4" />
      <rect x="365" y="185" width="2.6" height="2.4" />
      <rect x="355" y="191" width="2.6" height="2.4" />
      <rect x="360" y="197" width="2.6" height="2.4" />
      <rect x="360" y="203" width="2.6" height="2.4" />
      <rect x="365" y="203" width="2.6" height="2.4" />
      <rect x="365" y="215" width="2.6" height="2.4" />
      <rect x="355" y="221" width="2.6" height="2.4" />
      <rect x="355" y="227" width="2.6" height="2.4" />
      <rect x="360" y="227" width="2.6" height="2.4" />
      <rect x="360" y="245" width="2.6" height="2.4" />
      <rect x="365" y="245" width="2.6" height="2.4" />
      <rect x="392" y="61" width="2.6" height="2.4" />
      <rect x="402" y="61" width="2.6" height="2.4" />
      <rect x="407" y="61" width="2.6" height="2.4" />
      <rect x="402" y="67" width="2.6" height="2.4" />
      <rect x="407" y="67" width="2.6" height="2.4" />
      <rect x="392" y="79" width="2.6" height="2.4" />
      <rect x="407" y="79" width="2.6" height="2.4" />
      <rect x="402" y="85" width="2.6" height="2.4" />
      <rect x="392" y="91" width="2.6" height="2.4" />
      <rect x="392" y="109" width="2.6" height="2.4" />
      <rect x="397" y="115" width="2.6" height="2.4" />
      <rect x="402" y="127" width="2.6" height="2.4" />
      <rect x="387" y="133" width="2.6" height="2.4" />
      <rect x="407" y="133" width="2.6" height="2.4" />
      <rect x="387" y="139" width="2.6" height="2.4" />
      <rect x="402" y="139" width="2.6" height="2.4" />
      <rect x="392" y="145" width="2.6" height="2.4" />
      <rect x="392" y="151" width="2.6" height="2.4" />
      <rect x="387" y="169" width="2.6" height="2.4" />
      <rect x="407" y="175" width="2.6" height="2.4" />
      <rect x="407" y="181" width="2.6" height="2.4" />
      <rect x="407" y="187" width="2.6" height="2.4" />
      <rect x="387" y="211" width="2.6" height="2.4" />
      <rect x="402" y="211" width="2.6" height="2.4" />
      <rect x="392" y="217" width="2.6" height="2.4" />
      <rect x="387" y="235" width="2.6" height="2.4" />
      <rect x="392" y="235" width="2.6" height="2.4" />
      <rect x="397" y="235" width="2.6" height="2.4" />
      <rect x="387" y="241" width="2.6" height="2.4" />
      <rect x="402" y="241" width="2.6" height="2.4" />
      <rect x="423" y="203" width="2.6" height="2.4" />
      <rect x="428" y="209" width="2.6" height="2.4" />
      <rect x="438" y="209" width="2.6" height="2.4" />
      <rect x="438" y="215" width="2.6" height="2.4" />
      <rect x="443" y="215" width="2.6" height="2.4" />
      <rect x="423" y="221" width="2.6" height="2.4" />
      <rect x="443" y="221" width="2.6" height="2.4" />
      <rect x="428" y="227" width="2.6" height="2.4" />
      <rect x="433" y="233" width="2.6" height="2.4" />
      <rect x="423" y="239" width="2.6" height="2.4" />
      <rect x="428" y="245" width="2.6" height="2.4" />
      <rect x="465" y="177" width="2.6" height="2.4" />
      <rect x="470" y="183" width="2.6" height="2.4" />
      <rect x="460" y="189" width="2.6" height="2.4" />
      <rect x="465" y="195" width="2.6" height="2.4" />
      <rect x="455" y="207" width="2.6" height="2.4" />
      <rect x="465" y="207" width="2.6" height="2.4" />
      <rect x="465" y="213" width="2.6" height="2.4" />
      <rect x="455" y="219" width="2.6" height="2.4" />
      <rect x="455" y="237" width="2.6" height="2.4" />
      <rect x="455" y="243" width="2.6" height="2.4" />
      <rect x="483" y="211" width="2.6" height="2.4" />
      <rect x="503" y="229" width="2.6" height="2.4" />
      <rect x="915" y="195" width="2.6" height="2.4" />
      <rect x="920" y="225" width="2.6" height="2.4" />
      <rect x="930" y="225" width="2.6" height="2.4" />
      <rect x="915" y="231" width="2.6" height="2.4" />
      <rect x="920" y="231" width="2.6" height="2.4" />
      <rect x="915" y="237" width="2.6" height="2.4" />
      <rect x="925" y="237" width="2.6" height="2.4" />
      <rect x="955" y="183" width="2.6" height="2.4" />
      <rect x="945" y="195" width="2.6" height="2.4" />
      <rect x="955" y="201" width="2.6" height="2.4" />
      <rect x="965" y="201" width="2.6" height="2.4" />
      <rect x="950" y="207" width="2.6" height="2.4" />
      <rect x="960" y="207" width="2.6" height="2.4" />
      <rect x="960" y="213" width="2.6" height="2.4" />
      <rect x="970" y="213" width="2.6" height="2.4" />
      <rect x="960" y="231" width="2.6" height="2.4" />
      <rect x="960" y="237" width="2.6" height="2.4" />
      <rect x="955" y="243" width="2.6" height="2.4" />
      <rect x="985" y="161" width="2.6" height="2.4" />
      <rect x="995" y="161" width="2.6" height="2.4" />
      <rect x="985" y="167" width="2.6" height="2.4" />
      <rect x="995" y="167" width="2.6" height="2.4" />
      <rect x="985" y="173" width="2.6" height="2.4" />
      <rect x="985" y="185" width="2.6" height="2.4" />
      <rect x="1005" y="185" width="2.6" height="2.4" />
      <rect x="990" y="191" width="2.6" height="2.4" />
      <rect x="995" y="197" width="2.6" height="2.4" />
      <rect x="1005" y="197" width="2.6" height="2.4" />
      <rect x="985" y="203" width="2.6" height="2.4" />
      <rect x="995" y="227" width="2.6" height="2.4" />
      <rect x="1000" y="239" width="2.6" height="2.4" />
      <rect x="1034" y="191" width="2.6" height="2.4" />
      <rect x="1029" y="197" width="2.6" height="2.4" />
      <rect x="1034" y="209" width="2.6" height="2.4" />
      <rect x="1019" y="221" width="2.6" height="2.4" />
      <rect x="1019" y="227" width="2.6" height="2.4" />
      <rect x="1024" y="233" width="2.6" height="2.4" />
      <rect x="1024" y="239" width="2.6" height="2.4" />
      <rect x="1034" y="245" width="2.6" height="2.4" />
      <rect x="1070" y="135" width="2.6" height="2.4" />
      <rect x="1075" y="135" width="2.6" height="2.4" />
      <rect x="1080" y="135" width="2.6" height="2.4" />
      <rect x="1070" y="147" width="2.6" height="2.4" />
      <rect x="1075" y="147" width="2.6" height="2.4" />
      <rect x="1055" y="153" width="2.6" height="2.4" />
      <rect x="1055" y="159" width="2.6" height="2.4" />
      <rect x="1075" y="165" width="2.6" height="2.4" />
      <rect x="1060" y="177" width="2.6" height="2.4" />
      <rect x="1075" y="189" width="2.6" height="2.4" />
      <rect x="1080" y="195" width="2.6" height="2.4" />
      <rect x="1080" y="207" width="2.6" height="2.4" />
      <rect x="1075" y="219" width="2.6" height="2.4" />
      <rect x="1065" y="231" width="2.6" height="2.4" />
      <rect x="1075" y="231" width="2.6" height="2.4" />
      <rect x="1080" y="237" width="2.6" height="2.4" />
      <rect x="1105" y="161" width="2.6" height="2.4" />
      <rect x="1115" y="161" width="2.6" height="2.4" />
      <rect x="1095" y="179" width="2.6" height="2.4" />
      <rect x="1115" y="179" width="2.6" height="2.4" />
      <rect x="1100" y="185" width="2.6" height="2.4" />
      <rect x="1105" y="185" width="2.6" height="2.4" />
      <rect x="1110" y="209" width="2.6" height="2.4" />
      <rect x="1110" y="215" width="2.6" height="2.4" />
      <rect x="1110" y="221" width="2.6" height="2.4" />
      <rect x="1095" y="227" width="2.6" height="2.4" />
      <rect x="1100" y="239" width="2.6" height="2.4" />
      <rect x="1115" y="245" width="2.6" height="2.4" />
      <rect x="1134" y="175" width="2.6" height="2.4" />
      <rect x="1139" y="175" width="2.6" height="2.4" />
      <rect x="1134" y="181" width="2.6" height="2.4" />
      <rect x="1149" y="187" width="2.6" height="2.4" />
      <rect x="1139" y="193" width="2.6" height="2.4" />
      <rect x="1129" y="205" width="2.6" height="2.4" />
      <rect x="1149" y="205" width="2.6" height="2.4" />
      <rect x="1144" y="211" width="2.6" height="2.4" />
      <rect x="1134" y="229" width="2.6" height="2.4" />
      <rect x="1129" y="241" width="2.6" height="2.4" />
      <rect x="1169" y="87" width="2.6" height="2.4" />
      <rect x="1179" y="87" width="2.6" height="2.4" />
      <rect x="1189" y="87" width="2.6" height="2.4" />
      <rect x="1174" y="93" width="2.6" height="2.4" />
      <rect x="1184" y="93" width="2.6" height="2.4" />
      <rect x="1179" y="99" width="2.6" height="2.4" />
      <rect x="1174" y="105" width="2.6" height="2.4" />
      <rect x="1179" y="105" width="2.6" height="2.4" />
      <rect x="1184" y="105" width="2.6" height="2.4" />
      <rect x="1179" y="111" width="2.6" height="2.4" />
      <rect x="1169" y="117" width="2.6" height="2.4" />
      <rect x="1184" y="129" width="2.6" height="2.4" />
      <rect x="1189" y="129" width="2.6" height="2.4" />
      <rect x="1169" y="147" width="2.6" height="2.4" />
      <rect x="1189" y="147" width="2.6" height="2.4" />
      <rect x="1169" y="159" width="2.6" height="2.4" />
      <rect x="1189" y="165" width="2.6" height="2.4" />
      <rect x="1184" y="177" width="2.6" height="2.4" />
      <rect x="1169" y="183" width="2.6" height="2.4" />
      <rect x="1179" y="183" width="2.6" height="2.4" />
      <rect x="1174" y="189" width="2.6" height="2.4" />
      <rect x="1189" y="189" width="2.6" height="2.4" />
      <rect x="1179" y="201" width="2.6" height="2.4" />
      <rect x="1184" y="207" width="2.6" height="2.4" />
      <rect x="1179" y="219" width="2.6" height="2.4" />
      <rect x="1184" y="237" width="2.6" height="2.4" />
      <rect x="1179" y="243" width="2.6" height="2.4" />
      <rect x="1184" y="243" width="2.6" height="2.4" />
      <rect x="1214" y="131" width="2.6" height="2.4" />
      <rect x="1224" y="131" width="2.6" height="2.4" />
      <rect x="1219" y="137" width="2.6" height="2.4" />
      <rect x="1214" y="149" width="2.6" height="2.4" />
      <rect x="1219" y="149" width="2.6" height="2.4" />
      <rect x="1224" y="155" width="2.6" height="2.4" />
      <rect x="1214" y="161" width="2.6" height="2.4" />
      <rect x="1219" y="167" width="2.6" height="2.4" />
      <rect x="1224" y="179" width="2.6" height="2.4" />
      <rect x="1214" y="185" width="2.6" height="2.4" />
      <rect x="1224" y="185" width="2.6" height="2.4" />
      <rect x="1234" y="191" width="2.6" height="2.4" />
      <rect x="1234" y="197" width="2.6" height="2.4" />
      <rect x="1209" y="203" width="2.6" height="2.4" />
      <rect x="1234" y="203" width="2.6" height="2.4" />
      <rect x="1214" y="209" width="2.6" height="2.4" />
      <rect x="1224" y="209" width="2.6" height="2.4" />
      <rect x="1219" y="215" width="2.6" height="2.4" />
      <rect x="1224" y="215" width="2.6" height="2.4" />
      <rect x="1229" y="215" width="2.6" height="2.4" />
      <rect x="1209" y="221" width="2.6" height="2.4" />
      <rect x="1229" y="227" width="2.6" height="2.4" />
      <rect x="1229" y="233" width="2.6" height="2.4" />
      <rect x="1219" y="239" width="2.6" height="2.4" />
      <rect x="1247" y="195" width="2.6" height="2.4" />
      <rect x="1262" y="201" width="2.6" height="2.4" />
      <rect x="1262" y="207" width="2.6" height="2.4" />
      <rect x="1257" y="213" width="2.6" height="2.4" />
      <rect x="1252" y="219" width="2.6" height="2.4" />
      <rect x="1262" y="219" width="2.6" height="2.4" />
      <rect x="1247" y="225" width="2.6" height="2.4" />
      <rect x="1262" y="231" width="2.6" height="2.4" />
      <rect x="1294" y="157" width="2.6" height="2.4" />
      <rect x="1304" y="157" width="2.6" height="2.4" />
      <rect x="1289" y="163" width="2.6" height="2.4" />
      <rect x="1304" y="169" width="2.6" height="2.4" />
      <rect x="1279" y="175" width="2.6" height="2.4" />
      <rect x="1289" y="175" width="2.6" height="2.4" />
      <rect x="1299" y="175" width="2.6" height="2.4" />
      <rect x="1289" y="193" width="2.6" height="2.4" />
      <rect x="1299" y="193" width="2.6" height="2.4" />
      <rect x="1304" y="193" width="2.6" height="2.4" />
      <rect x="1279" y="199" width="2.6" height="2.4" />
      <rect x="1294" y="199" width="2.6" height="2.4" />
      <rect x="1289" y="205" width="2.6" height="2.4" />
      <rect x="1304" y="205" width="2.6" height="2.4" />
      <rect x="1279" y="211" width="2.6" height="2.4" />
      <rect x="1294" y="211" width="2.6" height="2.4" />
      <rect x="1299" y="211" width="2.6" height="2.4" />
      <rect x="1289" y="217" width="2.6" height="2.4" />
      <rect x="1299" y="217" width="2.6" height="2.4" />
      <rect x="1304" y="217" width="2.6" height="2.4" />
      <rect x="1279" y="223" width="2.6" height="2.4" />
      <rect x="1289" y="223" width="2.6" height="2.4" />
      <rect x="1294" y="229" width="2.6" height="2.4" />
      <rect x="1289" y="235" width="2.6" height="2.4" />
      <rect x="1294" y="235" width="2.6" height="2.4" />
      <rect x="1304" y="235" width="2.6" height="2.4" />
      <rect x="1319" y="211" width="2.6" height="2.4" />
      <rect x="1319" y="217" width="2.6" height="2.4" />
      <rect x="1329" y="223" width="2.6" height="2.4" />
      <rect x="1334" y="235" width="2.6" height="2.4" />
      <rect x="1324" y="241" width="2.6" height="2.4" />
      <rect x="1329" y="241" width="2.6" height="2.4" />
      <rect x="1374" y="189" width="2.6" height="2.4" />
      <rect x="1379" y="189" width="2.6" height="2.4" />
      <rect x="1359" y="195" width="2.6" height="2.4" />
      <rect x="1364" y="195" width="2.6" height="2.4" />
      <rect x="1374" y="195" width="2.6" height="2.4" />
      <rect x="1379" y="195" width="2.6" height="2.4" />
      <rect x="1349" y="201" width="2.6" height="2.4" />
      <rect x="1369" y="201" width="2.6" height="2.4" />
      <rect x="1364" y="207" width="2.6" height="2.4" />
      <rect x="1354" y="213" width="2.6" height="2.4" />
      <rect x="1364" y="213" width="2.6" height="2.4" />
      <rect x="1359" y="219" width="2.6" height="2.4" />
      <rect x="1379" y="219" width="2.6" height="2.4" />
      <rect x="1369" y="225" width="2.6" height="2.4" />
      <rect x="1359" y="237" width="2.6" height="2.4" />
      <rect x="1374" y="237" width="2.6" height="2.4" />
      <rect x="1349" y="243" width="2.6" height="2.4" />
      <rect x="1405" y="201" width="2.6" height="2.4" />
      <rect x="1395" y="207" width="2.6" height="2.4" />
      <rect x="1410" y="207" width="2.6" height="2.4" />
      <rect x="1405" y="219" width="2.6" height="2.4" />
      <rect x="1405" y="231" width="2.6" height="2.4" />
      <rect x="57" y="235" width="2" height="2.6" />
      <rect x="83" y="229" width="2" height="2.6" />
      <rect x="133" y="241" width="2" height="2.6" />
      <rect x="155" y="230" width="2" height="2.6" />
      <rect x="180" y="241" width="2" height="2.6" />
      <rect x="247" y="238" width="2" height="2.6" />
      <rect x="263" y="237" width="2" height="2.6" />
      <rect x="530" y="241" width="2" height="2.6" />
      <rect x="593" y="239" width="2" height="2.6" />
      <rect x="611" y="241" width="2" height="2.6" />
      <rect x="660" y="233" width="2" height="2.6" />
      </g>
      <g fill="#f87171" opacity={renk.isikOpak}>
      <circle cx="399" cy="3" r="1.8" />
      <circle cx="997" cy="131" r="1.4" />
      <circle cx="1029" cy="149" r="1.4" />
      <circle cx="1069" cy="103" r="1.6" />
      <circle cx="1194" cy="13" r="1.8" />
      <circle cx="1268" cy="127" r="1.8" />
      </g>
      </g>
      <rect x="0" y="160" width="1440" height="112" fill="url(#pus)" />
      <rect x="0" y="272" width="1440" height="88" fill="url(#su)" />
      <g clipPath="url(#suk)" opacity=".42">
      <g transform="translate(0,546) scale(1,-1)" filter="url(#bul)">
      <path fill="url(#g1)" d="M0,222 C140,210 260,218 380,212 S600,204 760,212 S1000,198 1160,206 S1340,200 1440,205 L1440,274 L0,274 Z" />
      <g fill={renk.sil1Kopru}>
      <rect x="450" y="230" width="540" height="3" />
      <rect x="586" y="142" width="3" height="90" />
      <rect x="591" y="142" width="3" height="90" />
      <rect x="585" y="147" width="10" height="2.4" />
      <rect x="585" y="174" width="10" height="2.4" />
      <rect x="846" y="142" width="3" height="90" />
      <rect x="851" y="142" width="3" height="90" />
      <rect x="845" y="147" width="10" height="2.4" />
      <rect x="845" y="174" width="10" height="2.4" />
      <path d="M450,224 Q520,196 590,142 Q720,270 850,142 Q920,196 990,230" fill="none" stroke={renk.sil1Kopru} strokeWidth="1.6" />
      <path d="M600,151.5V230 M610,160.2V230 M620,168.1V230 M630,175.3V230 M640,181.8V230 M650,187.4V230 M660,192.4V230 M670,196.5V230 M680,199.9V230 M690,202.6V230 M700,204.5V230 M710,205.6V230 M720,206V230 M730,205.6V230 M740,204.5V230 M750,202.6V230 M760,199.9V230 M770,196.5V230 M780,192.4V230 M790,187.4V230 M800,181.8V230 M810,175.3V230 M820,168.1V230 M830,160.2V230 M840,151.5V230 M460,219.9V230 M470,215.5V230 M480,210.8V230 M490,205.9V230 M500,200.7V230 M510,195.2V230 M520,189.5V230 M530,183.5V230 M540,177.3V230 M550,170.7V230 M560,163.9V230 M570,156.9V230 M580,149.6V230 M860,149.6V230 M870,157V230 M880,164.2V230 M890,171.2V230 M900,178V230 M910,184.6V230 M920,191V230 M930,197.2V230 M940,203.2V230 M950,208.9V230 M960,214.5V230 M970,219.9V230 M980,225V230" fill="none" stroke={renk.sil1Kopru} strokeWidth=".6" opacity=".7" />
      </g>
      <g opacity={renk.isikOpak} fill="none" strokeLinecap="round">
      <path d="M450,224 Q520,196 590,142 Q720,270 850,142 Q920,196 990,230" stroke="#7dd3fc" strokeWidth="2.2" opacity=".85" />
      <path d="M450,231 H990" stroke="#fde68a" strokeWidth="1.6" opacity=".7" />
      <rect x="586" y="142" width="8" height="88" stroke="none" fill="#7dd3fc" opacity=".35" />
      <rect x="846" y="142" width="8" height="88" stroke="none" fill="#7dd3fc" opacity=".35" />
      </g>
      <g fill="#fde68a" opacity={renk.isikOpak}>
      <circle cx="454" cy="229" r="1.5" />
      <circle cx="466" cy="229" r="1.5" />
      <circle cx="478" cy="229" r="1.5" />
      <circle cx="490" cy="229" r="1.5" />
      <circle cx="502" cy="229" r="1.5" />
      <circle cx="514" cy="229" r="1.5" />
      <circle cx="526" cy="229" r="1.5" />
      <circle cx="538" cy="229" r="1.5" />
      <circle cx="550" cy="229" r="1.5" />
      <circle cx="562" cy="229" r="1.5" />
      <circle cx="574" cy="229" r="1.5" />
      <circle cx="586" cy="229" r="1.5" />
      <circle cx="598" cy="229" r="1.5" />
      <circle cx="610" cy="229" r="1.5" />
      <circle cx="622" cy="229" r="1.5" />
      <circle cx="634" cy="229" r="1.5" />
      <circle cx="646" cy="229" r="1.5" />
      <circle cx="658" cy="229" r="1.5" />
      <circle cx="670" cy="229" r="1.5" />
      <circle cx="682" cy="229" r="1.5" />
      <circle cx="694" cy="229" r="1.5" />
      <circle cx="706" cy="229" r="1.5" />
      <circle cx="718" cy="229" r="1.5" />
      <circle cx="730" cy="229" r="1.5" />
      <circle cx="742" cy="229" r="1.5" />
      <circle cx="754" cy="229" r="1.5" />
      <circle cx="766" cy="229" r="1.5" />
      <circle cx="778" cy="229" r="1.5" />
      <circle cx="790" cy="229" r="1.5" />
      <circle cx="802" cy="229" r="1.5" />
      <circle cx="814" cy="229" r="1.5" />
      <circle cx="826" cy="229" r="1.5" />
      <circle cx="838" cy="229" r="1.5" />
      <circle cx="850" cy="229" r="1.5" />
      <circle cx="862" cy="229" r="1.5" />
      <circle cx="874" cy="229" r="1.5" />
      <circle cx="886" cy="229" r="1.5" />
      <circle cx="898" cy="229" r="1.5" />
      <circle cx="910" cy="229" r="1.5" />
      <circle cx="922" cy="229" r="1.5" />
      <circle cx="934" cy="229" r="1.5" />
      <circle cx="946" cy="229" r="1.5" />
      <circle cx="958" cy="229" r="1.5" />
      <circle cx="970" cy="229" r="1.5" />
      <circle cx="982" cy="229" r="1.5" />
      <circle cx="590" cy="140" r="1.6" fill="#f87171" />
      <circle cx="850" cy="140" r="1.6" fill="#f87171" />
      </g>
      <g fill="url(#g2)">
      <path d="M0,248 C90,240 220,236 330,238 S520,236 600,242 C630,244 650,246 664,248 L664,274 L0,274 Z" />
      <path d="M880,250 C960,244 1080,240 1200,242 S1360,244 1440,246 L1440,274 L880,274 Z" />
      <rect x="0" y="225" width="17" height="27" />
      <rect x="23" y="223" width="21" height="29" />
      <rect x="48" y="233" width="28" height="19" />
      <rect x="77" y="220" width="23" height="32" />
      <rect x="102" y="225" width="13" height="27" />
      <rect x="121" y="224" width="25" height="28" />
      <rect x="152" y="227" width="15" height="25" />
      <rect x="168" y="233" width="26" height="19" />
      <rect x="198" y="233" width="16" height="19" />
      <rect x="218" y="236" width="19" height="16" />
      <rect x="239" y="235" width="14" height="17" />
      <rect x="256" y="221" width="16" height="31" />
      <rect x="526" y="233" width="15" height="19" />
      <rect x="544" y="237" width="17" height="15" />
      <rect x="567" y="225" width="19" height="27" />
      <rect x="588" y="227" width="12" height="25" />
      <rect x="602" y="233" width="19" height="19" />
      <rect x="627" y="237" width="27" height="15" />
      <rect x="655" y="229" width="20" height="23" />
      </g>
      <g>
      <rect x="262" y="196" width="13.6" height="54" fill="url(#cam)" />
      <rect x="275.6" y="196" width="8.4" height="54" fill="url(#camg)" />
      <rect x="262" y="196" width="22" height="54" fill="url(#kat)" />
      <rect x="261" y="193" width="24" height="4" fill={renk.camAlt} />
      <rect x="288" y="176" width="16.1" height="74" fill="url(#cam)" />
      <rect x="304.1" y="176" width="9.9" height="74" fill="url(#camg)" />
      <rect x="288" y="176" width="26" height="74" fill="url(#kat)" />
      <rect x="287" y="173" width="28" height="4" fill={renk.camAlt} />
      <polygon points="318,120 348,138 318,138" fill="url(#cam)" />
      <rect x="318" y="138" width="18.6" height="112" fill="url(#cam)" />
      <rect x="336.6" y="138" width="11.4" height="112" fill="url(#camg)" />
      <rect x="318" y="138" width="30" height="112" fill="url(#kat)" />
      <polygon points="352,138 378,156 352,156" fill="url(#cam)" />
      <rect x="352" y="156" width="16.1" height="94" fill="url(#cam)" />
      <rect x="368.1" y="156" width="9.9" height="94" fill="url(#camg)" />
      <rect x="352" y="156" width="26" height="94" fill="url(#kat)" />
      <rect x="388" y="34" width="22" height="22" fill="url(#cam)" />
      <rect x="386" y="40" width="26" height="2" fill={renk.camKenar} />
      <rect x="398" y="4" width="2" height="31" fill={renk.camAlt} />
      <rect x="384" y="56" width="18.6" height="194" fill="url(#cam)" />
      <rect x="402.6" y="56" width="11.4" height="194" fill="url(#camg)" />
      <rect x="384" y="56" width="30" height="194" fill="url(#kat)" />
      <polygon points="420,180 434,150 448,180" fill="url(#cam)" />
      <rect x="420" y="180" width="17.4" height="70" fill="url(#cam)" />
      <rect x="437.4" y="180" width="10.6" height="70" fill="url(#camg)" />
      <rect x="420" y="180" width="28" height="70" fill="url(#kat)" />
      <rect x="452" y="172" width="14.9" height="78" fill="url(#cam)" />
      <rect x="466.9" y="172" width="9.1" height="78" fill="url(#camg)" />
      <rect x="452" y="172" width="24" height="78" fill="url(#kat)" />
      <rect x="451" y="169" width="26" height="4" fill={renk.camAlt} />
      <polygon points="480,188 510,206 480,206" fill="url(#cam)" />
      <rect x="480" y="206" width="18.6" height="44" fill="url(#cam)" />
      <rect x="498.6" y="206" width="11.4" height="44" fill="url(#camg)" />
      <rect x="480" y="206" width="30" height="44" fill="url(#kat)" />
      <rect x="912" y="190" width="16.1" height="60" fill="url(#cam)" />
      <rect x="928.1" y="190" width="9.9" height="60" fill="url(#camg)" />
      <rect x="912" y="190" width="26" height="60" fill="url(#kat)" />
      <rect x="911" y="187" width="28" height="4" fill={renk.camAlt} />
      <path d="M942,178 Q944,160 976,164 L976,178 Z" fill="url(#cam)" />
      <rect x="942" y="178" width="21.1" height="72" fill="url(#cam)" />
      <rect x="963.1" y="178" width="12.9" height="72" fill="url(#camg)" />
      <rect x="942" y="178" width="34" height="72" fill="url(#kat)" />
      <rect x="985" y="144" width="24" height="12" fill="url(#cam)" />
      <polygon points="988,144 997,132 1006,144" fill="url(#cam)" />
      <rect x="982" y="156" width="18.6" height="94" fill="url(#cam)" />
      <rect x="1000.6" y="156" width="11.4" height="94" fill="url(#camg)" />
      <rect x="982" y="156" width="30" height="94" fill="url(#kat)" />
      <rect x="1019" y="162" width="20" height="12" fill="url(#cam)" />
      <polygon points="1022,162 1029,150 1036,162" fill="url(#cam)" />
      <rect x="1016" y="174" width="16.1" height="76" fill="url(#cam)" />
      <rect x="1032.1" y="174" width="9.9" height="76" fill="url(#camg)" />
      <rect x="1016" y="174" width="26" height="76" fill="url(#kat)" />
      <polygon points="1050,130 1069,104 1088,130" fill="url(#cam)" />
      <rect x="1050" y="130" width="38" height="3" fill={renk.camAlt} />
      <rect x="1052" y="130" width="21.1" height="120" fill="url(#cam)" />
      <rect x="1073.1" y="130" width="12.9" height="120" fill="url(#camg)" />
      <rect x="1052" y="130" width="34" height="120" fill="url(#kat)" />
      <rect x="1092" y="150" width="18.6" height="100" fill="url(#cam)" />
      <rect x="1110.6" y="150" width="11.4" height="100" fill="url(#camg)" />
      <rect x="1092" y="150" width="30" height="100" fill="url(#kat)" />
      <rect x="1091" y="147" width="32" height="4" fill={renk.camAlt} />
      <rect x="1126" y="158" width="18.6" height="92" fill="url(#cam)" />
      <rect x="1144.6" y="158" width="11.4" height="92" fill="url(#camg)" />
      <rect x="1126" y="158" width="30" height="92" fill="url(#kat)" />
      <rect x="1125" y="155" width="32" height="4" fill={renk.camAlt} />
      <polygon points="1166,76 1196,54 1196,76" fill="url(#cam)" />
      <rect x="1193" y="14" width="2" height="42" fill={renk.camAlt} />
      <rect x="1166" y="76" width="18.6" height="174" fill="url(#cam)" />
      <rect x="1184.6" y="76" width="11.4" height="174" fill="url(#camg)" />
      <rect x="1166" y="76" width="30" height="174" fill="url(#kat)" />
      <rect x="1206" y="126" width="19.8" height="124" fill="url(#cam)" />
      <rect x="1225.8" y="126" width="12.2" height="124" fill="url(#camg)" />
      <rect x="1206" y="126" width="32" height="124" fill="url(#kat)" />
      <rect x="1205" y="123" width="34" height="4" fill={renk.camAlt} />
      <polygon points="1244,190 1270,168 1270,190" fill="url(#cam)" />
      <rect x="1267" y="128" width="2" height="42" fill={renk.camAlt} />
      <rect x="1244" y="190" width="16.1" height="60" fill="url(#cam)" />
      <rect x="1260.1" y="190" width="9.9" height="60" fill="url(#camg)" />
      <rect x="1244" y="190" width="26" height="60" fill="url(#kat)" />
      <rect x="1276" y="140" width="21.1" height="110" fill="url(#cam)" />
      <rect x="1297.1" y="140" width="12.9" height="110" fill="url(#camg)" />
      <rect x="1276" y="140" width="34" height="110" fill="url(#kat)" />
      <rect x="1275" y="137" width="36" height="4" fill={renk.camAlt} />
      <polygon points="1316,206 1328,176 1340,206" fill="url(#cam)" />
      <rect x="1316" y="206" width="14.9" height="44" fill="url(#cam)" />
      <rect x="1330.9" y="206" width="9.1" height="44" fill="url(#camg)" />
      <rect x="1316" y="206" width="24" height="44" fill="url(#kat)" />
      <rect x="1346" y="184" width="24.8" height="66" fill="url(#cam)" />
      <rect x="1370.8" y="184" width="15.2" height="66" fill="url(#camg)" />
      <rect x="1346" y="184" width="40" height="66" fill="url(#kat)" />
      <rect x="1345" y="181" width="42" height="4" fill={renk.camAlt} />
      <rect x="1392" y="196" width="18.6" height="54" fill="url(#cam)" />
      <rect x="1410.6" y="196" width="11.4" height="54" fill="url(#camg)" />
      <rect x="1392" y="196" width="30" height="54" fill="url(#kat)" />
      <rect x="1391" y="193" width="32" height="4" fill={renk.camAlt} />
      </g>
      <g fill={renk.camKenar}>
      <rect x="275" y="196" width="1.2" height="54" />
      <rect x="303.5" y="176" width="1.2" height="74" />
      <rect x="336" y="138" width="1.2" height="112" />
      <rect x="367.5" y="156" width="1.2" height="94" />
      <rect x="402" y="56" width="1.2" height="194" />
      <rect x="436.8" y="180" width="1.2" height="70" />
      <rect x="466.3" y="172" width="1.2" height="78" />
      <rect x="498" y="206" width="1.2" height="44" />
      <rect x="927.5" y="190" width="1.2" height="60" />
      <rect x="962.5" y="178" width="1.2" height="72" />
      <rect x="1000" y="156" width="1.2" height="94" />
      <rect x="1031.5" y="174" width="1.2" height="76" />
      <rect x="1072.5" y="130" width="1.2" height="120" />
      <rect x="1110" y="150" width="1.2" height="100" />
      <rect x="1144" y="158" width="1.2" height="92" />
      <rect x="1184" y="76" width="1.2" height="174" />
      <rect x="1225.2" y="126" width="1.2" height="124" />
      <rect x="1259.5" y="190" width="1.2" height="60" />
      <rect x="1296.5" y="140" width="1.2" height="110" />
      <rect x="1330.3" y="206" width="1.2" height="44" />
      <rect x="1370.2" y="184" width="1.2" height="66" />
      <rect x="1410" y="196" width="1.2" height="54" />
      </g>
      <g fill="#fde68a" opacity={renk.isikOpak}>
      <rect x="265" y="201" width="2.6" height="2.4" />
      <rect x="275" y="213" width="2.6" height="2.4" />
      <rect x="280" y="231" width="2.6" height="2.4" />
      <rect x="275" y="237" width="2.6" height="2.4" />
      <rect x="306" y="181" width="2.6" height="2.4" />
      <rect x="291" y="187" width="2.6" height="2.4" />
      <rect x="296" y="187" width="2.6" height="2.4" />
      <rect x="301" y="187" width="2.6" height="2.4" />
      <rect x="291" y="193" width="2.6" height="2.4" />
      <rect x="306" y="193" width="2.6" height="2.4" />
      <rect x="291" y="205" width="2.6" height="2.4" />
      <rect x="296" y="205" width="2.6" height="2.4" />
      <rect x="296" y="211" width="2.6" height="2.4" />
      <rect x="301" y="217" width="2.6" height="2.4" />
      <rect x="291" y="223" width="2.6" height="2.4" />
      <rect x="301" y="223" width="2.6" height="2.4" />
      <rect x="306" y="229" width="2.6" height="2.4" />
      <rect x="306" y="241" width="2.6" height="2.4" />
      <rect x="336" y="149" width="2.6" height="2.4" />
      <rect x="341" y="155" width="2.6" height="2.4" />
      <rect x="321" y="161" width="2.6" height="2.4" />
      <rect x="326" y="161" width="2.6" height="2.4" />
      <rect x="326" y="167" width="2.6" height="2.4" />
      <rect x="336" y="173" width="2.6" height="2.4" />
      <rect x="321" y="191" width="2.6" height="2.4" />
      <rect x="341" y="209" width="2.6" height="2.4" />
      <rect x="336" y="215" width="2.6" height="2.4" />
      <rect x="321" y="221" width="2.6" height="2.4" />
      <rect x="321" y="227" width="2.6" height="2.4" />
      <rect x="331" y="239" width="2.6" height="2.4" />
      <rect x="341" y="239" width="2.6" height="2.4" />
      <rect x="370" y="161" width="2.6" height="2.4" />
      <rect x="365" y="167" width="2.6" height="2.4" />
      <rect x="355" y="173" width="2.6" height="2.4" />
      <rect x="355" y="179" width="2.6" height="2.4" />
      <rect x="365" y="179" width="2.6" height="2.4" />
      <rect x="365" y="185" width="2.6" height="2.4" />
      <rect x="355" y="191" width="2.6" height="2.4" />
      <rect x="360" y="197" width="2.6" height="2.4" />
      <rect x="360" y="203" width="2.6" height="2.4" />
      <rect x="365" y="203" width="2.6" height="2.4" />
      <rect x="365" y="215" width="2.6" height="2.4" />
      <rect x="355" y="221" width="2.6" height="2.4" />
      <rect x="355" y="227" width="2.6" height="2.4" />
      <rect x="360" y="227" width="2.6" height="2.4" />
      <rect x="360" y="245" width="2.6" height="2.4" />
      <rect x="365" y="245" width="2.6" height="2.4" />
      <rect x="392" y="61" width="2.6" height="2.4" />
      <rect x="402" y="61" width="2.6" height="2.4" />
      <rect x="407" y="61" width="2.6" height="2.4" />
      <rect x="402" y="67" width="2.6" height="2.4" />
      <rect x="407" y="67" width="2.6" height="2.4" />
      <rect x="392" y="79" width="2.6" height="2.4" />
      <rect x="407" y="79" width="2.6" height="2.4" />
      <rect x="402" y="85" width="2.6" height="2.4" />
      <rect x="392" y="91" width="2.6" height="2.4" />
      <rect x="392" y="109" width="2.6" height="2.4" />
      <rect x="397" y="115" width="2.6" height="2.4" />
      <rect x="402" y="127" width="2.6" height="2.4" />
      <rect x="387" y="133" width="2.6" height="2.4" />
      <rect x="407" y="133" width="2.6" height="2.4" />
      <rect x="387" y="139" width="2.6" height="2.4" />
      <rect x="402" y="139" width="2.6" height="2.4" />
      <rect x="392" y="145" width="2.6" height="2.4" />
      <rect x="392" y="151" width="2.6" height="2.4" />
      <rect x="387" y="169" width="2.6" height="2.4" />
      <rect x="407" y="175" width="2.6" height="2.4" />
      <rect x="407" y="181" width="2.6" height="2.4" />
      <rect x="407" y="187" width="2.6" height="2.4" />
      <rect x="387" y="211" width="2.6" height="2.4" />
      <rect x="402" y="211" width="2.6" height="2.4" />
      <rect x="392" y="217" width="2.6" height="2.4" />
      <rect x="387" y="235" width="2.6" height="2.4" />
      <rect x="392" y="235" width="2.6" height="2.4" />
      <rect x="397" y="235" width="2.6" height="2.4" />
      <rect x="387" y="241" width="2.6" height="2.4" />
      <rect x="402" y="241" width="2.6" height="2.4" />
      <rect x="423" y="203" width="2.6" height="2.4" />
      <rect x="428" y="209" width="2.6" height="2.4" />
      <rect x="438" y="209" width="2.6" height="2.4" />
      <rect x="438" y="215" width="2.6" height="2.4" />
      <rect x="443" y="215" width="2.6" height="2.4" />
      <rect x="423" y="221" width="2.6" height="2.4" />
      <rect x="443" y="221" width="2.6" height="2.4" />
      <rect x="428" y="227" width="2.6" height="2.4" />
      <rect x="433" y="233" width="2.6" height="2.4" />
      <rect x="423" y="239" width="2.6" height="2.4" />
      <rect x="428" y="245" width="2.6" height="2.4" />
      <rect x="465" y="177" width="2.6" height="2.4" />
      <rect x="470" y="183" width="2.6" height="2.4" />
      <rect x="460" y="189" width="2.6" height="2.4" />
      <rect x="465" y="195" width="2.6" height="2.4" />
      <rect x="455" y="207" width="2.6" height="2.4" />
      <rect x="465" y="207" width="2.6" height="2.4" />
      <rect x="465" y="213" width="2.6" height="2.4" />
      <rect x="455" y="219" width="2.6" height="2.4" />
      <rect x="455" y="237" width="2.6" height="2.4" />
      <rect x="455" y="243" width="2.6" height="2.4" />
      <rect x="483" y="211" width="2.6" height="2.4" />
      <rect x="503" y="229" width="2.6" height="2.4" />
      <rect x="915" y="195" width="2.6" height="2.4" />
      <rect x="920" y="225" width="2.6" height="2.4" />
      <rect x="930" y="225" width="2.6" height="2.4" />
      <rect x="915" y="231" width="2.6" height="2.4" />
      <rect x="920" y="231" width="2.6" height="2.4" />
      <rect x="915" y="237" width="2.6" height="2.4" />
      <rect x="925" y="237" width="2.6" height="2.4" />
      <rect x="955" y="183" width="2.6" height="2.4" />
      <rect x="945" y="195" width="2.6" height="2.4" />
      <rect x="955" y="201" width="2.6" height="2.4" />
      <rect x="965" y="201" width="2.6" height="2.4" />
      <rect x="950" y="207" width="2.6" height="2.4" />
      <rect x="960" y="207" width="2.6" height="2.4" />
      <rect x="960" y="213" width="2.6" height="2.4" />
      <rect x="970" y="213" width="2.6" height="2.4" />
      <rect x="960" y="231" width="2.6" height="2.4" />
      <rect x="960" y="237" width="2.6" height="2.4" />
      <rect x="955" y="243" width="2.6" height="2.4" />
      <rect x="985" y="161" width="2.6" height="2.4" />
      <rect x="995" y="161" width="2.6" height="2.4" />
      <rect x="985" y="167" width="2.6" height="2.4" />
      <rect x="995" y="167" width="2.6" height="2.4" />
      <rect x="985" y="173" width="2.6" height="2.4" />
      <rect x="985" y="185" width="2.6" height="2.4" />
      <rect x="1005" y="185" width="2.6" height="2.4" />
      <rect x="990" y="191" width="2.6" height="2.4" />
      <rect x="995" y="197" width="2.6" height="2.4" />
      <rect x="1005" y="197" width="2.6" height="2.4" />
      <rect x="985" y="203" width="2.6" height="2.4" />
      <rect x="995" y="227" width="2.6" height="2.4" />
      <rect x="1000" y="239" width="2.6" height="2.4" />
      <rect x="1034" y="191" width="2.6" height="2.4" />
      <rect x="1029" y="197" width="2.6" height="2.4" />
      <rect x="1034" y="209" width="2.6" height="2.4" />
      <rect x="1019" y="221" width="2.6" height="2.4" />
      <rect x="1019" y="227" width="2.6" height="2.4" />
      <rect x="1024" y="233" width="2.6" height="2.4" />
      <rect x="1024" y="239" width="2.6" height="2.4" />
      <rect x="1034" y="245" width="2.6" height="2.4" />
      <rect x="1070" y="135" width="2.6" height="2.4" />
      <rect x="1075" y="135" width="2.6" height="2.4" />
      <rect x="1080" y="135" width="2.6" height="2.4" />
      <rect x="1070" y="147" width="2.6" height="2.4" />
      <rect x="1075" y="147" width="2.6" height="2.4" />
      <rect x="1055" y="153" width="2.6" height="2.4" />
      <rect x="1055" y="159" width="2.6" height="2.4" />
      <rect x="1075" y="165" width="2.6" height="2.4" />
      <rect x="1060" y="177" width="2.6" height="2.4" />
      <rect x="1075" y="189" width="2.6" height="2.4" />
      <rect x="1080" y="195" width="2.6" height="2.4" />
      <rect x="1080" y="207" width="2.6" height="2.4" />
      <rect x="1075" y="219" width="2.6" height="2.4" />
      <rect x="1065" y="231" width="2.6" height="2.4" />
      <rect x="1075" y="231" width="2.6" height="2.4" />
      <rect x="1080" y="237" width="2.6" height="2.4" />
      <rect x="1105" y="161" width="2.6" height="2.4" />
      <rect x="1115" y="161" width="2.6" height="2.4" />
      <rect x="1095" y="179" width="2.6" height="2.4" />
      <rect x="1115" y="179" width="2.6" height="2.4" />
      <rect x="1100" y="185" width="2.6" height="2.4" />
      <rect x="1105" y="185" width="2.6" height="2.4" />
      <rect x="1110" y="209" width="2.6" height="2.4" />
      <rect x="1110" y="215" width="2.6" height="2.4" />
      <rect x="1110" y="221" width="2.6" height="2.4" />
      <rect x="1095" y="227" width="2.6" height="2.4" />
      <rect x="1100" y="239" width="2.6" height="2.4" />
      <rect x="1115" y="245" width="2.6" height="2.4" />
      <rect x="1134" y="175" width="2.6" height="2.4" />
      <rect x="1139" y="175" width="2.6" height="2.4" />
      <rect x="1134" y="181" width="2.6" height="2.4" />
      <rect x="1149" y="187" width="2.6" height="2.4" />
      <rect x="1139" y="193" width="2.6" height="2.4" />
      <rect x="1129" y="205" width="2.6" height="2.4" />
      <rect x="1149" y="205" width="2.6" height="2.4" />
      <rect x="1144" y="211" width="2.6" height="2.4" />
      <rect x="1134" y="229" width="2.6" height="2.4" />
      <rect x="1129" y="241" width="2.6" height="2.4" />
      <rect x="1169" y="87" width="2.6" height="2.4" />
      <rect x="1179" y="87" width="2.6" height="2.4" />
      <rect x="1189" y="87" width="2.6" height="2.4" />
      <rect x="1174" y="93" width="2.6" height="2.4" />
      <rect x="1184" y="93" width="2.6" height="2.4" />
      <rect x="1179" y="99" width="2.6" height="2.4" />
      <rect x="1174" y="105" width="2.6" height="2.4" />
      <rect x="1179" y="105" width="2.6" height="2.4" />
      <rect x="1184" y="105" width="2.6" height="2.4" />
      <rect x="1179" y="111" width="2.6" height="2.4" />
      <rect x="1169" y="117" width="2.6" height="2.4" />
      <rect x="1184" y="129" width="2.6" height="2.4" />
      <rect x="1189" y="129" width="2.6" height="2.4" />
      <rect x="1169" y="147" width="2.6" height="2.4" />
      <rect x="1189" y="147" width="2.6" height="2.4" />
      <rect x="1169" y="159" width="2.6" height="2.4" />
      <rect x="1189" y="165" width="2.6" height="2.4" />
      <rect x="1184" y="177" width="2.6" height="2.4" />
      <rect x="1169" y="183" width="2.6" height="2.4" />
      <rect x="1179" y="183" width="2.6" height="2.4" />
      <rect x="1174" y="189" width="2.6" height="2.4" />
      <rect x="1189" y="189" width="2.6" height="2.4" />
      <rect x="1179" y="201" width="2.6" height="2.4" />
      <rect x="1184" y="207" width="2.6" height="2.4" />
      <rect x="1179" y="219" width="2.6" height="2.4" />
      <rect x="1184" y="237" width="2.6" height="2.4" />
      <rect x="1179" y="243" width="2.6" height="2.4" />
      <rect x="1184" y="243" width="2.6" height="2.4" />
      <rect x="1214" y="131" width="2.6" height="2.4" />
      <rect x="1224" y="131" width="2.6" height="2.4" />
      <rect x="1219" y="137" width="2.6" height="2.4" />
      <rect x="1214" y="149" width="2.6" height="2.4" />
      <rect x="1219" y="149" width="2.6" height="2.4" />
      <rect x="1224" y="155" width="2.6" height="2.4" />
      <rect x="1214" y="161" width="2.6" height="2.4" />
      <rect x="1219" y="167" width="2.6" height="2.4" />
      <rect x="1224" y="179" width="2.6" height="2.4" />
      <rect x="1214" y="185" width="2.6" height="2.4" />
      <rect x="1224" y="185" width="2.6" height="2.4" />
      <rect x="1234" y="191" width="2.6" height="2.4" />
      <rect x="1234" y="197" width="2.6" height="2.4" />
      <rect x="1209" y="203" width="2.6" height="2.4" />
      <rect x="1234" y="203" width="2.6" height="2.4" />
      <rect x="1214" y="209" width="2.6" height="2.4" />
      <rect x="1224" y="209" width="2.6" height="2.4" />
      <rect x="1219" y="215" width="2.6" height="2.4" />
      <rect x="1224" y="215" width="2.6" height="2.4" />
      <rect x="1229" y="215" width="2.6" height="2.4" />
      <rect x="1209" y="221" width="2.6" height="2.4" />
      <rect x="1229" y="227" width="2.6" height="2.4" />
      <rect x="1229" y="233" width="2.6" height="2.4" />
      <rect x="1219" y="239" width="2.6" height="2.4" />
      <rect x="1247" y="195" width="2.6" height="2.4" />
      <rect x="1262" y="201" width="2.6" height="2.4" />
      <rect x="1262" y="207" width="2.6" height="2.4" />
      <rect x="1257" y="213" width="2.6" height="2.4" />
      <rect x="1252" y="219" width="2.6" height="2.4" />
      <rect x="1262" y="219" width="2.6" height="2.4" />
      <rect x="1247" y="225" width="2.6" height="2.4" />
      <rect x="1262" y="231" width="2.6" height="2.4" />
      <rect x="1294" y="157" width="2.6" height="2.4" />
      <rect x="1304" y="157" width="2.6" height="2.4" />
      <rect x="1289" y="163" width="2.6" height="2.4" />
      <rect x="1304" y="169" width="2.6" height="2.4" />
      <rect x="1279" y="175" width="2.6" height="2.4" />
      <rect x="1289" y="175" width="2.6" height="2.4" />
      <rect x="1299" y="175" width="2.6" height="2.4" />
      <rect x="1289" y="193" width="2.6" height="2.4" />
      <rect x="1299" y="193" width="2.6" height="2.4" />
      <rect x="1304" y="193" width="2.6" height="2.4" />
      <rect x="1279" y="199" width="2.6" height="2.4" />
      <rect x="1294" y="199" width="2.6" height="2.4" />
      <rect x="1289" y="205" width="2.6" height="2.4" />
      <rect x="1304" y="205" width="2.6" height="2.4" />
      <rect x="1279" y="211" width="2.6" height="2.4" />
      <rect x="1294" y="211" width="2.6" height="2.4" />
      <rect x="1299" y="211" width="2.6" height="2.4" />
      <rect x="1289" y="217" width="2.6" height="2.4" />
      <rect x="1299" y="217" width="2.6" height="2.4" />
      <rect x="1304" y="217" width="2.6" height="2.4" />
      <rect x="1279" y="223" width="2.6" height="2.4" />
      <rect x="1289" y="223" width="2.6" height="2.4" />
      <rect x="1294" y="229" width="2.6" height="2.4" />
      <rect x="1289" y="235" width="2.6" height="2.4" />
      <rect x="1294" y="235" width="2.6" height="2.4" />
      <rect x="1304" y="235" width="2.6" height="2.4" />
      <rect x="1319" y="211" width="2.6" height="2.4" />
      <rect x="1319" y="217" width="2.6" height="2.4" />
      <rect x="1329" y="223" width="2.6" height="2.4" />
      <rect x="1334" y="235" width="2.6" height="2.4" />
      <rect x="1324" y="241" width="2.6" height="2.4" />
      <rect x="1329" y="241" width="2.6" height="2.4" />
      <rect x="1374" y="189" width="2.6" height="2.4" />
      <rect x="1379" y="189" width="2.6" height="2.4" />
      <rect x="1359" y="195" width="2.6" height="2.4" />
      <rect x="1364" y="195" width="2.6" height="2.4" />
      <rect x="1374" y="195" width="2.6" height="2.4" />
      <rect x="1379" y="195" width="2.6" height="2.4" />
      <rect x="1349" y="201" width="2.6" height="2.4" />
      <rect x="1369" y="201" width="2.6" height="2.4" />
      <rect x="1364" y="207" width="2.6" height="2.4" />
      <rect x="1354" y="213" width="2.6" height="2.4" />
      <rect x="1364" y="213" width="2.6" height="2.4" />
      <rect x="1359" y="219" width="2.6" height="2.4" />
      <rect x="1379" y="219" width="2.6" height="2.4" />
      <rect x="1369" y="225" width="2.6" height="2.4" />
      <rect x="1359" y="237" width="2.6" height="2.4" />
      <rect x="1374" y="237" width="2.6" height="2.4" />
      <rect x="1349" y="243" width="2.6" height="2.4" />
      <rect x="1405" y="201" width="2.6" height="2.4" />
      <rect x="1395" y="207" width="2.6" height="2.4" />
      <rect x="1410" y="207" width="2.6" height="2.4" />
      <rect x="1405" y="219" width="2.6" height="2.4" />
      <rect x="1405" y="231" width="2.6" height="2.4" />
      <rect x="57" y="235" width="2" height="2.6" />
      <rect x="83" y="229" width="2" height="2.6" />
      <rect x="133" y="241" width="2" height="2.6" />
      <rect x="155" y="230" width="2" height="2.6" />
      <rect x="180" y="241" width="2" height="2.6" />
      <rect x="247" y="238" width="2" height="2.6" />
      <rect x="263" y="237" width="2" height="2.6" />
      <rect x="530" y="241" width="2" height="2.6" />
      <rect x="593" y="239" width="2" height="2.6" />
      <rect x="611" y="241" width="2" height="2.6" />
      <rect x="660" y="233" width="2" height="2.6" />
      </g>
      <g fill="#f87171" opacity={renk.isikOpak}>
      <circle cx="399" cy="3" r="1.8" />
      <circle cx="997" cy="131" r="1.4" />
      <circle cx="1029" cy="149" r="1.4" />
      <circle cx="1069" cy="103" r="1.6" />
      <circle cx="1194" cy="13" r="1.8" />
      <circle cx="1268" cy="127" r="1.8" />
      </g>
      <g fill="url(#g3)">
      <rect x="-4" y="256" width="47" height="18" />
      <rect x="-4" y="256" width="47" height="1.6" fill={renk.catiIsik} />
      <rect x="47" y="261" width="28" height="13" />
      <rect x="47" y="261" width="28" height="1.6" fill={renk.catiIsik} />
      <rect x="76" y="255" width="41" height="19" />
      <rect x="76" y="255" width="41" height="1.6" fill={renk.catiIsik} />
      <rect x="121" y="263" width="25" height="11" />
      <rect x="121" y="263" width="25" height="1.6" fill={renk.catiIsik} />
      <rect x="151" y="250" width="45" height="24" />
      <rect x="151" y="250" width="45" height="1.6" fill={renk.catiIsik} />
      <rect x="199" y="254" width="25" height="20" />
      <rect x="199" y="254" width="25" height="1.6" fill={renk.catiIsik} />
      <rect x="225" y="259" width="24" height="15" />
      <rect x="225" y="259" width="24" height="1.6" fill={renk.catiIsik} />
      <rect x="254" y="248" width="34" height="26" />
      <rect x="254" y="248" width="34" height="1.6" fill={renk.catiIsik} />
      <rect x="288" y="264" width="25" height="10" />
      <rect x="288" y="264" width="25" height="1.6" fill={renk.catiIsik} />
      <rect x="316" y="255" width="48" height="19" />
      <rect x="316" y="255" width="48" height="1.6" fill={renk.catiIsik} />
      <rect x="369" y="262" width="29" height="12" />
      <rect x="369" y="262" width="29" height="1.6" fill={renk.catiIsik} />
      <rect x="399" y="261" width="29" height="13" />
      <rect x="399" y="261" width="29" height="1.6" fill={renk.catiIsik} />
      <rect x="431" y="252" width="38" height="22" />
      <rect x="431" y="252" width="38" height="1.6" fill={renk.catiIsik} />
      <rect x="471" y="249" width="44" height="25" />
      <rect x="471" y="249" width="44" height="1.6" fill={renk.catiIsik} />
      <rect x="516" y="260" width="37" height="14" />
      <rect x="516" y="260" width="37" height="1.6" fill={renk.catiIsik} />
      <rect x="553" y="250" width="22" height="24" />
      <rect x="553" y="250" width="22" height="1.6" fill={renk.catiIsik} />
      <rect x="900" y="248" width="50" height="26" />
      <rect x="900" y="248" width="50" height="1.6" fill={renk.catiIsik} />
      <rect x="951" y="248" width="49" height="26" />
      <rect x="951" y="248" width="49" height="1.6" fill={renk.catiIsik} />
      <rect x="1004" y="259" width="31" height="15" />
      <rect x="1004" y="259" width="31" height="1.6" fill={renk.catiIsik} />
      <rect x="1036" y="261" width="25" height="13" />
      <rect x="1036" y="261" width="25" height="1.6" fill={renk.catiIsik} />
      <rect x="1065" y="253" width="23" height="21" />
      <rect x="1065" y="253" width="23" height="1.6" fill={renk.catiIsik} />
      <rect x="1092" y="257" width="38" height="17" />
      <rect x="1092" y="257" width="38" height="1.6" fill={renk.catiIsik} />
      <rect x="1132" y="255" width="20" height="19" />
      <rect x="1132" y="255" width="20" height="1.6" fill={renk.catiIsik} />
      <rect x="1153" y="250" width="45" height="24" />
      <rect x="1153" y="250" width="45" height="1.6" fill={renk.catiIsik} />
      <rect x="1200" y="260" width="30" height="14" />
      <rect x="1200" y="260" width="30" height="1.6" fill={renk.catiIsik} />
      <rect x="1233" y="262" width="46" height="12" />
      <rect x="1233" y="262" width="46" height="1.6" fill={renk.catiIsik} />
      <rect x="1279" y="264" width="43" height="10" />
      <rect x="1279" y="264" width="43" height="1.6" fill={renk.catiIsik} />
      <rect x="1324" y="254" width="31" height="20" />
      <rect x="1324" y="254" width="31" height="1.6" fill={renk.catiIsik} />
      <rect x="1357" y="262" width="28" height="12" />
      <rect x="1357" y="262" width="28" height="1.6" fill={renk.catiIsik} />
      <rect x="1388" y="258" width="29" height="16" />
      <rect x="1388" y="258" width="29" height="1.6" fill={renk.catiIsik} />
      <rect x="1417" y="263" width="47" height="11" />
      <rect x="1417" y="263" width="47" height="1.6" fill={renk.catiIsik} />
      </g>
      <g fill="#fcd34d" opacity={renk.isikOpak}>
      <rect x="29" y="266" width="2.4" height="3" />
      <rect x="56" y="267" width="2.4" height="3" />
      <rect x="66" y="264" width="2.4" height="3" />
      <rect x="79" y="265" width="2.4" height="3" />
      <rect x="110" y="258" width="2.4" height="3" />
      <rect x="210" y="257" width="2.4" height="3" />
      <rect x="212" y="267" width="2.4" height="3" />
      <rect x="218" y="265" width="2.4" height="3" />
      <rect x="281" y="263" width="2.4" height="3" />
      <rect x="282" y="267" width="2.4" height="3" />
      <rect x="267" y="252" width="2.4" height="3" />
      <rect x="298" y="268" width="2.4" height="3" />
      <rect x="297" y="268" width="2.4" height="3" />
      <rect x="329" y="264" width="2.4" height="3" />
      <rect x="356" y="260" width="2.4" height="3" />
      <rect x="388" y="267" width="2.4" height="3" />
      <rect x="377" y="265" width="2.4" height="3" />
      <rect x="382" y="267" width="2.4" height="3" />
      <rect x="412" y="266" width="2.4" height="3" />
      <rect x="403" y="266" width="2.4" height="3" />
      <rect x="411" y="267" width="2.4" height="3" />
      <rect x="438" y="259" width="2.4" height="3" />
      <rect x="451" y="266" width="2.4" height="3" />
      <rect x="528" y="264" width="2.4" height="3" />
      <rect x="565" y="256" width="2.4" height="3" />
      <rect x="566" y="254" width="2.4" height="3" />
      <rect x="936" y="259" width="2.4" height="3" />
      <rect x="960" y="253" width="2.4" height="3" />
      <rect x="1027" y="265" width="2.4" height="3" />
      <rect x="1020" y="263" width="2.4" height="3" />
      <rect x="1046" y="265" width="2.4" height="3" />
      <rect x="1052" y="267" width="2.4" height="3" />
      <rect x="1044" y="266" width="2.4" height="3" />
      <rect x="1119" y="267" width="2.4" height="3" />
      <rect x="1145" y="263" width="2.4" height="3" />
      <rect x="1135" y="258" width="2.4" height="3" />
      <rect x="1140" y="267" width="2.4" height="3" />
      <rect x="1170" y="255" width="2.4" height="3" />
      <rect x="1184" y="257" width="2.4" height="3" />
      <rect x="1179" y="256" width="2.4" height="3" />
      <rect x="1218" y="263" width="2.4" height="3" />
      <rect x="1243" y="266" width="2.4" height="3" />
      <rect x="1248" y="267" width="2.4" height="3" />
      <rect x="1265" y="267" width="2.4" height="3" />
      <rect x="1315" y="267" width="2.4" height="3" />
      <rect x="1301" y="267" width="2.4" height="3" />
      <rect x="1349" y="257" width="2.4" height="3" />
      <rect x="1328" y="258" width="2.4" height="3" />
      <rect x="1407" y="265" width="2.4" height="3" />
      <rect x="1434" y="267" width="2.4" height="3" />
      </g>
      </g>
      </g>
      <ellipse clipPath="url(#suk)" cx={renk.bodyX} cy="276" rx="200" ry="88" fill="url(#yans)" />
      <svg x={renk.bodyX} y="0" overflow="visible">
      <g fill={renk.yakamozRenk} opacity={renk.yakamozOpak}>
      <rect className="yakamoz" style={{ animationDelay: '-1.0s' }} x="26.6" y="275" width="6.1" height="1" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-0.4s' }} x="4.2" y="275" width="5.7" height="1" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-1.6s' }} x="-0.9" y="275" width="11.2" height="1" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.1s' }} x="-10.3" y="278" width="11.6" height="1" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.1s' }} x="-17" y="278" width="11.5" height="1" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-0.2s' }} x="-6.2" y="278" width="8.1" height="1" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.4s' }} x="5.9" y="281" width="11.6" height="1.1" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.3s' }} x="-13.5" y="281" width="9.1" height="1.1" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-1.0s' }} x="7.3" y="281" width="13.4" height="1.1" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.4s' }} x="3.2" y="284" width="13.7" height="1.1" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.3s' }} x="-21.3" y="284" width="9.6" height="1.1" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.8s' }} x="-12.8" y="284" width="13.5" height="1.1" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-0.3s' }} x="7.6" y="284" width="6.2" height="1.1" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-0.1s' }} x="-13.1" y="287" width="10.7" height="1.2" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-0.7s' }} x="-17.9" y="287" width="8" height="1.2" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-0.3s' }} x="-43.6" y="287" width="8.4" height="1.2" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-3.0s' }} x="-36" y="290" width="8.7" height="1.2" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-1.7s' }} x="29.3" y="290" width="8.9" height="1.2" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-0.4s' }} x="17.5" y="290" width="12.9" height="1.2" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-0.8s' }} x="-11.1" y="293" width="12.8" height="1.3" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-3.0s' }} x="17" y="293" width="16.8" height="1.3" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-1.4s' }} x="-3.3" y="296" width="16" height="1.3" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-0.2s' }} x="-31.1" y="296" width="16.4" height="1.3" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.0s' }} x="-20.9" y="296" width="17.7" height="1.3" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-0.3s' }} x="-4.2" y="299" width="8" height="1.4" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-1.3s' }} x="19" y="299" width="20.1" height="1.4" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-0.1s' }} x="-7.8" y="299" width="15.2" height="1.4" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.4s' }} x="6.9" y="302" width="14.3" height="1.4" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.4s' }} x="4.1" y="302" width="11.1" height="1.4" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-0.4s' }} x="-25.5" y="302" width="8.4" height="1.4" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.1s' }} x="-9.7" y="302" width="8" height="1.4" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.1s' }} x="-9.3" y="305" width="12" height="1.5" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-0.2s' }} x="-49.8" y="305" width="11.3" height="1.5" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-1.7s' }} x="37.8" y="305" width="19.7" height="1.5" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-1.6s' }} x="16.4" y="308" width="14.9" height="1.6" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.9s' }} x="27.1" y="308" width="14.9" height="1.6" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-0.3s' }} x="32.1" y="308" width="10.8" height="1.6" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.9s' }} x="-31.3" y="311" width="12.9" height="1.6" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-0.5s' }} x="14" y="311" width="20.8" height="1.6" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-1.7s' }} x="-46.4" y="311" width="17.7" height="1.6" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.0s' }} x="-39.9" y="311" width="11.5" height="1.6" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-1.5s' }} x="26.3" y="314" width="10.9" height="1.7" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.0s' }} x="-27.5" y="314" width="12.4" height="1.7" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.5s' }} x="-25.4" y="317" width="18" height="1.7" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.8s' }} x="-17.5" y="317" width="13.6" height="1.7" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.2s' }} x="-92.5" y="317" width="22.9" height="1.7" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-1.1s' }} x="-59.6" y="317" width="18.5" height="1.7" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-0.3s' }} x="-24.9" y="320" width="25.7" height="1.8" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-0.3s' }} x="-21" y="320" width="21.3" height="1.8" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-1.2s' }} x="-13.1" y="320" width="18.9" height="1.8" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-1.4s' }} x="-23.2" y="323" width="14.8" height="1.8" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.3s' }} x="52.9" y="323" width="18.8" height="1.8" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.9s' }} x="21.3" y="326" width="26" height="1.9" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-1.9s' }} x="-40.8" y="326" width="18.7" height="1.9" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.1s' }} x="-5.3" y="326" width="27.2" height="1.9" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.8s' }} x="3.6" y="329" width="17.1" height="1.9" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-0.6s' }} x="-61.1" y="329" width="14.3" height="1.9" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.5s' }} x="32.2" y="332" width="28.8" height="2" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-1.6s' }} x="-120.4" y="332" width="27" height="2" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.1s' }} x="30.3" y="335" width="28.1" height="2" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.7s' }} x="5.2" y="335" width="11.6" height="2" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.1s' }} x="127.8" y="335" width="25.2" height="2" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-1.4s' }} x="-73.8" y="335" width="30.5" height="2" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-1.4s' }} x="-136.8" y="338" width="34.8" height="2.1" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-1.6s' }} x="-87.5" y="338" width="27.1" height="2.1" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.4s' }} x="43" y="338" width="22.4" height="2.1" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-3.0s' }} x="-24.4" y="338" width="33.7" height="2.1" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-1.2s' }} x="25.4" y="341" width="35.8" height="2.2" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.7s' }} x="-3.9" y="341" width="25.2" height="2.2" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-0.7s' }} x="1.6" y="341" width="20.7" height="2.2" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-1.9s' }} x="6.7" y="344" width="19.1" height="2.2" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.8s' }} x="-101.6" y="344" width="24.6" height="2.2" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-0.3s' }} x="-44" y="347" width="21.2" height="2.3" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.3s' }} x="58.2" y="347" width="16.5" height="2.3" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.7s' }} x="-133" y="347" width="36.9" height="2.3" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-0.4s' }} x="-40.8" y="347" width="37.2" height="2.3" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.0s' }} x="7.7" y="350" width="13.7" height="2.3" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.2s' }} x="61.3" y="350" width="28.8" height="2.3" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-1.5s' }} x="79.6" y="350" width="24.6" height="2.3" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-1.5s' }} x="-75.4" y="353" width="34" height="2.4" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.4s' }} x="-28.3" y="353" width="34.2" height="2.4" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.9s' }} x="-34.2" y="353" width="16.9" height="2.4" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.4s' }} x="-41.6" y="353" width="31.2" height="2.4" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.5s' }} x="-24.7" y="356" width="15.9" height="2.4" rx="1" />
      <rect className="yakamoz" style={{ animationDelay: '-2.9s' }} x="-85.6" y="356" width="28.9" height="2.4" rx="1" />
      </g>
      </svg>
      <g fill={renk.parilti}>
      <rect className="glint" style={{ animationDelay: '-2.3s' }} x="368" y="315" width="89.3" height="1.9" />
      <rect className="glint" style={{ animationDelay: '-1.7s' }} x="77" y="317" width="21" height="1.9" />
      <rect className="glint" style={{ animationDelay: '-2.1s' }} x="417" y="285" width="36.5" height="1.3" />
      <rect className="glint" style={{ animationDelay: '-2.2s' }} x="1138" y="289" width="75.7" height="1.3" />
      <rect className="glint" style={{ animationDelay: '-3.2s' }} x="1078" y="301" width="77.1" height="1.6" />
      <rect className="glint" style={{ animationDelay: '-1.8s' }} x="99" y="324" width="97.1" height="2" />
      <rect className="glint" style={{ animationDelay: '-1.1s' }} x="263" y="316" width="95.3" height="1.9" />
      <rect className="glint" style={{ animationDelay: '-1.5s' }} x="1354" y="301" width="66.8" height="1.6" />
      <rect className="glint" style={{ animationDelay: '-3.1s' }} x="556" y="317" width="101.5" height="1.9" />
      <rect className="glint" style={{ animationDelay: '-0.1s' }} x="254" y="290" width="28.6" height="1.4" />
      <rect className="glint" style={{ animationDelay: '-2.5s' }} x="1196" y="295" width="31.8" height="1.5" />
      <rect className="glint" style={{ animationDelay: '-3.1s' }} x="301" y="306" width="34.5" height="1.7" />
      <rect className="glint" style={{ animationDelay: '-0.3s' }} x="1363" y="294" width="76.5" height="1.4" />
      <rect className="glint" style={{ animationDelay: '-0.3s' }} x="953" y="349" width="91.3" height="2.5" />
      <rect className="glint" style={{ animationDelay: '-1.2s' }} x="706" y="308" width="30.4" height="1.7" />
      <rect className="glint" style={{ animationDelay: '-3.6s' }} x="883" y="287" width="35" height="1.3" />
      <rect className="glint" style={{ animationDelay: '-1.0s' }} x="1024" y="341" width="58" height="2.4" />
      <rect className="glint" style={{ animationDelay: '-1.4s' }} x="786" y="282" width="37.3" height="1.2" />
      <rect className="glint" style={{ animationDelay: '-2.0s' }} x="1305" y="284" width="66" height="1.2" />
      <rect className="glint" style={{ animationDelay: '-1.2s' }} x="1" y="289" width="24.4" height="1.3" />
      <rect className="glint" style={{ animationDelay: '-3.8s' }} x="108" y="337" width="118.7" height="2.3" />
      <rect className="glint" style={{ animationDelay: '-3.6s' }} x="1168" y="326" width="45.6" height="2.1" />
      <rect className="glint" style={{ animationDelay: '-1.8s' }} x="872" y="292" width="65.3" height="1.4" />
      <rect className="glint" style={{ animationDelay: '-0.6s' }} x="222" y="300" width="41.1" height="1.6" />
      <rect className="glint" style={{ animationDelay: '-2.1s' }} x="1340" y="340" width="29.9" height="2.4" />
      <rect className="glint" style={{ animationDelay: '-0.4s' }} x="444" y="292" width="44" height="1.4" />
      <rect className="glint" style={{ animationDelay: '-2.0s' }} x="1372" y="349" width="127.9" height="2.5" />
      <rect className="glint" style={{ animationDelay: '-1.7s' }} x="1238" y="280" width="56.7" height="1.2" />
      <rect className="glint" style={{ animationDelay: '-3.4s' }} x="934" y="298" width="28.7" height="1.5" />
      <rect className="glint" style={{ animationDelay: '-1.4s' }} x="861" y="345" width="62.1" height="2.5" />
      <rect className="glint" style={{ animationDelay: '-2.3s' }} x="720" y="277" width="32.5" height="1.1" />
      <rect className="glint" style={{ animationDelay: '-3.3s' }} x="721" y="291" width="57.9" height="1.4" />
      <rect className="glint" style={{ animationDelay: '-3.0s' }} x="762" y="354" width="101.8" height="2.6" />
      <rect className="glint" style={{ animationDelay: '-3.4s' }} x="161" y="302" width="75" height="1.6" />
      <rect className="glint" style={{ animationDelay: '-2.0s' }} x="678" y="287" width="17.5" height="1.3" />
      <rect className="glint" style={{ animationDelay: '-1.2s' }} x="432" y="328" width="34.8" height="2.1" />
      <rect className="glint" style={{ animationDelay: '-0.7s' }} x="851" y="326" width="76" height="2.1" />
      <rect className="glint" style={{ animationDelay: '-2.8s' }} x="788" y="325" width="79.1" height="2.1" />
      <rect className="glint" style={{ animationDelay: '-2.0s' }} x="697" y="284" width="32.4" height="1.2" />
      <rect className="glint" style={{ animationDelay: '-0.5s' }} x="140" y="353" width="122.2" height="2.6" />
      <rect className="glint" style={{ animationDelay: '-3.1s' }} x="896" y="337" width="114.6" height="2.3" />
      <rect className="glint" style={{ animationDelay: '-3.8s' }} x="1237" y="347" width="96.8" height="2.5" />
      <rect className="glint" style={{ animationDelay: '-1.6s' }} x="739" y="354" width="33.1" height="2.6" />
      <rect className="glint" style={{ animationDelay: '-2.4s' }} x="1076" y="304" width="88.9" height="1.6" />
      <rect className="glint" style={{ animationDelay: '-2.4s' }} x="1140" y="345" width="113.1" height="2.5" />
      <rect className="glint" style={{ animationDelay: '-0.6s' }} x="44" y="284" width="66" height="1.2" />
      <rect className="glint" style={{ animationDelay: '-3.9s' }} x="1007" y="278" width="58.3" height="1.1" />
      <rect className="glint" style={{ animationDelay: '-3.1s' }} x="1300" y="279" width="14.5" height="1.1" />
      <rect className="glint" style={{ animationDelay: '-2.4s' }} x="64" y="277" width="35.8" height="1.1" />
      <rect className="glint" style={{ animationDelay: '-3.0s' }} x="1379" y="282" width="16.3" height="1.2" />
      </g>
      <g style={{ transform: `translateX(${kaydirma.px3}px)` }} className="paralaks">
      <g fill="url(#g3)">
      <rect x="-4" y="256" width="47" height="18" />
      <rect x="-4" y="256" width="47" height="1.6" fill={renk.catiIsik} />
      <rect x="47" y="261" width="28" height="13" />
      <rect x="47" y="261" width="28" height="1.6" fill={renk.catiIsik} />
      <rect x="76" y="255" width="41" height="19" />
      <rect x="76" y="255" width="41" height="1.6" fill={renk.catiIsik} />
      <rect x="121" y="263" width="25" height="11" />
      <rect x="121" y="263" width="25" height="1.6" fill={renk.catiIsik} />
      <rect x="151" y="250" width="45" height="24" />
      <rect x="151" y="250" width="45" height="1.6" fill={renk.catiIsik} />
      <rect x="199" y="254" width="25" height="20" />
      <rect x="199" y="254" width="25" height="1.6" fill={renk.catiIsik} />
      <rect x="225" y="259" width="24" height="15" />
      <rect x="225" y="259" width="24" height="1.6" fill={renk.catiIsik} />
      <rect x="254" y="248" width="34" height="26" />
      <rect x="254" y="248" width="34" height="1.6" fill={renk.catiIsik} />
      <rect x="288" y="264" width="25" height="10" />
      <rect x="288" y="264" width="25" height="1.6" fill={renk.catiIsik} />
      <rect x="316" y="255" width="48" height="19" />
      <rect x="316" y="255" width="48" height="1.6" fill={renk.catiIsik} />
      <rect x="369" y="262" width="29" height="12" />
      <rect x="369" y="262" width="29" height="1.6" fill={renk.catiIsik} />
      <rect x="399" y="261" width="29" height="13" />
      <rect x="399" y="261" width="29" height="1.6" fill={renk.catiIsik} />
      <rect x="431" y="252" width="38" height="22" />
      <rect x="431" y="252" width="38" height="1.6" fill={renk.catiIsik} />
      <rect x="471" y="249" width="44" height="25" />
      <rect x="471" y="249" width="44" height="1.6" fill={renk.catiIsik} />
      <rect x="516" y="260" width="37" height="14" />
      <rect x="516" y="260" width="37" height="1.6" fill={renk.catiIsik} />
      <rect x="553" y="250" width="22" height="24" />
      <rect x="553" y="250" width="22" height="1.6" fill={renk.catiIsik} />
      <rect x="900" y="248" width="50" height="26" />
      <rect x="900" y="248" width="50" height="1.6" fill={renk.catiIsik} />
      <rect x="951" y="248" width="49" height="26" />
      <rect x="951" y="248" width="49" height="1.6" fill={renk.catiIsik} />
      <rect x="1004" y="259" width="31" height="15" />
      <rect x="1004" y="259" width="31" height="1.6" fill={renk.catiIsik} />
      <rect x="1036" y="261" width="25" height="13" />
      <rect x="1036" y="261" width="25" height="1.6" fill={renk.catiIsik} />
      <rect x="1065" y="253" width="23" height="21" />
      <rect x="1065" y="253" width="23" height="1.6" fill={renk.catiIsik} />
      <rect x="1092" y="257" width="38" height="17" />
      <rect x="1092" y="257" width="38" height="1.6" fill={renk.catiIsik} />
      <rect x="1132" y="255" width="20" height="19" />
      <rect x="1132" y="255" width="20" height="1.6" fill={renk.catiIsik} />
      <rect x="1153" y="250" width="45" height="24" />
      <rect x="1153" y="250" width="45" height="1.6" fill={renk.catiIsik} />
      <rect x="1200" y="260" width="30" height="14" />
      <rect x="1200" y="260" width="30" height="1.6" fill={renk.catiIsik} />
      <rect x="1233" y="262" width="46" height="12" />
      <rect x="1233" y="262" width="46" height="1.6" fill={renk.catiIsik} />
      <rect x="1279" y="264" width="43" height="10" />
      <rect x="1279" y="264" width="43" height="1.6" fill={renk.catiIsik} />
      <rect x="1324" y="254" width="31" height="20" />
      <rect x="1324" y="254" width="31" height="1.6" fill={renk.catiIsik} />
      <rect x="1357" y="262" width="28" height="12" />
      <rect x="1357" y="262" width="28" height="1.6" fill={renk.catiIsik} />
      <rect x="1388" y="258" width="29" height="16" />
      <rect x="1388" y="258" width="29" height="1.6" fill={renk.catiIsik} />
      <rect x="1417" y="263" width="47" height="11" />
      <rect x="1417" y="263" width="47" height="1.6" fill={renk.catiIsik} />
      </g>
      <g fill="#fcd34d" opacity={renk.isikOpak}>
      <rect x="29" y="266" width="2.4" height="3" />
      <rect x="56" y="267" width="2.4" height="3" />
      <rect x="66" y="264" width="2.4" height="3" />
      <rect x="79" y="265" width="2.4" height="3" />
      <rect x="110" y="258" width="2.4" height="3" />
      <rect x="210" y="257" width="2.4" height="3" />
      <rect x="212" y="267" width="2.4" height="3" />
      <rect x="218" y="265" width="2.4" height="3" />
      <rect x="281" y="263" width="2.4" height="3" />
      <rect x="282" y="267" width="2.4" height="3" />
      <rect x="267" y="252" width="2.4" height="3" />
      <rect x="298" y="268" width="2.4" height="3" />
      <rect x="297" y="268" width="2.4" height="3" />
      <rect x="329" y="264" width="2.4" height="3" />
      <rect x="356" y="260" width="2.4" height="3" />
      <rect x="388" y="267" width="2.4" height="3" />
      <rect x="377" y="265" width="2.4" height="3" />
      <rect x="382" y="267" width="2.4" height="3" />
      <rect x="412" y="266" width="2.4" height="3" />
      <rect x="403" y="266" width="2.4" height="3" />
      <rect x="411" y="267" width="2.4" height="3" />
      <rect x="438" y="259" width="2.4" height="3" />
      <rect x="451" y="266" width="2.4" height="3" />
      <rect x="528" y="264" width="2.4" height="3" />
      <rect x="565" y="256" width="2.4" height="3" />
      <rect x="566" y="254" width="2.4" height="3" />
      <rect x="936" y="259" width="2.4" height="3" />
      <rect x="960" y="253" width="2.4" height="3" />
      <rect x="1027" y="265" width="2.4" height="3" />
      <rect x="1020" y="263" width="2.4" height="3" />
      <rect x="1046" y="265" width="2.4" height="3" />
      <rect x="1052" y="267" width="2.4" height="3" />
      <rect x="1044" y="266" width="2.4" height="3" />
      <rect x="1119" y="267" width="2.4" height="3" />
      <rect x="1145" y="263" width="2.4" height="3" />
      <rect x="1135" y="258" width="2.4" height="3" />
      <rect x="1140" y="267" width="2.4" height="3" />
      <rect x="1170" y="255" width="2.4" height="3" />
      <rect x="1184" y="257" width="2.4" height="3" />
      <rect x="1179" y="256" width="2.4" height="3" />
      <rect x="1218" y="263" width="2.4" height="3" />
      <rect x="1243" y="266" width="2.4" height="3" />
      <rect x="1248" y="267" width="2.4" height="3" />
      <rect x="1265" y="267" width="2.4" height="3" />
      <rect x="1315" y="267" width="2.4" height="3" />
      <rect x="1301" y="267" width="2.4" height="3" />
      <rect x="1349" y="257" width="2.4" height="3" />
      <rect x="1328" y="258" width="2.4" height="3" />
      <rect x="1407" y="265" width="2.4" height="3" />
      <rect x="1434" y="267" width="2.4" height="3" />
      </g>
      </g>
      <g className="vapur">
      <g transform="translate(0,300)">
      <path d="M0,10 L8,20 L86,20 L94,8 Z" fill={renk.sil3} />
      <rect x="14" y="0" width="64" height="10" fill={renk.vapurGovde} />
      <rect x="22" y="-7" width="44" height="7" fill={renk.vapurGovde} />
      <rect x="40" y="-17" width="7" height="10" fill={renk.sil3} />
      <rect x="18" y="3" width="4" height="3.5" fill={renk.pencere} />
      <rect x="26" y="3" width="4" height="3.5" fill={renk.pencere} />
      <rect x="34" y="3" width="4" height="3.5" fill={renk.pencere} />
      <rect x="42" y="3" width="4" height="3.5" fill={renk.pencere} />
      <rect x="50" y="3" width="4" height="3.5" fill={renk.pencere} />
      <rect x="58" y="3" width="4" height="3.5" fill={renk.pencere} />
      <rect x="66" y="3" width="4" height="3.5" fill={renk.pencere} />
      <rect x="74" y="3" width="4" height="3.5" fill={renk.pencere} />
      <path d="M-60,22 Q-30,19 0,21" stroke={renk.parilti} strokeWidth="1.2" fill="none" />
      </g>
      </g>
      </svg>
    </div>
  );
}
