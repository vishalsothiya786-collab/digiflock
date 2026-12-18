/* Mini "software windows" — one per service. Pure CSS/SVG, deliberately schematic, no fake data. */
const Win = ({ title, children }) => (
  <div className="win" aria-hidden="true">
    <div className="win__bar mono"><span>{title}</span><span>● live</span></div>
    <div className="win__body">{children}</div>
  </div>
);
const Sk = ({ w = '100%', cls = '' }) => <i className={`sk ${cls}`} style={{ width: w }} />;

function Custom() {
  return (
    <Win title="ops / dashboard">
      <div className="grid grid-cols-[3.2rem_1fr] gap-3">
        <div className="grid content-start gap-2">{[0, 1, 2, 3, 4].map((i) => <Sk key={i} cls={i === 1 ? 'sk--v' : 'sk--dark'} w={i === 1 ? '100%' : '70%'} />)}</div>
        <div className="grid gap-3">
          <div className="grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <div key={i} className="grid gap-1.5 p-2 shadow-[inset_0_0_0_1.5px_#0B0C0A]"><Sk w="50%" /><Sk cls="sk--dark" w="80%" /></div>)}</div>
          {[0, 1, 2, 3].map((i) => <div key={i} className="grid grid-cols-[1fr_4rem_2rem] gap-2"><Sk /><Sk w="100%" /><Sk cls={i === 2 ? 'sk--v' : 'sk--dark'} /></div>)}
        </div>
      </div>
    </Win>
  );
}
function Automation() {
  const N = ({ x, label, v }) => <g transform={`translate(${x},62)`}><rect width="92" height="44" fill={v ? '#FF4B14' : '#F3EEDF'} stroke="#0B0C0A" strokeWidth="1.5" /><text x="46" y="27" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="#0B0C0A">{label}</text></g>;
  return (
    <Win title="flow / reminder">
      <svg viewBox="0 0 400 170" className="w-full">
        <path className="flow-line" d="M92 84 H132 M224 84 H264 M356 84 H372" stroke="#0B0C0A" strokeWidth="1.5" fill="none" />
        <N x={0} label="NEW ORDER" /><N x={132} label="IF UNPAID" /><N x={264} label="REMIND" v />
        <path className="flow-line" d="M310 106 V148 H46 V106" stroke="#FF4B14" strokeWidth="1.5" fill="none" />
        <text x="178" y="142" fontFamily="JetBrains Mono" fontSize="9" fill="#0B0C0A">REPEAT EVERY 2 DAYS</text>
      </svg>
    </Win>
  );
}
function Crm() {
  return (
    <Win title="crm / pipeline">
      <div className="grid grid-cols-4 gap-2">
        {['New', 'Talk', 'Quote', 'Won'].map((c, ci) => (
          <div key={c} className="grid content-start gap-2"><span className="mono opacity-60" style={{ fontSize: '0.6rem' }}>{c}</span>
            {Array.from({ length: [3, 2, 2, 1][ci] }, (_, i) => <div key={i} className={`grid gap-1.5 p-2 ${ci === 3 ? 'bg-vermilion' : 'shadow-[inset_0_0_0_1.5px_#0B0C0A]'}`}><Sk cls="sk--dark" w="80%" /><Sk w="55%" /></div>)}
          </div>
        ))}
      </div>
    </Win>
  );
}
function Booking() {
  const on = [3, 9, 10, 15, 18, 22, 23];
  return (
    <Win title="booking / week">
      <div className="grid grid-cols-6 gap-1.5">
        {['M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <span key={i} className="mono text-center opacity-60" style={{ fontSize: '0.6rem' }}>{d}</span>)}
        {Array.from({ length: 24 }, (_, i) => <div key={i} className={on.includes(i) ? 'h-7 bg-vermilion' : 'h-7 bg-ink/10'} />)}
      </div>
    </Win>
  );
}
function Portals() {
  return (
    <Win title="portal / sign in">
      <div className="mx-auto grid max-w-[15rem] gap-3">
        <div className="flex gap-2"><span className="chip" style={{ padding: '0.3rem 0.6rem', background: '#FF4B14' }}>Client</span><span className="chip" style={{ padding: '0.3rem 0.6rem' }}>Staff</span></div>
        <Sk w="100%" /><Sk w="100%" /><div className="h-8 bg-ink" />
        <div className="mt-1 grid gap-1.5"><Sk w="70%" /><Sk w="45%" cls="sk--v" /></div>
      </div>
    </Win>
  );
}
function Integrations() {
  const pts = [[60, 30, 'PAYMENTS'], [340, 30, 'MESSAGING'], [60, 140, 'ACCOUNTS'], [340, 140, 'EMAIL']];
  return (
    <Win title="api / connections">
      <svg viewBox="0 0 400 170" className="w-full">
        {pts.map(([x, y, l]) => <line key={l} className="flow-line" x1="200" y1="85" x2={x} y2={y} stroke="#0B0C0A" strokeWidth="1.5" />)}
        <circle cx="200" cy="85" r="26" fill="#FF4B14" stroke="#0B0C0A" strokeWidth="1.5" />
        <text x="200" y="89" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="#0B0C0A">YOUR APP</text>
        {pts.map(([x, y, l]) => <g key={l}><rect x={x - 38} y={y - 12} width="76" height="24" fill="#F3EEDF" stroke="#0B0C0A" strokeWidth="1.5" /><text x={x} y={y + 4} textAnchor="middle" fontFamily="JetBrains Mono" fontSize="8" fill="#0B0C0A">{l}</text></g>)}
      </svg>
    </Win>
  );
}
function WebApps() {
  return (
    <Win title="app / responsive">
      <div className="flex items-end gap-3">
        <div className="grid flex-1 gap-2 p-2 shadow-[inset_0_0_0_1.5px_#0B0C0A]"><Sk cls="sk--dark" w="40%" /><div className="grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <div key={i} className={i === 1 ? 'h-14 bg-vermilion' : 'h-14 bg-ink/15'} />)}</div><Sk /><Sk w="75%" /></div>
        <div className="grid w-20 gap-2 p-2 shadow-[inset_0_0_0_1.5px_#0B0C0A]"><Sk cls="sk--dark" w="60%" /><div className="h-14 bg-ink/15" /><Sk /><Sk w="60%" cls="sk--v" /></div>
      </div>
    </Win>
  );
}
export const PREVIEWS = { 'custom-software': Custom, automation: Automation, 'crm-erp': Crm, booking: Booking, portals: Portals, integrations: Integrations, 'web-apps': WebApps };
