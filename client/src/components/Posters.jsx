/* Eight bespoke poster motifs — one per industry. Geometric, typographic-poster feel; colours from the brand palette only. */
const B = '#E8E1CF'; const V = '#FF4B14';

const Events = () => (
  <svg viewBox="0 0 400 560" preserveAspectRatio="xMidYMid slice">
    <g fill="none" stroke={B} strokeWidth="2.2">
      {[140, 100, 60].map((r, i) => <path key={r} d={`M${200 - r} 560V${250 - i * 10}a${r} ${r} 0 0 1 ${r * 2} 0V560`} />)}
    </g>
    <circle cx="200" cy="120" r="30" fill={V} />
    {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={40 + i * 40} cy="40" r="4" fill={B} />)}
    {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={20 + i * 45} cy="520" r="5" fill={i % 3 === 0 ? V : B} />)}
  </svg>
);
const Health = () => (
  <svg viewBox="0 0 400 560" preserveAspectRatio="xMidYMid slice">
    {Array.from({ length: 7 }, (_, r) => Array.from({ length: 5 }, (_, c) => {
      const x = 40 + c * 80; const y = 50 + r * 76; const hot = r === 3 && c === 2;
      return <g key={`${r}${c}`} fill={hot ? V : B} opacity={hot ? 1 : 0.55}><rect x={x - 5} y={y - 22} width="10" height="44" /><rect x={x - 22} y={y - 5} width="44" height="10" /></g>;
    }))}
    <circle cx="200" cy="278" r="62" fill="none" stroke={V} strokeWidth="2.5" />
  </svg>
);
const Estate = () => (
  <svg viewBox="0 0 400 560" preserveAspectRatio="xMidYMid slice">
    <g stroke={B} strokeWidth="1" opacity="0.35">{Array.from({ length: 12 }, (_, i) => <line key={i} x1={i * 36} y1="0" x2={i * 36} y2="560" />)}{Array.from({ length: 16 }, (_, i) => <line key={i} x1="0" y1={i * 36} x2="400" y2={i * 36} />)}</g>
    {[[20, 300], [90, 180], [160, 360], [220, 120], [290, 260], [350, 330]].map(([x, h], i) => <rect key={i} x={x} y={560 - h} width="58" height={h} fill={i === 3 ? V : 'none'} stroke={B} strokeWidth="2.2" />)}
    <path d="M0 560 L400 440" stroke={V} strokeWidth="3" />
  </svg>
);
const Retail = () => (
  <svg viewBox="0 0 400 560" preserveAspectRatio="xMidYMid slice">
    {Array.from({ length: 8 }, (_, r) => Array.from({ length: 5 }, (_, c) => {
      const n = (r * 5 + c * 7) % 11; const f = n < 5 ? B : n === 7 ? V : 'none';
      return <rect key={`${r}${c}`} x={22 + c * 74} y={26 + r * 66} width="62" height="54" fill={f} stroke={B} strokeWidth="1.8" opacity={f === 'none' ? 0.5 : 1} />;
    }))}
  </svg>
);
const Edu = () => (
  <svg viewBox="0 0 400 560" preserveAspectRatio="xMidYMid slice">
    <circle cx="300" cy="120" r="64" fill={V} />
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={30 + i * 52} y={500 - (i + 1) * 52} width="44" height={(i + 1) * 52 + 60} fill={i === 6 ? 'none' : B} stroke={B} strokeWidth="2" opacity={i === 6 ? 1 : 0.8} />)}
    {Array.from({ length: 6 }, (_, i) => <line key={i} x1="30" y1={60 + i * 18} x2="200" y2={60 + i * 18} stroke={B} strokeWidth="1.5" opacity="0.6" />)}
  </svg>
);
const Pro = () => (
  <svg viewBox="0 0 400 560" preserveAspectRatio="xMidYMid slice">
    {[0, 1, 2, 3].map((i) => (
      <g key={i} transform={`translate(${40 + i * 34},${70 + i * 52})`}>
        <rect width="240" height="300" fill={i === 3 ? V : '#0B0C0A'} stroke={B} strokeWidth="2" />
        {[0, 1, 2, 3].map((l) => <line key={l} x1="24" y1={40 + l * 22} x2={190 - l * 20} y2={40 + l * 22} stroke={i === 3 ? '#0B0C0A' : B} strokeWidth="2" />)}
      </g>
    ))}
  </svg>
);
const Service = () => (
  <svg viewBox="0 0 400 560" preserveAspectRatio="xMidYMid slice">
    <circle cx="200" cy="280" r="150" fill="none" stroke={B} strokeWidth="2.2" />
    {Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * Math.PI * 2; const l = i % 5 === 0 ? 24 : 10; return <line key={i} x1={200 + Math.cos(a) * 150} y1={280 + Math.sin(a) * 150} x2={200 + Math.cos(a) * (150 - l)} y2={280 + Math.sin(a) * (150 - l)} stroke={B} strokeWidth="2" />; })}
    <line x1="200" y1="280" x2="290" y2="205" stroke={V} strokeWidth="6" strokeLinecap="square" /><circle cx="200" cy="280" r="10" fill={V} />
    <line x1="200" y1="280" x2="200" y2="190" stroke={B} strokeWidth="4" />
  </svg>
);
const Startup = () => (
  <svg viewBox="0 0 400 560" preserveAspectRatio="xMidYMid slice">
    {Array.from({ length: 14 }, (_, i) => <line key={i} x1={-20 + i * 32} y1="580" x2="260" y2="110" stroke={B} strokeWidth="1.6" opacity="0.55" />)}
    <path d="M200 40 L330 230 L70 230 Z" fill={V} />
    <rect x="30" y="430" width="340" height="3" fill={B} />
  </svg>
);
export const POSTERS = { 'events-weddings': Events, 'healthcare-wellness': Health, 'real-estate-construction': Estate, 'retail-inventory-distribution': Retail, 'education-training': Edu, 'professional-services': Pro, 'service-businesses': Service, 'startups-custom-platforms': Startup };
