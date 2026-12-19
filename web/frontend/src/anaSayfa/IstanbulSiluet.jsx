// İstanbul silueti: Sultanahmet Camii, Galata Kulesi, Kız Kulesi, Ayasofya ve Boğaziçi Köprüsü.
// Koordinatlar bir Python betiğiyle üretildi (1440 × 360 birimlik çizim alanı).
// Renkler `renk` prop'undan gelir (gökyüzü durumuna göre değişir),
// `kaydirma` ise fare hareketine göre katmanları kaydırarak derinlik hissi verir.
export default function IstanbulSiluet({ renk, kaydirma = { px1: 0, px2: 0, px3: 0 } }) {
  return (
    <div className="siluet" aria-hidden="true">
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
      <linearGradient id="cami" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={renk.camiUst} />
      <stop offset="1" stopColor={renk.camiAlt} />
      </linearGradient>
      <radialGradient id="kubbe" cx={renk.isikYonu} cy="20%" r="90%">
      <stop offset="0" stopColor={renk.kubbeIsik} />
      <stop offset=".6" stopColor={renk.camiUst} />
      <stop offset="1" stopColor={renk.camiAlt} />
      </radialGradient>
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
      <radialGradient id="fener" cx="50%" cy="50%" r="50%">
      <stop offset="0" stopColor="#fff3c4" />
      <stop offset=".25" stopColor="#fcd34d" stopOpacity=".7" />
      <stop offset="1" stopColor="#fcd34d" stopOpacity="0" />
      </radialGradient>
      <filter id="bul" x="-5%" y="-20%" width="110%" height="140%">
      <feGaussianBlur stdDeviation="1.4 3.2" />
      </filter>
      <clipPath id="suk">
      <rect x="0" y="272" width="1440" height="88" />
      </clipPath>
      </defs>
      <g style={{ transform: `translateX(${kaydirma.px1}px)` }} className="paralaks">
      <path fill="url(#g1)" d="M0,226 C140,214 260,222 380,216 S600,206 760,214 S1000,200 1160,210 S1340,204 1440,209 L1440,274 L0,274 Z" />
      <g fill={renk.sil1Kopru}>
      <rect x="760" y="232" width="680" height="3" />
      <rect x="876" y="168" width="3" height="66" />
      <rect x="881" y="168" width="3" height="66" />
      <rect x="875" y="173" width="10" height="2.4" />
      <rect x="875" y="198" width="10" height="2.4" />
      <rect x="1176" y="168" width="3" height="66" />
      <rect x="1181" y="168" width="3" height="66" />
      <rect x="1175" y="173" width="10" height="2.4" />
      <rect x="1175" y="198" width="10" height="2.4" />
      <path d="M760,232 Q820,200 880,168 Q1030,272 1180,168 Q1310,200 1440,226" fill="none" stroke={renk.sil1Kopru} strokeWidth="1.6" />
      <path d="M890,174.7V232 M900,180.9V232 M910,186.7V232 M920,192V232 M930,196.9V232 M940,201.3V232 M950,205.2V232 M960,208.7V232 M970,211.7V232 M980,214.2V232 M990,216.3V232 M1000,217.9V232 M1010,219.1V232 M1020,219.8V232 M1030,220V232 M1040,219.8V232 M1050,219.1V232 M1060,217.9V232 M1070,216.3V232 M1080,214.2V232 M1090,211.7V232 M1100,208.7V232 M1110,205.2V232 M1120,201.3V232 M1130,196.9V232 M1140,192V232 M1150,186.7V232 M1160,180.9V232 M1170,174.7V232 M770,226.7V232 M780,221.3V232 M790,216V232 M800,210.7V232 M810,205.3V232 M820,200V232 M830,194.7V232 M840,189.3V232 M850,184V232 M860,178.7V232 M870,173.3V232 M1190,170.5V232 M1200,172.9V232 M1210,175.3V232 M1220,177.7V232 M1230,180.1V232 M1240,182.4V232 M1250,184.8V232 M1260,187.1V232 M1270,189.4V232 M1280,191.7V232 M1290,194V232 M1300,196.3V232 M1310,198.5V232 M1320,200.7V232 M1330,202.9V232 M1340,205.1V232 M1350,207.3V232 M1360,209.4V232 M1370,211.6V232 M1380,213.7V232 M1390,215.8V232 M1400,217.9V232 M1410,219.9V232 M1420,222V232 M1430,224V232" fill="none" stroke={renk.sil1Kopru} strokeWidth=".6" opacity=".7" />
      </g>
      <g fill="#fcd34d" opacity={renk.isikOpak}>
      <circle cx="764" cy="231" r="1.1" />
      <circle cx="778" cy="231" r="1.1" />
      <circle cx="792" cy="231" r="1.1" />
      <circle cx="806" cy="231" r="1.1" />
      <circle cx="820" cy="231" r="1.1" />
      <circle cx="834" cy="231" r="1.1" />
      <circle cx="848" cy="231" r="1.1" />
      <circle cx="862" cy="231" r="1.1" />
      <circle cx="876" cy="231" r="1.1" />
      <circle cx="890" cy="231" r="1.1" />
      <circle cx="904" cy="231" r="1.1" />
      <circle cx="918" cy="231" r="1.1" />
      <circle cx="932" cy="231" r="1.1" />
      <circle cx="946" cy="231" r="1.1" />
      <circle cx="960" cy="231" r="1.1" />
      <circle cx="974" cy="231" r="1.1" />
      <circle cx="988" cy="231" r="1.1" />
      <circle cx="1002" cy="231" r="1.1" />
      <circle cx="1016" cy="231" r="1.1" />
      <circle cx="1030" cy="231" r="1.1" />
      <circle cx="1044" cy="231" r="1.1" />
      <circle cx="1058" cy="231" r="1.1" />
      <circle cx="1072" cy="231" r="1.1" />
      <circle cx="1086" cy="231" r="1.1" />
      <circle cx="1100" cy="231" r="1.1" />
      <circle cx="1114" cy="231" r="1.1" />
      <circle cx="1128" cy="231" r="1.1" />
      <circle cx="1142" cy="231" r="1.1" />
      <circle cx="1156" cy="231" r="1.1" />
      <circle cx="1170" cy="231" r="1.1" />
      <circle cx="1184" cy="231" r="1.1" />
      <circle cx="1198" cy="231" r="1.1" />
      <circle cx="1212" cy="231" r="1.1" />
      <circle cx="1226" cy="231" r="1.1" />
      <circle cx="1240" cy="231" r="1.1" />
      <circle cx="1254" cy="231" r="1.1" />
      <circle cx="1268" cy="231" r="1.1" />
      <circle cx="1282" cy="231" r="1.1" />
      <circle cx="1296" cy="231" r="1.1" />
      <circle cx="1310" cy="231" r="1.1" />
      <circle cx="1324" cy="231" r="1.1" />
      <circle cx="1338" cy="231" r="1.1" />
      <circle cx="1352" cy="231" r="1.1" />
      <circle cx="1366" cy="231" r="1.1" />
      <circle cx="1380" cy="231" r="1.1" />
      <circle cx="1394" cy="231" r="1.1" />
      <circle cx="1408" cy="231" r="1.1" />
      <circle cx="1422" cy="231" r="1.1" />
      <circle cx="1436" cy="231" r="1.1" />
      <circle cx="880" cy="166" r="1.6" fill="#f87171" />
      <circle cx="1180" cy="166" r="1.6" fill="#f87171" />
      </g>
      </g>
      <g style={{ transform: `translateX(${kaydirma.px2}px)` }} className="paralaks">
      <g fill="url(#g2)">
      <path d="M0,246 C90,238 200,236 300,238 S430,240 480,242 C520,236 600,232 660,244 L660,274 L0,274 Z" />
      <path d="M930,250 C1000,240 1100,236 1180,238 S1360,242 1440,244 L1440,274 L930,274 Z" />
      <rect x="0" y="225" width="19" height="27" />
      <rect x="23" y="225" width="20" height="27" />
      <rect x="49" y="226" width="21" height="26" />
      <rect x="72" y="230" width="13" height="22" />
      <rect x="91" y="238" width="22" height="14" />
      <rect x="119" y="229" width="23" height="23" />
      <rect x="437" y="238" width="16" height="14" />
      <rect x="454" y="234" width="25" height="18" />
      <rect x="470" y="235" width="12" height="17" />
      <rect x="486" y="232" width="23" height="20" />
      <rect x="512" y="234" width="13" height="18" />
      <rect x="526" y="235" width="14" height="17" />
      <rect x="596" y="227" width="15" height="25" />
      <rect x="615" y="232" width="22" height="20" />
      <rect x="638" y="225" width="16" height="27" />
      <rect x="659" y="224" width="16" height="28" />
      <rect x="930" y="231" width="22" height="23" />
      <rect x="956" y="240" width="16" height="14" />
      <rect x="975" y="236" width="25" height="18" />
      <rect x="1002" y="230" width="21" height="24" />
      <rect x="1026" y="233" width="21" height="21" />
      <rect x="1284" y="229" width="23" height="25" />
      <rect x="1312" y="236" width="19" height="18" />
      <rect x="1333" y="233" width="15" height="21" />
      <rect x="1350" y="226" width="26" height="28" />
      <rect x="1379" y="233" width="18" height="21" />
      <rect x="1400" y="232" width="17" height="22" />
      <rect x="1420" y="226" width="14" height="28" />
      <rect x="1439" y="231" width="14" height="23" />
      </g>
      <g fill="url(#cami)">
      <rect x="162" y="216" width="216" height="32" />
      <rect x="224" y="198" width="92" height="20" />
      <rect x="269.2" y="142" width="1.6" height="13" />
      <circle cx="270" cy="142" r="1.8" />
      <rect x="177.6" y="224" width="2.8" height="8" fill={renk.pencere} />
      <rect x="190.6" y="224" width="2.8" height="8" fill={renk.pencere} />
      <rect x="203.6" y="224" width="2.8" height="8" fill={renk.pencere} />
      <rect x="216.6" y="224" width="2.8" height="8" fill={renk.pencere} />
      <rect x="229.6" y="224" width="2.8" height="8" fill={renk.pencere} />
      <rect x="242.6" y="224" width="2.8" height="8" fill={renk.pencere} />
      <rect x="294.6" y="224" width="2.8" height="8" fill={renk.pencere} />
      <rect x="307.6" y="224" width="2.8" height="8" fill={renk.pencere} />
      <rect x="320.6" y="224" width="2.8" height="8" fill={renk.pencere} />
      <rect x="333.6" y="224" width="2.8" height="8" fill={renk.pencere} />
      <rect x="346.6" y="224" width="2.8" height="8" fill={renk.pencere} />
      <rect x="359.6" y="224" width="2.8" height="8" fill={renk.pencere} />
      <rect x="240.8" y="202" width="2.4" height="9" fill={renk.pencere} />
      <rect x="254.8" y="202" width="2.4" height="9" fill={renk.pencere} />
      <rect x="268.8" y="202" width="2.4" height="9" fill={renk.pencere} />
      <rect x="282.8" y="202" width="2.4" height="9" fill={renk.pencere} />
      <rect x="296.8" y="202" width="2.4" height="9" fill={renk.pencere} />
      <rect x="119" y="122" width="6" height="124" />
      <polygon points="118.4,123 122,104 125.6,123" />
      <rect x="121.5" y="98" width="1" height="7" />
      <rect x="116.4" y="134" width="11.2" height="2.6" />
      <rect x="117.6" y="136.6" width="8.8" height="2" />
      <rect x="116.4" y="158" width="11.2" height="2.6" />
      <rect x="117.6" y="160.6" width="8.8" height="2" />
      <rect x="117.5" y="232" width="9" height="14" />
      <rect x="415" y="122" width="6" height="124" />
      <polygon points="414.4,123 418,104 421.6,123" />
      <rect x="417.5" y="98" width="1" height="7" />
      <rect x="412.4" y="134" width="11.2" height="2.6" />
      <rect x="413.6" y="136.6" width="8.8" height="2" />
      <rect x="412.4" y="158" width="11.2" height="2.6" />
      <rect x="413.6" y="160.6" width="8.8" height="2" />
      <rect x="413.5" y="232" width="9" height="14" />
      <rect x="153" y="92" width="6" height="154" />
      <polygon points="152.4,93 156,74 159.6,93" />
      <rect x="155.5" y="68" width="1" height="7" />
      <rect x="150.4" y="104" width="11.2" height="2.6" />
      <rect x="151.6" y="106.6" width="8.8" height="2" />
      <rect x="150.4" y="128" width="11.2" height="2.6" />
      <rect x="151.6" y="130.6" width="8.8" height="2" />
      <rect x="150.4" y="152" width="11.2" height="2.6" />
      <rect x="151.6" y="154.6" width="8.8" height="2" />
      <rect x="151.5" y="232" width="9" height="14" />
      <rect x="381" y="92" width="6" height="154" />
      <polygon points="380.4,93 384,74 387.6,93" />
      <rect x="383.5" y="68" width="1" height="7" />
      <rect x="378.4" y="104" width="11.2" height="2.6" />
      <rect x="379.6" y="106.6" width="8.8" height="2" />
      <rect x="378.4" y="128" width="11.2" height="2.6" />
      <rect x="379.6" y="130.6" width="8.8" height="2" />
      <rect x="378.4" y="152" width="11.2" height="2.6" />
      <rect x="379.6" y="154.6" width="8.8" height="2" />
      <rect x="379.5" y="232" width="9" height="14" />
      <rect x="183" y="98" width="6" height="148" />
      <polygon points="182.4,99 186,80 189.6,99" />
      <rect x="185.5" y="74" width="1" height="7" />
      <rect x="180.4" y="110" width="11.2" height="2.6" />
      <rect x="181.6" y="112.6" width="8.8" height="2" />
      <rect x="180.4" y="134" width="11.2" height="2.6" />
      <rect x="181.6" y="136.6" width="8.8" height="2" />
      <rect x="180.4" y="158" width="11.2" height="2.6" />
      <rect x="181.6" y="160.6" width="8.8" height="2" />
      <rect x="181.5" y="232" width="9" height="14" />
      <rect x="351" y="98" width="6" height="148" />
      <polygon points="350.4,99 354,80 357.6,99" />
      <rect x="353.5" y="74" width="1" height="7" />
      <rect x="348.4" y="110" width="11.2" height="2.6" />
      <rect x="349.6" y="112.6" width="8.8" height="2" />
      <rect x="348.4" y="134" width="11.2" height="2.6" />
      <rect x="349.6" y="136.6" width="8.8" height="2" />
      <rect x="348.4" y="158" width="11.2" height="2.6" />
      <rect x="349.6" y="160.6" width="8.8" height="2" />
      <rect x="349.5" y="232" width="9" height="14" />
      <rect x="1070" y="204" width="160" height="46" />
      <rect x="1056" y="216" width="16" height="34" />
      <rect x="1228" y="216" width="16" height="34" />
      <polygon points="1056,216 1064,206 1072,216" />
      <polygon points="1228,216 1236,206 1244,216" />
      <rect x="1092" y="190" width="116" height="16" />
      <rect x="1149.2" y="150" width="1.6" height="11" />
      <circle cx="1150" cy="150" r="1.8" />
      <rect x="1099" y="192" width="2" height="7" fill={renk.pencere} />
      <rect x="1109" y="192" width="2" height="7" fill={renk.pencere} />
      <rect x="1119" y="192" width="2" height="7" fill={renk.pencere} />
      <rect x="1129" y="192" width="2" height="7" fill={renk.pencere} />
      <rect x="1139" y="192" width="2" height="7" fill={renk.pencere} />
      <rect x="1149" y="192" width="2" height="7" fill={renk.pencere} />
      <rect x="1159" y="192" width="2" height="7" fill={renk.pencere} />
      <rect x="1169" y="192" width="2" height="7" fill={renk.pencere} />
      <rect x="1179" y="192" width="2" height="7" fill={renk.pencere} />
      <rect x="1189" y="192" width="2" height="7" fill={renk.pencere} />
      <rect x="1199" y="192" width="2" height="7" fill={renk.pencere} />
      <rect x="1076.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1088.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1100.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1112.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1124.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1136.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1148.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1160.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1172.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1184.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1196.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1208.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1220.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1034.5" y="110" width="7" height="138" />
      <polygon points="1033.9,111 1038,92 1042.1,111" />
      <rect x="1037.5" y="86" width="1" height="7" />
      <rect x="1031.9" y="122" width="12.2" height="2.6" />
      <rect x="1033.1" y="124.6" width="9.8" height="2" />
      <rect x="1031.9" y="146" width="12.2" height="2.6" />
      <rect x="1033.1" y="148.6" width="9.8" height="2" />
      <rect x="1033" y="234" width="10" height="14" />
      <rect x="1258.5" y="110" width="7" height="138" />
      <polygon points="1257.9,111 1262,92 1266.1,111" />
      <rect x="1261.5" y="86" width="1" height="7" />
      <rect x="1255.9" y="122" width="12.2" height="2.6" />
      <rect x="1257.1" y="124.6" width="9.8" height="2" />
      <rect x="1255.9" y="146" width="12.2" height="2.6" />
      <rect x="1257.1" y="148.6" width="9.8" height="2" />
      <rect x="1257" y="234" width="10" height="14" />
      <rect x="1059.5" y="130" width="5" height="88" />
      <polygon points="1058.9,131 1062,112 1065.1,131" />
      <rect x="1061.5" y="106" width="1" height="7" />
      <rect x="1056.9" y="142" width="10.2" height="2.6" />
      <rect x="1058.1" y="144.6" width="7.8" height="2" />
      <rect x="1058" y="204" width="8" height="14" />
      <rect x="1237.5" y="122" width="9" height="96" />
      <polygon points="1236.9,123 1242,104 1247.1,123" />
      <rect x="1241.5" y="98" width="1" height="7" />
      <rect x="1234.9" y="134" width="14.2" height="2.6" />
      <rect x="1236.1" y="136.6" width="11.8" height="2" />
      <rect x="1236" y="204" width="12" height="14" />
      <rect x="544" y="142" width="32" height="100" />
      <rect x="541" y="134" width="38" height="10" />
      <rect x="543" y="118" width="34" height="16" />
      <rect x="559.2" y="64" width="1.6" height="9" />
      <circle cx="560" cy="64" r="1.8" />
      <rect x="554" y="154" width="4" height="9" fill={renk.pencere} />
      <rect x="562" y="154" width="4" height="9" fill={renk.pencere} />
      <rect x="554" y="178" width="4" height="9" fill={renk.pencere} />
      <rect x="562" y="178" width="4" height="9" fill={renk.pencere} />
      <rect x="554" y="202" width="4" height="9" fill={renk.pencere} />
      <rect x="562" y="202" width="4" height="9" fill={renk.pencere} />
      <rect x="544.5" y="121" width="3" height="9" fill={renk.pencereParlak} />
      <rect x="551.5" y="121" width="3" height="9" fill={renk.pencereParlak} />
      <rect x="558.5" y="121" width="3" height="9" fill={renk.pencereParlak} />
      <rect x="565.5" y="121" width="3" height="9" fill={renk.pencereParlak} />
      <rect x="572.5" y="121" width="3" height="9" fill={renk.pencereParlak} />
      </g>
      <g fill="url(#kubbe)">
      <path d="M218,198 A52,44 0 0 1 322,198 Z" />
      <path d="M180,214 A32,26 0 0 1 244,214 Z" />
      <path d="M296,214 A32,26 0 0 1 360,214 Z" />
      <path d="M270,204 A0,0 0 0 1 270,204 Z" />
      <path d="M162,218 A16,13 0 0 1 194,218 Z" />
      <path d="M346,218 A16,13 0 0 1 378,218 Z" />
      <path d="M222,208 A18,14 0 0 1 258,208 Z" />
      <path d="M282,208 A18,14 0 0 1 318,208 Z" />
      <path d="M1090,190 A60,30 0 0 1 1210,190 Z" />
      <path d="M1052,204 A36,20 0 0 1 1124,204 Z" />
      <path d="M1176,204 A36,20 0 0 1 1248,204 Z" />
      <path d="M1106,200 A14,10 0 0 1 1134,200 Z" />
      <path d="M1166,200 A14,10 0 0 1 1194,200 Z" />
      <polygon points="540,119 560,72 580,119" />
      </g>
      <g fill="#fcd34d" opacity={renk.isikOpak}>
      <rect x="14" y="241" width="2" height="2.6" />
      <rect x="27" y="242" width="2" height="2.6" />
      <rect x="58" y="232" width="2" height="2.6" />
      <rect x="105" y="241" width="2" height="2.6" />
      <rect x="440" y="241" width="2" height="2.6" />
      <rect x="456" y="242" width="2" height="2.6" />
      <rect x="472" y="240" width="2" height="2.6" />
      <rect x="494" y="238" width="2" height="2.6" />
      <rect x="517" y="242" width="2" height="2.6" />
      <rect x="630" y="237" width="2" height="2.6" />
      <rect x="663" y="238" width="2" height="2.6" />
      <rect x="936" y="236" width="2" height="2.6" />
      <rect x="979" y="238" width="2" height="2.6" />
      <rect x="1013" y="237" width="2" height="2.6" />
      <rect x="1037" y="242" width="2" height="2.6" />
      <rect x="1299" y="244" width="2" height="2.6" />
      <rect x="1325" y="238" width="2" height="2.6" />
      <rect x="1336" y="239" width="2" height="2.6" />
      <rect x="1352" y="230" width="2" height="2.6" />
      <rect x="1381" y="237" width="2" height="2.6" />
      <rect x="1404" y="235" width="2" height="2.6" />
      <rect x="1427" y="244" width="2" height="2.6" />
      <rect x="1441" y="240" width="2" height="2.6" />
      </g>
      </g>
      <rect x="0" y="160" width="1440" height="112" fill="url(#pus)" />
      <rect x="0" y="272" width="1440" height="88" fill="url(#su)" />
      <g clipPath="url(#suk)" opacity=".4">
      <g transform="translate(0,546) scale(1,-1)" filter="url(#bul)">
      <path fill="url(#g1)" d="M0,226 C140,214 260,222 380,216 S600,206 760,214 S1000,200 1160,210 S1340,204 1440,209 L1440,274 L0,274 Z" />
      <g fill={renk.sil1Kopru}>
      <rect x="760" y="232" width="680" height="3" />
      <rect x="876" y="168" width="3" height="66" />
      <rect x="881" y="168" width="3" height="66" />
      <rect x="875" y="173" width="10" height="2.4" />
      <rect x="875" y="198" width="10" height="2.4" />
      <rect x="1176" y="168" width="3" height="66" />
      <rect x="1181" y="168" width="3" height="66" />
      <rect x="1175" y="173" width="10" height="2.4" />
      <rect x="1175" y="198" width="10" height="2.4" />
      <path d="M760,232 Q820,200 880,168 Q1030,272 1180,168 Q1310,200 1440,226" fill="none" stroke={renk.sil1Kopru} strokeWidth="1.6" />
      <path d="M890,174.7V232 M900,180.9V232 M910,186.7V232 M920,192V232 M930,196.9V232 M940,201.3V232 M950,205.2V232 M960,208.7V232 M970,211.7V232 M980,214.2V232 M990,216.3V232 M1000,217.9V232 M1010,219.1V232 M1020,219.8V232 M1030,220V232 M1040,219.8V232 M1050,219.1V232 M1060,217.9V232 M1070,216.3V232 M1080,214.2V232 M1090,211.7V232 M1100,208.7V232 M1110,205.2V232 M1120,201.3V232 M1130,196.9V232 M1140,192V232 M1150,186.7V232 M1160,180.9V232 M1170,174.7V232 M770,226.7V232 M780,221.3V232 M790,216V232 M800,210.7V232 M810,205.3V232 M820,200V232 M830,194.7V232 M840,189.3V232 M850,184V232 M860,178.7V232 M870,173.3V232 M1190,170.5V232 M1200,172.9V232 M1210,175.3V232 M1220,177.7V232 M1230,180.1V232 M1240,182.4V232 M1250,184.8V232 M1260,187.1V232 M1270,189.4V232 M1280,191.7V232 M1290,194V232 M1300,196.3V232 M1310,198.5V232 M1320,200.7V232 M1330,202.9V232 M1340,205.1V232 M1350,207.3V232 M1360,209.4V232 M1370,211.6V232 M1380,213.7V232 M1390,215.8V232 M1400,217.9V232 M1410,219.9V232 M1420,222V232 M1430,224V232" fill="none" stroke={renk.sil1Kopru} strokeWidth=".6" opacity=".7" />
      </g>
      <g fill="#fcd34d" opacity={renk.isikOpak}>
      <circle cx="764" cy="231" r="1.1" />
      <circle cx="778" cy="231" r="1.1" />
      <circle cx="792" cy="231" r="1.1" />
      <circle cx="806" cy="231" r="1.1" />
      <circle cx="820" cy="231" r="1.1" />
      <circle cx="834" cy="231" r="1.1" />
      <circle cx="848" cy="231" r="1.1" />
      <circle cx="862" cy="231" r="1.1" />
      <circle cx="876" cy="231" r="1.1" />
      <circle cx="890" cy="231" r="1.1" />
      <circle cx="904" cy="231" r="1.1" />
      <circle cx="918" cy="231" r="1.1" />
      <circle cx="932" cy="231" r="1.1" />
      <circle cx="946" cy="231" r="1.1" />
      <circle cx="960" cy="231" r="1.1" />
      <circle cx="974" cy="231" r="1.1" />
      <circle cx="988" cy="231" r="1.1" />
      <circle cx="1002" cy="231" r="1.1" />
      <circle cx="1016" cy="231" r="1.1" />
      <circle cx="1030" cy="231" r="1.1" />
      <circle cx="1044" cy="231" r="1.1" />
      <circle cx="1058" cy="231" r="1.1" />
      <circle cx="1072" cy="231" r="1.1" />
      <circle cx="1086" cy="231" r="1.1" />
      <circle cx="1100" cy="231" r="1.1" />
      <circle cx="1114" cy="231" r="1.1" />
      <circle cx="1128" cy="231" r="1.1" />
      <circle cx="1142" cy="231" r="1.1" />
      <circle cx="1156" cy="231" r="1.1" />
      <circle cx="1170" cy="231" r="1.1" />
      <circle cx="1184" cy="231" r="1.1" />
      <circle cx="1198" cy="231" r="1.1" />
      <circle cx="1212" cy="231" r="1.1" />
      <circle cx="1226" cy="231" r="1.1" />
      <circle cx="1240" cy="231" r="1.1" />
      <circle cx="1254" cy="231" r="1.1" />
      <circle cx="1268" cy="231" r="1.1" />
      <circle cx="1282" cy="231" r="1.1" />
      <circle cx="1296" cy="231" r="1.1" />
      <circle cx="1310" cy="231" r="1.1" />
      <circle cx="1324" cy="231" r="1.1" />
      <circle cx="1338" cy="231" r="1.1" />
      <circle cx="1352" cy="231" r="1.1" />
      <circle cx="1366" cy="231" r="1.1" />
      <circle cx="1380" cy="231" r="1.1" />
      <circle cx="1394" cy="231" r="1.1" />
      <circle cx="1408" cy="231" r="1.1" />
      <circle cx="1422" cy="231" r="1.1" />
      <circle cx="1436" cy="231" r="1.1" />
      <circle cx="880" cy="166" r="1.6" fill="#f87171" />
      <circle cx="1180" cy="166" r="1.6" fill="#f87171" />
      </g>
      <g fill="url(#g2)">
      <path d="M0,246 C90,238 200,236 300,238 S430,240 480,242 C520,236 600,232 660,244 L660,274 L0,274 Z" />
      <path d="M930,250 C1000,240 1100,236 1180,238 S1360,242 1440,244 L1440,274 L930,274 Z" />
      <rect x="0" y="225" width="19" height="27" />
      <rect x="23" y="225" width="20" height="27" />
      <rect x="49" y="226" width="21" height="26" />
      <rect x="72" y="230" width="13" height="22" />
      <rect x="91" y="238" width="22" height="14" />
      <rect x="119" y="229" width="23" height="23" />
      <rect x="437" y="238" width="16" height="14" />
      <rect x="454" y="234" width="25" height="18" />
      <rect x="470" y="235" width="12" height="17" />
      <rect x="486" y="232" width="23" height="20" />
      <rect x="512" y="234" width="13" height="18" />
      <rect x="526" y="235" width="14" height="17" />
      <rect x="596" y="227" width="15" height="25" />
      <rect x="615" y="232" width="22" height="20" />
      <rect x="638" y="225" width="16" height="27" />
      <rect x="659" y="224" width="16" height="28" />
      <rect x="930" y="231" width="22" height="23" />
      <rect x="956" y="240" width="16" height="14" />
      <rect x="975" y="236" width="25" height="18" />
      <rect x="1002" y="230" width="21" height="24" />
      <rect x="1026" y="233" width="21" height="21" />
      <rect x="1284" y="229" width="23" height="25" />
      <rect x="1312" y="236" width="19" height="18" />
      <rect x="1333" y="233" width="15" height="21" />
      <rect x="1350" y="226" width="26" height="28" />
      <rect x="1379" y="233" width="18" height="21" />
      <rect x="1400" y="232" width="17" height="22" />
      <rect x="1420" y="226" width="14" height="28" />
      <rect x="1439" y="231" width="14" height="23" />
      </g>
      <g fill="url(#cami)">
      <rect x="162" y="216" width="216" height="32" />
      <rect x="224" y="198" width="92" height="20" />
      <rect x="269.2" y="142" width="1.6" height="13" />
      <circle cx="270" cy="142" r="1.8" />
      <rect x="177.6" y="224" width="2.8" height="8" fill={renk.pencere} />
      <rect x="190.6" y="224" width="2.8" height="8" fill={renk.pencere} />
      <rect x="203.6" y="224" width="2.8" height="8" fill={renk.pencere} />
      <rect x="216.6" y="224" width="2.8" height="8" fill={renk.pencere} />
      <rect x="229.6" y="224" width="2.8" height="8" fill={renk.pencere} />
      <rect x="242.6" y="224" width="2.8" height="8" fill={renk.pencere} />
      <rect x="294.6" y="224" width="2.8" height="8" fill={renk.pencere} />
      <rect x="307.6" y="224" width="2.8" height="8" fill={renk.pencere} />
      <rect x="320.6" y="224" width="2.8" height="8" fill={renk.pencere} />
      <rect x="333.6" y="224" width="2.8" height="8" fill={renk.pencere} />
      <rect x="346.6" y="224" width="2.8" height="8" fill={renk.pencere} />
      <rect x="359.6" y="224" width="2.8" height="8" fill={renk.pencere} />
      <rect x="240.8" y="202" width="2.4" height="9" fill={renk.pencere} />
      <rect x="254.8" y="202" width="2.4" height="9" fill={renk.pencere} />
      <rect x="268.8" y="202" width="2.4" height="9" fill={renk.pencere} />
      <rect x="282.8" y="202" width="2.4" height="9" fill={renk.pencere} />
      <rect x="296.8" y="202" width="2.4" height="9" fill={renk.pencere} />
      <rect x="119" y="122" width="6" height="124" />
      <polygon points="118.4,123 122,104 125.6,123" />
      <rect x="121.5" y="98" width="1" height="7" />
      <rect x="116.4" y="134" width="11.2" height="2.6" />
      <rect x="117.6" y="136.6" width="8.8" height="2" />
      <rect x="116.4" y="158" width="11.2" height="2.6" />
      <rect x="117.6" y="160.6" width="8.8" height="2" />
      <rect x="117.5" y="232" width="9" height="14" />
      <rect x="415" y="122" width="6" height="124" />
      <polygon points="414.4,123 418,104 421.6,123" />
      <rect x="417.5" y="98" width="1" height="7" />
      <rect x="412.4" y="134" width="11.2" height="2.6" />
      <rect x="413.6" y="136.6" width="8.8" height="2" />
      <rect x="412.4" y="158" width="11.2" height="2.6" />
      <rect x="413.6" y="160.6" width="8.8" height="2" />
      <rect x="413.5" y="232" width="9" height="14" />
      <rect x="153" y="92" width="6" height="154" />
      <polygon points="152.4,93 156,74 159.6,93" />
      <rect x="155.5" y="68" width="1" height="7" />
      <rect x="150.4" y="104" width="11.2" height="2.6" />
      <rect x="151.6" y="106.6" width="8.8" height="2" />
      <rect x="150.4" y="128" width="11.2" height="2.6" />
      <rect x="151.6" y="130.6" width="8.8" height="2" />
      <rect x="150.4" y="152" width="11.2" height="2.6" />
      <rect x="151.6" y="154.6" width="8.8" height="2" />
      <rect x="151.5" y="232" width="9" height="14" />
      <rect x="381" y="92" width="6" height="154" />
      <polygon points="380.4,93 384,74 387.6,93" />
      <rect x="383.5" y="68" width="1" height="7" />
      <rect x="378.4" y="104" width="11.2" height="2.6" />
      <rect x="379.6" y="106.6" width="8.8" height="2" />
      <rect x="378.4" y="128" width="11.2" height="2.6" />
      <rect x="379.6" y="130.6" width="8.8" height="2" />
      <rect x="378.4" y="152" width="11.2" height="2.6" />
      <rect x="379.6" y="154.6" width="8.8" height="2" />
      <rect x="379.5" y="232" width="9" height="14" />
      <rect x="183" y="98" width="6" height="148" />
      <polygon points="182.4,99 186,80 189.6,99" />
      <rect x="185.5" y="74" width="1" height="7" />
      <rect x="180.4" y="110" width="11.2" height="2.6" />
      <rect x="181.6" y="112.6" width="8.8" height="2" />
      <rect x="180.4" y="134" width="11.2" height="2.6" />
      <rect x="181.6" y="136.6" width="8.8" height="2" />
      <rect x="180.4" y="158" width="11.2" height="2.6" />
      <rect x="181.6" y="160.6" width="8.8" height="2" />
      <rect x="181.5" y="232" width="9" height="14" />
      <rect x="351" y="98" width="6" height="148" />
      <polygon points="350.4,99 354,80 357.6,99" />
      <rect x="353.5" y="74" width="1" height="7" />
      <rect x="348.4" y="110" width="11.2" height="2.6" />
      <rect x="349.6" y="112.6" width="8.8" height="2" />
      <rect x="348.4" y="134" width="11.2" height="2.6" />
      <rect x="349.6" y="136.6" width="8.8" height="2" />
      <rect x="348.4" y="158" width="11.2" height="2.6" />
      <rect x="349.6" y="160.6" width="8.8" height="2" />
      <rect x="349.5" y="232" width="9" height="14" />
      <rect x="1070" y="204" width="160" height="46" />
      <rect x="1056" y="216" width="16" height="34" />
      <rect x="1228" y="216" width="16" height="34" />
      <polygon points="1056,216 1064,206 1072,216" />
      <polygon points="1228,216 1236,206 1244,216" />
      <rect x="1092" y="190" width="116" height="16" />
      <rect x="1149.2" y="150" width="1.6" height="11" />
      <circle cx="1150" cy="150" r="1.8" />
      <rect x="1099" y="192" width="2" height="7" fill={renk.pencere} />
      <rect x="1109" y="192" width="2" height="7" fill={renk.pencere} />
      <rect x="1119" y="192" width="2" height="7" fill={renk.pencere} />
      <rect x="1129" y="192" width="2" height="7" fill={renk.pencere} />
      <rect x="1139" y="192" width="2" height="7" fill={renk.pencere} />
      <rect x="1149" y="192" width="2" height="7" fill={renk.pencere} />
      <rect x="1159" y="192" width="2" height="7" fill={renk.pencere} />
      <rect x="1169" y="192" width="2" height="7" fill={renk.pencere} />
      <rect x="1179" y="192" width="2" height="7" fill={renk.pencere} />
      <rect x="1189" y="192" width="2" height="7" fill={renk.pencere} />
      <rect x="1199" y="192" width="2" height="7" fill={renk.pencere} />
      <rect x="1076.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1088.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1100.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1112.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1124.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1136.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1148.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1160.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1172.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1184.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1196.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1208.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1220.8" y="212" width="2.4" height="10" fill={renk.pencere} />
      <rect x="1034.5" y="110" width="7" height="138" />
      <polygon points="1033.9,111 1038,92 1042.1,111" />
      <rect x="1037.5" y="86" width="1" height="7" />
      <rect x="1031.9" y="122" width="12.2" height="2.6" />
      <rect x="1033.1" y="124.6" width="9.8" height="2" />
      <rect x="1031.9" y="146" width="12.2" height="2.6" />
      <rect x="1033.1" y="148.6" width="9.8" height="2" />
      <rect x="1033" y="234" width="10" height="14" />
      <rect x="1258.5" y="110" width="7" height="138" />
      <polygon points="1257.9,111 1262,92 1266.1,111" />
      <rect x="1261.5" y="86" width="1" height="7" />
      <rect x="1255.9" y="122" width="12.2" height="2.6" />
      <rect x="1257.1" y="124.6" width="9.8" height="2" />
      <rect x="1255.9" y="146" width="12.2" height="2.6" />
      <rect x="1257.1" y="148.6" width="9.8" height="2" />
      <rect x="1257" y="234" width="10" height="14" />
      <rect x="1059.5" y="130" width="5" height="88" />
      <polygon points="1058.9,131 1062,112 1065.1,131" />
      <rect x="1061.5" y="106" width="1" height="7" />
      <rect x="1056.9" y="142" width="10.2" height="2.6" />
      <rect x="1058.1" y="144.6" width="7.8" height="2" />
      <rect x="1058" y="204" width="8" height="14" />
      <rect x="1237.5" y="122" width="9" height="96" />
      <polygon points="1236.9,123 1242,104 1247.1,123" />
      <rect x="1241.5" y="98" width="1" height="7" />
      <rect x="1234.9" y="134" width="14.2" height="2.6" />
      <rect x="1236.1" y="136.6" width="11.8" height="2" />
      <rect x="1236" y="204" width="12" height="14" />
      <rect x="544" y="142" width="32" height="100" />
      <rect x="541" y="134" width="38" height="10" />
      <rect x="543" y="118" width="34" height="16" />
      <rect x="559.2" y="64" width="1.6" height="9" />
      <circle cx="560" cy="64" r="1.8" />
      <rect x="554" y="154" width="4" height="9" fill={renk.pencere} />
      <rect x="562" y="154" width="4" height="9" fill={renk.pencere} />
      <rect x="554" y="178" width="4" height="9" fill={renk.pencere} />
      <rect x="562" y="178" width="4" height="9" fill={renk.pencere} />
      <rect x="554" y="202" width="4" height="9" fill={renk.pencere} />
      <rect x="562" y="202" width="4" height="9" fill={renk.pencere} />
      <rect x="544.5" y="121" width="3" height="9" fill={renk.pencereParlak} />
      <rect x="551.5" y="121" width="3" height="9" fill={renk.pencereParlak} />
      <rect x="558.5" y="121" width="3" height="9" fill={renk.pencereParlak} />
      <rect x="565.5" y="121" width="3" height="9" fill={renk.pencereParlak} />
      <rect x="572.5" y="121" width="3" height="9" fill={renk.pencereParlak} />
      </g>
      <g fill="url(#kubbe)">
      <path d="M218,198 A52,44 0 0 1 322,198 Z" />
      <path d="M180,214 A32,26 0 0 1 244,214 Z" />
      <path d="M296,214 A32,26 0 0 1 360,214 Z" />
      <path d="M270,204 A0,0 0 0 1 270,204 Z" />
      <path d="M162,218 A16,13 0 0 1 194,218 Z" />
      <path d="M346,218 A16,13 0 0 1 378,218 Z" />
      <path d="M222,208 A18,14 0 0 1 258,208 Z" />
      <path d="M282,208 A18,14 0 0 1 318,208 Z" />
      <path d="M1090,190 A60,30 0 0 1 1210,190 Z" />
      <path d="M1052,204 A36,20 0 0 1 1124,204 Z" />
      <path d="M1176,204 A36,20 0 0 1 1248,204 Z" />
      <path d="M1106,200 A14,10 0 0 1 1134,200 Z" />
      <path d="M1166,200 A14,10 0 0 1 1194,200 Z" />
      <polygon points="540,119 560,72 580,119" />
      </g>
      <g fill="#fcd34d" opacity={renk.isikOpak}>
      <rect x="14" y="241" width="2" height="2.6" />
      <rect x="27" y="242" width="2" height="2.6" />
      <rect x="58" y="232" width="2" height="2.6" />
      <rect x="105" y="241" width="2" height="2.6" />
      <rect x="440" y="241" width="2" height="2.6" />
      <rect x="456" y="242" width="2" height="2.6" />
      <rect x="472" y="240" width="2" height="2.6" />
      <rect x="494" y="238" width="2" height="2.6" />
      <rect x="517" y="242" width="2" height="2.6" />
      <rect x="630" y="237" width="2" height="2.6" />
      <rect x="663" y="238" width="2" height="2.6" />
      <rect x="936" y="236" width="2" height="2.6" />
      <rect x="979" y="238" width="2" height="2.6" />
      <rect x="1013" y="237" width="2" height="2.6" />
      <rect x="1037" y="242" width="2" height="2.6" />
      <rect x="1299" y="244" width="2" height="2.6" />
      <rect x="1325" y="238" width="2" height="2.6" />
      <rect x="1336" y="239" width="2" height="2.6" />
      <rect x="1352" y="230" width="2" height="2.6" />
      <rect x="1381" y="237" width="2" height="2.6" />
      <rect x="1404" y="235" width="2" height="2.6" />
      <rect x="1427" y="244" width="2" height="2.6" />
      <rect x="1441" y="240" width="2" height="2.6" />
      </g>
      <g fill="url(#cami)">
      <path d="M674,274 C680,267 696,265 710,266 S750,264 768,274 Z" />
      <rect x="690" y="244" width="46" height="24" />
      <polygon points="688,244 713,234 738,244" />
      <rect x="734" y="252" width="18" height="16" />
      <rect x="713" y="200" width="14" height="46" />
      <rect x="711" y="196" width="18" height="5" />
      <rect x="715" y="184" width="10" height="12" />
      </g>
      <g fill="url(#kubbe)">
      <path d="M714,184 A6,6 0 0 1 726,184 Z" />
      <rect x="719.3" y="168" width="1.4" height="12" />
      </g>
      <rect x="717" y="208" width="6" height="8" fill={renk.pencere} />
      <rect x="717" y="224" width="6" height="8" fill={renk.pencere} />
      <rect x="716.5" y="186" width="7" height="8" fill={renk.pencereParlak} />
      <rect x="696" y="250" width="4" height="7" fill={renk.pencere} />
      <rect x="708" y="250" width="4" height="7" fill={renk.pencere} />
      <rect x="720" y="250" width="4" height="7" fill={renk.pencere} />
      <circle cx="720" cy="190" r="34" fill="url(#fener)" opacity={renk.isikOpak} />
      <g fill="url(#g3)">
      <rect x="-4" y="255" width="42" height="19" />
      <rect x="-4" y="255" width="42" height="1.6" fill={renk.catiIsik} />
      <rect x="38" y="262" width="39" height="12" />
      <rect x="38" y="262" width="39" height="1.6" fill={renk.catiIsik} />
      <rect x="77" y="247" width="34" height="27" />
      <rect x="77" y="247" width="34" height="1.6" fill={renk.catiIsik} />
      <rect x="113" y="262" width="31" height="12" />
      <rect x="113" y="262" width="31" height="1.6" fill={renk.catiIsik} />
      <rect x="148" y="252" width="41" height="22" />
      <rect x="148" y="252" width="41" height="1.6" fill={renk.catiIsik} />
      <rect x="189" y="251" width="28" height="23" />
      <rect x="189" y="251" width="28" height="1.6" fill={renk.catiIsik} />
      <rect x="220" y="247" width="34" height="27" />
      <rect x="220" y="247" width="34" height="1.6" fill={renk.catiIsik} />
      <rect x="258" y="248" width="44" height="26" />
      <rect x="258" y="248" width="44" height="1.6" fill={renk.catiIsik} />
      <rect x="304" y="262" width="39" height="12" />
      <rect x="304" y="262" width="39" height="1.6" fill={renk.catiIsik} />
      <rect x="347" y="249" width="41" height="25" />
      <rect x="347" y="249" width="41" height="1.6" fill={renk.catiIsik} />
      <rect x="393" y="258" width="39" height="16" />
      <rect x="393" y="258" width="39" height="1.6" fill={renk.catiIsik} />
      <rect x="437" y="250" width="49" height="24" />
      <rect x="437" y="250" width="49" height="1.6" fill={renk.catiIsik} />
      <rect x="491" y="258" width="33" height="16" />
      <rect x="491" y="258" width="33" height="1.6" fill={renk.catiIsik} />
      <rect x="980" y="254" width="49" height="20" />
      <rect x="980" y="254" width="49" height="1.6" fill={renk.catiIsik} />
      <rect x="1032" y="263" width="31" height="11" />
      <rect x="1032" y="263" width="31" height="1.6" fill={renk.catiIsik} />
      <rect x="1065" y="259" width="46" height="15" />
      <rect x="1065" y="259" width="46" height="1.6" fill={renk.catiIsik} />
      <rect x="1114" y="256" width="35" height="18" />
      <rect x="1114" y="256" width="35" height="1.6" fill={renk.catiIsik} />
      <rect x="1152" y="248" width="40" height="26" />
      <rect x="1152" y="248" width="40" height="1.6" fill={renk.catiIsik} />
      <rect x="1196" y="256" width="21" height="18" />
      <rect x="1196" y="256" width="21" height="1.6" fill={renk.catiIsik} />
      <rect x="1220" y="258" width="34" height="16" />
      <rect x="1220" y="258" width="34" height="1.6" fill={renk.catiIsik} />
      <rect x="1256" y="260" width="27" height="14" />
      <rect x="1256" y="260" width="27" height="1.6" fill={renk.catiIsik} />
      <rect x="1288" y="250" width="23" height="24" />
      <rect x="1288" y="250" width="23" height="1.6" fill={renk.catiIsik} />
      <rect x="1316" y="253" width="37" height="21" />
      <rect x="1316" y="253" width="37" height="1.6" fill={renk.catiIsik} />
      <rect x="1358" y="258" width="26" height="16" />
      <rect x="1358" y="258" width="26" height="1.6" fill={renk.catiIsik} />
      <rect x="1389" y="259" width="21" height="15" />
      <rect x="1389" y="259" width="21" height="1.6" fill={renk.catiIsik} />
      <rect x="1414" y="248" width="42" height="26" />
      <rect x="1414" y="248" width="42" height="1.6" fill={renk.catiIsik} />
      </g>
      <g fill="#fcd34d" opacity={renk.isikOpak}>
      <rect x="43" y="267" width="2.4" height="3" />
      <rect x="50" y="266" width="2.4" height="3" />
      <rect x="45" y="265" width="2.4" height="3" />
      <rect x="103" y="251" width="2.4" height="3" />
      <rect x="103" y="254" width="2.4" height="3" />
      <rect x="118" y="266" width="2.4" height="3" />
      <rect x="116" y="266" width="2.4" height="3" />
      <rect x="134" y="265" width="2.4" height="3" />
      <rect x="151" y="264" width="2.4" height="3" />
      <rect x="155" y="256" width="2.4" height="3" />
      <rect x="156" y="265" width="2.4" height="3" />
      <rect x="204" y="265" width="2.4" height="3" />
      <rect x="210" y="261" width="2.4" height="3" />
      <rect x="307" y="265" width="2.4" height="3" />
      <rect x="337" y="267" width="2.4" height="3" />
      <rect x="310" y="266" width="2.4" height="3" />
      <rect x="350" y="263" width="2.4" height="3" />
      <rect x="369" y="256" width="2.4" height="3" />
      <rect x="420" y="263" width="2.4" height="3" />
      <rect x="455" y="258" width="2.4" height="3" />
      <rect x="465" y="263" width="2.4" height="3" />
      <rect x="456" y="256" width="2.4" height="3" />
      <rect x="506" y="262" width="2.4" height="3" />
      <rect x="991" y="259" width="2.4" height="3" />
      <rect x="1143" y="265" width="2.4" height="3" />
      <rect x="1175" y="265" width="2.4" height="3" />
      <rect x="1175" y="253" width="2.4" height="3" />
      <rect x="1157" y="259" width="2.4" height="3" />
      <rect x="1203" y="259" width="2.4" height="3" />
      <rect x="1209" y="261" width="2.4" height="3" />
      <rect x="1369" y="262" width="2.4" height="3" />
      <rect x="1361" y="267" width="2.4" height="3" />
      <rect x="1376" y="265" width="2.4" height="3" />
      <rect x="1396" y="264" width="2.4" height="3" />
      <rect x="1442" y="258" width="2.4" height="3" />
      </g>
      </g>
      </g>
      <ellipse cx={renk.bodyX} cy="276" rx="200" ry="88" fill="url(#yans)" />
      <g fill={renk.parilti}>
      <rect className="glint" style={{ animationDelay: '-1.6s' }} x="922" y="329" width="109.2" height="2.1" />
      <rect className="glint" style={{ animationDelay: '-2.5s' }} x="13" y="335" width="45.1" height="2.3" />
      <rect className="glint" style={{ animationDelay: '-2.3s' }} x="1029" y="325" width="84.8" height="2.1" />
      <rect className="glint" style={{ animationDelay: '-1.3s' }} x="419" y="320" width="70.2" height="2" />
      <rect className="glint" style={{ animationDelay: '-3.5s' }} x="1314" y="289" width="71.9" height="1.3" />
      <rect className="glint" style={{ animationDelay: '-1.0s' }} x="799" y="292" width="30.7" height="1.4" />
      <rect className="glint" style={{ animationDelay: '-2.1s' }} x="656" y="288" width="36.7" height="1.3" />
      <rect className="glint" style={{ animationDelay: '-3.4s' }} x="713" y="310" width="89.8" height="1.8" />
      <rect className="glint" style={{ animationDelay: '-0.1s' }} x="700" y="341" width="32.2" height="2.4" />
      <rect className="glint" style={{ animationDelay: '-3.1s' }} x="998" y="347" width="81" height="2.5" />
      <rect className="glint" style={{ animationDelay: '-3.2s' }} x="131" y="280" width="26.1" height="1.2" />
      <rect className="glint" style={{ animationDelay: '-0.7s' }} x="686" y="331" width="23.8" height="2.2" />
      <rect className="glint" style={{ animationDelay: '-0.6s' }} x="1057" y="294" width="54.7" height="1.4" />
      <rect className="glint" style={{ animationDelay: '-2.8s' }} x="1008" y="343" width="115.7" height="2.4" />
      <rect className="glint" style={{ animationDelay: '-0.3s' }} x="453" y="351" width="125.1" height="2.6" />
      <rect className="glint" style={{ animationDelay: '-2.2s' }} x="1150" y="333" width="86.7" height="2.2" />
      <rect className="glint" style={{ animationDelay: '-2.1s' }} x="1146" y="298" width="61.6" height="1.5" />
      <rect className="glint" style={{ animationDelay: '-2.7s' }} x="1248" y="309" width="46.9" height="1.7" />
      <rect className="glint" style={{ animationDelay: '-3.4s' }} x="1115" y="303" width="44" height="1.6" />
      <rect className="glint" style={{ animationDelay: '-2.3s' }} x="411" y="344" width="59.4" height="2.4" />
      <rect className="glint" style={{ animationDelay: '-0.5s' }} x="10" y="329" width="85.8" height="2.1" />
      <rect className="glint" style={{ animationDelay: '-0.1s' }} x="90" y="354" width="80.5" height="2.6" />
      <rect className="glint" style={{ animationDelay: '-2.2s' }} x="1152" y="343" width="76.4" height="2.4" />
      <rect className="glint" style={{ animationDelay: '-0.4s' }} x="341" y="292" width="54.7" height="1.4" />
      <rect className="glint" style={{ animationDelay: '-1.8s' }} x="827" y="285" width="53.5" height="1.3" />
      <rect className="glint" style={{ animationDelay: '-1.9s' }} x="260" y="311" width="41.2" height="1.8" />
      <rect className="glint" style={{ animationDelay: '-3.6s' }} x="975" y="320" width="66.6" height="2" />
      <rect className="glint" style={{ animationDelay: '-0.4s' }} x="859" y="344" width="66" height="2.4" />
      <rect className="glint" style={{ animationDelay: '-3.7s' }} x="265" y="356" width="26.4" height="2.7" />
      <rect className="glint" style={{ animationDelay: '-0.8s' }} x="465" y="279" width="13.4" height="1.1" />
      <rect className="glint" style={{ animationDelay: '-1.1s' }} x="727" y="278" width="58.3" height="1.1" />
      <rect className="glint" style={{ animationDelay: '-2.0s' }} x="1023" y="308" width="78.4" height="1.7" />
      <rect className="glint" style={{ animationDelay: '-3.4s' }} x="1276" y="351" width="39.4" height="2.6" />
      <rect className="glint" style={{ animationDelay: '-0.8s' }} x="1086" y="309" width="88.9" height="1.7" />
      <rect className="glint" style={{ animationDelay: '-1.5s' }} x="846" y="332" width="22" height="2.2" />
      <rect className="glint" style={{ animationDelay: '-0.6s' }} x="418" y="344" width="107.8" height="2.4" />
      <rect className="glint" style={{ animationDelay: '-0.9s' }} x="442" y="345" width="110.8" height="2.5" />
      <rect className="glint" style={{ animationDelay: '-2.3s' }} x="279" y="346" width="109.4" height="2.5" />
      <rect className="glint" style={{ animationDelay: '-2.5s' }} x="711" y="306" width="89.3" height="1.7" />
      <rect className="glint" style={{ animationDelay: '-2.4s' }} x="398" y="300" width="44" height="1.6" />
      <rect className="glint" style={{ animationDelay: '-4.0s' }} x="198" y="304" width="90.5" height="1.6" />
      <rect className="glint" style={{ animationDelay: '-0.5s' }} x="180" y="294" width="34.2" height="1.4" />
      <rect className="glint" style={{ animationDelay: '-0.4s' }} x="863" y="310" width="55.5" height="1.8" />
      <rect className="glint" style={{ animationDelay: '-2.8s' }} x="410" y="346" width="134" height="2.5" />
      <rect className="glint" style={{ animationDelay: '-2.7s' }} x="36" y="328" width="96.7" height="2.1" />
      <rect className="glint" style={{ animationDelay: '-2.3s' }} x="732" y="289" width="28.2" height="1.3" />
      <rect className="glint" style={{ animationDelay: '-2.8s' }} x="1299" y="323" width="31.5" height="2" />
      <rect className="glint" style={{ animationDelay: '-4.0s' }} x="387" y="320" width="75.6" height="2" />
      <rect className="glint" style={{ animationDelay: '-0.4s' }} x="76" y="286" width="49.3" height="1.3" />
      <rect className="glint" style={{ animationDelay: '-2.1s' }} x="1164" y="347" width="110.2" height="2.5" />
      </g>
      <g style={{ transform: `translateX(${kaydirma.px2}px)` }} className="paralaks">
      <g fill="url(#cami)">
      <path d="M674,274 C680,267 696,265 710,266 S750,264 768,274 Z" />
      <rect x="690" y="244" width="46" height="24" />
      <polygon points="688,244 713,234 738,244" />
      <rect x="734" y="252" width="18" height="16" />
      <rect x="713" y="200" width="14" height="46" />
      <rect x="711" y="196" width="18" height="5" />
      <rect x="715" y="184" width="10" height="12" />
      </g>
      <g fill="url(#kubbe)">
      <path d="M714,184 A6,6 0 0 1 726,184 Z" />
      <rect x="719.3" y="168" width="1.4" height="12" />
      </g>
      <rect x="717" y="208" width="6" height="8" fill={renk.pencere} />
      <rect x="717" y="224" width="6" height="8" fill={renk.pencere} />
      <rect x="716.5" y="186" width="7" height="8" fill={renk.pencereParlak} />
      <rect x="696" y="250" width="4" height="7" fill={renk.pencere} />
      <rect x="708" y="250" width="4" height="7" fill={renk.pencere} />
      <rect x="720" y="250" width="4" height="7" fill={renk.pencere} />
      <circle cx="720" cy="190" r="34" fill="url(#fener)" opacity={renk.isikOpak} />
      </g>
      <g style={{ transform: `translateX(${kaydirma.px3}px)` }} className="paralaks">
      <g fill="url(#g3)">
      <rect x="-4" y="255" width="42" height="19" />
      <rect x="-4" y="255" width="42" height="1.6" fill={renk.catiIsik} />
      <rect x="38" y="262" width="39" height="12" />
      <rect x="38" y="262" width="39" height="1.6" fill={renk.catiIsik} />
      <rect x="77" y="247" width="34" height="27" />
      <rect x="77" y="247" width="34" height="1.6" fill={renk.catiIsik} />
      <rect x="113" y="262" width="31" height="12" />
      <rect x="113" y="262" width="31" height="1.6" fill={renk.catiIsik} />
      <rect x="148" y="252" width="41" height="22" />
      <rect x="148" y="252" width="41" height="1.6" fill={renk.catiIsik} />
      <rect x="189" y="251" width="28" height="23" />
      <rect x="189" y="251" width="28" height="1.6" fill={renk.catiIsik} />
      <rect x="220" y="247" width="34" height="27" />
      <rect x="220" y="247" width="34" height="1.6" fill={renk.catiIsik} />
      <rect x="258" y="248" width="44" height="26" />
      <rect x="258" y="248" width="44" height="1.6" fill={renk.catiIsik} />
      <rect x="304" y="262" width="39" height="12" />
      <rect x="304" y="262" width="39" height="1.6" fill={renk.catiIsik} />
      <rect x="347" y="249" width="41" height="25" />
      <rect x="347" y="249" width="41" height="1.6" fill={renk.catiIsik} />
      <rect x="393" y="258" width="39" height="16" />
      <rect x="393" y="258" width="39" height="1.6" fill={renk.catiIsik} />
      <rect x="437" y="250" width="49" height="24" />
      <rect x="437" y="250" width="49" height="1.6" fill={renk.catiIsik} />
      <rect x="491" y="258" width="33" height="16" />
      <rect x="491" y="258" width="33" height="1.6" fill={renk.catiIsik} />
      <rect x="980" y="254" width="49" height="20" />
      <rect x="980" y="254" width="49" height="1.6" fill={renk.catiIsik} />
      <rect x="1032" y="263" width="31" height="11" />
      <rect x="1032" y="263" width="31" height="1.6" fill={renk.catiIsik} />
      <rect x="1065" y="259" width="46" height="15" />
      <rect x="1065" y="259" width="46" height="1.6" fill={renk.catiIsik} />
      <rect x="1114" y="256" width="35" height="18" />
      <rect x="1114" y="256" width="35" height="1.6" fill={renk.catiIsik} />
      <rect x="1152" y="248" width="40" height="26" />
      <rect x="1152" y="248" width="40" height="1.6" fill={renk.catiIsik} />
      <rect x="1196" y="256" width="21" height="18" />
      <rect x="1196" y="256" width="21" height="1.6" fill={renk.catiIsik} />
      <rect x="1220" y="258" width="34" height="16" />
      <rect x="1220" y="258" width="34" height="1.6" fill={renk.catiIsik} />
      <rect x="1256" y="260" width="27" height="14" />
      <rect x="1256" y="260" width="27" height="1.6" fill={renk.catiIsik} />
      <rect x="1288" y="250" width="23" height="24" />
      <rect x="1288" y="250" width="23" height="1.6" fill={renk.catiIsik} />
      <rect x="1316" y="253" width="37" height="21" />
      <rect x="1316" y="253" width="37" height="1.6" fill={renk.catiIsik} />
      <rect x="1358" y="258" width="26" height="16" />
      <rect x="1358" y="258" width="26" height="1.6" fill={renk.catiIsik} />
      <rect x="1389" y="259" width="21" height="15" />
      <rect x="1389" y="259" width="21" height="1.6" fill={renk.catiIsik} />
      <rect x="1414" y="248" width="42" height="26" />
      <rect x="1414" y="248" width="42" height="1.6" fill={renk.catiIsik} />
      </g>
      <g fill="#fcd34d" opacity={renk.isikOpak}>
      <rect x="43" y="267" width="2.4" height="3" />
      <rect x="50" y="266" width="2.4" height="3" />
      <rect x="45" y="265" width="2.4" height="3" />
      <rect x="103" y="251" width="2.4" height="3" />
      <rect x="103" y="254" width="2.4" height="3" />
      <rect x="118" y="266" width="2.4" height="3" />
      <rect x="116" y="266" width="2.4" height="3" />
      <rect x="134" y="265" width="2.4" height="3" />
      <rect x="151" y="264" width="2.4" height="3" />
      <rect x="155" y="256" width="2.4" height="3" />
      <rect x="156" y="265" width="2.4" height="3" />
      <rect x="204" y="265" width="2.4" height="3" />
      <rect x="210" y="261" width="2.4" height="3" />
      <rect x="307" y="265" width="2.4" height="3" />
      <rect x="337" y="267" width="2.4" height="3" />
      <rect x="310" y="266" width="2.4" height="3" />
      <rect x="350" y="263" width="2.4" height="3" />
      <rect x="369" y="256" width="2.4" height="3" />
      <rect x="420" y="263" width="2.4" height="3" />
      <rect x="455" y="258" width="2.4" height="3" />
      <rect x="465" y="263" width="2.4" height="3" />
      <rect x="456" y="256" width="2.4" height="3" />
      <rect x="506" y="262" width="2.4" height="3" />
      <rect x="991" y="259" width="2.4" height="3" />
      <rect x="1143" y="265" width="2.4" height="3" />
      <rect x="1175" y="265" width="2.4" height="3" />
      <rect x="1175" y="253" width="2.4" height="3" />
      <rect x="1157" y="259" width="2.4" height="3" />
      <rect x="1203" y="259" width="2.4" height="3" />
      <rect x="1209" y="261" width="2.4" height="3" />
      <rect x="1369" y="262" width="2.4" height="3" />
      <rect x="1361" y="267" width="2.4" height="3" />
      <rect x="1376" y="265" width="2.4" height="3" />
      <rect x="1396" y="264" width="2.4" height="3" />
      <rect x="1442" y="258" width="2.4" height="3" />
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
