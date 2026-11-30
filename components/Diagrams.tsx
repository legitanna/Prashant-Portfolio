type Props = { className?: string };

const ink = '#1a1713';
const accent = '#7e5e24';
const rule = '#cdbc9c';
const faint = '#e5d9c2';
const muted = '#8a8378';

const label = {
  fill: muted,
  fontSize: '10',
  letterSpacing: '1.6',
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
};

const small = {
  fill: '#9a917f',
  fontSize: '9',
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
};

export function PipelineDiagram({ className }: Props) {
  return (
    <svg
      viewBox="0 0 720 150"
      role="img"
      aria-label="Flow management and inventory feed a single reporting layer"
      className={className}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* FMS */}
      <text x="4" y="12" {...label}>
        FMS
      </text>
      <rect x="4" y="24" width="196" height="92" stroke={ink} strokeWidth="1.2" />
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={20 + i * 44}
          y="58"
          width="32"
          height="20"
          stroke={i === 2 ? accent : rule}
          strokeWidth={i === 2 ? 1.6 : 1}
        />
      ))}
      {[0, 1, 2].map((i) => (
        <line key={i} x1={52 + i * 44} y1="68" x2={64 + i * 44} y2="68" stroke={rule} strokeWidth="1" />
      ))}
      <line x1="103" y1="52" x2="103" y2="42" stroke={accent} strokeWidth="1" />
      <text x="108" y="44" {...small}>
        9d in dyeing
      </text>
      <text x="20" y="98" {...small} className="diagram-note">
        stage · owner · ageing
      </text>

      <line x1="208" y1="70" x2="240" y2="70" stroke={rule} strokeWidth="1" />
      <path d="M235 65l6 5-6 5" stroke={rule} strokeWidth="1" />

      {/* IMS */}
      <text x="248" y="12" {...label}>
        IMS
      </text>
      <rect x="248" y="24" width="196" height="92" stroke={ink} strokeWidth="1.2" />
      <line x1="262" y1="94" x2="430" y2="94" stroke={faint} strokeWidth="1" />
      {[34, 48, 26, 56, 40, 62].map((h, i) => (
        <rect
          key={i}
          x={266 + i * 26}
          y={94 - h}
          width="16"
          height={h}
          stroke={i === 5 ? accent : rule}
          strokeWidth={i === 5 ? 1.6 : 1}
        />
      ))}
      <line x1="262" y1="44" x2="430" y2="44" stroke={accent} strokeWidth="1" strokeDasharray="4 4" opacity="0.55" />
      <text x="262" y="104" {...small} className="diagram-note">
        inward · outward · reorder
      </text>

      <line x1="452" y1="70" x2="484" y2="70" stroke={rule} strokeWidth="1" />
      <path d="M479 65l6 5-6 5" stroke={rule} strokeWidth="1" />

      {/* Reporting */}
      <text x="492" y="12" {...label}>
        REPORTING
      </text>
      <rect x="492" y="24" width="224" height="92" stroke={ink} strokeWidth="1.2" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x="510" y={48 + i * 14} width="74" height="9" stroke={faint} strokeWidth="1" />
      ))}
      <rect x="600" y="44" width="98" height="52" stroke={accent} strokeWidth="1.6" />
      <path d="M610 84l16-18 12 10 14-20 14 22" stroke={accent} strokeWidth="1.3" />
      <text x="510" y="106" {...small} className="diagram-note">
        one source · one number
      </text>
    </svg>
  );
}

export function ValueChainDiagram({ className }: Props) {
  const nodes = [
    { x: 6, w: 122, term: 'Enquiry' },
    { x: 156, w: 122, term: 'Order' },
    { x: 306, w: 122, term: 'Material' },
    { x: 456, w: 122, term: 'Work' },
    { x: 606, w: 108, term: 'Report' },
  ];

  const subs = ['terms, credit', 'FMS', 'IMS', 'flows, checks', 'MIS, BI'];

  return (
    <svg
      viewBox="0 0 720 120"
      role="img"
      aria-label="The chain from enquiry to report, and which system covers each step"
      className={className}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {nodes.map((n, i) => (
        <g key={n.term}>
          <rect
            x={n.x}
            y="40"
            width={n.w}
            height="44"
            stroke={i === 0 || i === 4 ? accent : ink}
            strokeWidth={i === 0 || i === 4 ? 1.5 : 1.1}
          />
          <text
            x={n.x + 12}
            y="59"
            fill={ink}
            fontSize="11"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            {n.term}
          </text>
          <text x={n.x + 12} y="74" {...small} fontSize="8.5" className="diagram-note">
            {subs[i]}
          </text>
          {i < nodes.length - 1 && (
            <g>
              <line
                x1={n.x + n.w}
                y1="62"
                x2={nodes[i + 1].x - 10}
                y2="62"
                stroke={rule}
                strokeWidth="1"
              />
              <path
                d={`M${nodes[i + 1].x - 15} 58l5 4-5 4`}
                stroke={rule}
                strokeWidth="1"
              />
            </g>
          )}
        </g>
      ))}
    </svg>
  );
}

export function FlowPlate({ className }: Props) {
  const stages = ['Book', 'Design', 'Job work', 'QC', 'Dispatch'];
  return (
    <svg viewBox="0 0 720 130" role="img" aria-label="An order moving through five stages with an ageing flag"
      className={className} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {stages.map((s, i) => (
        <g key={s}>
          <rect x={i * 132} y="46" width="104" height="40" stroke={i === 2 ? accent : ink} strokeWidth={i === 2 ? 1.6 : 1.1} />
          <text x={i * 132 + 12} y="71" fill={i === 2 ? accent : '#3a3730'} fontSize="10" fontFamily="ui-monospace, monospace">
            {s}
          </text>
          {i < stages.length - 1 && (
            <>
              <line x1={i * 132 + 104} y1="66" x2={i * 132 + 126} y2="66" stroke={rule} strokeWidth="1" />
              <path d={`M${i * 132 + 121} 62l5 4-5 4`} stroke={rule} strokeWidth="1" />
            </>
          )}
        </g>
      ))}
      <line x1="290" y1="42" x2="290" y2="30" stroke={accent} strokeWidth="1" />
      <text x="298" y="32" {...small} className="diagram-note">9 days in stage</text>
      <line x1="0" y1="104" x2="600" y2="104" stroke={faint} strokeWidth="1" />
      <text x="0" y="120" {...small} className="diagram-note">owner · due date · ageing · exception</text>
    </svg>
  );
}

export function StockPlate({ className }: Props) {
  const bars = [28, 44, 20, 52, 36, 58, 46, 62];
  return (
    <svg viewBox="0 0 720 130" role="img" aria-label="Stock bars with a reorder line"
      className={className} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <line x1="0" y1="106" x2="600" y2="106" stroke={ink} strokeWidth="1" />
      {bars.map((h, i) => (
        <rect key={i} x={12 + i * 56} y={106 - h} width="30" height={h} stroke={i === 5 ? accent : rule} strokeWidth={i === 5 ? 1.6 : 1.1} />
      ))}
      <line x1="0" y1="44" x2="600" y2="44" stroke={accent} strokeWidth="1" strokeDasharray="5 5" opacity="0.6" />
      <text x="0" y="38" {...small} className="diagram-note">reorder point</text>
      <text x="0" y="122" {...small} className="diagram-note">inward + · outward − · balance calculated</text>
    </svg>
  );
}

export function ReportPlate({ className }: Props) {
  return (
    <svg viewBox="0 0 720 130" role="img" aria-label="A table transformed into a report"
      className={className} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect x="0" y="28" width="262" height="62" stroke={ink} strokeWidth="1.1" />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1="0" y1={46 + i * 13} x2="262" y2={46 + i * 13} stroke={faint} strokeWidth="1" />
      ))}
      {[0, 1, 2].map((i) => (
        <line key={`v${i}`} x1={70 + i * 62} y1="28" x2={70 + i * 62} y2="90" stroke={faint} strokeWidth="1" />
      ))}
      <line x1="274" y1="59" x2="322" y2="59" stroke={rule} strokeWidth="1" />
      <path d="M316 54l6 5-6 5" stroke={rule} strokeWidth="1" />
      <rect x="336" y="20" width="264" height="78" stroke={accent} strokeWidth="1.6" />
      <path d="M356 80l34-32 26 18 30-34 28 30" stroke={accent} strokeWidth="1.4" />
      <line x1="356" y1="88" x2="580" y2="88" stroke={faint} strokeWidth="1" />
      <text x="336" y="116" {...small} className="diagram-note">one model · one definition · one number</text>
    </svg>
  );
}

export function SqlPlate({ className }: Props) {
  const tables = [0, 66, 132];
  return (
    <svg viewBox="0 0 720 130" role="img" aria-label="Tables joined in SQL feeding a report"
      className={className} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {tables.map((x, ti) => (
        <g key={x}>
          <rect x={x} y={30 + ti * 8} width="56" height="34" stroke={rule} strokeWidth="1.1" />
          <line x1={x} y1={42 + ti * 8} x2={x + 56} y2={42 + ti * 8} stroke={faint} strokeWidth="1" />
        </g>
      ))}
      <line x1="196" y1="60" x2="236" y2="60" stroke={rule} strokeWidth="1" />
      <path d="M231 55l6 5-6 5" stroke={rule} strokeWidth="1" />
      <rect x="248" y="34" width="112" height="52" stroke={ink} strokeWidth="1.2" />
      <text x="262" y="58" fill="#3a3730" fontSize="10" fontFamily="ui-monospace, monospace">view</text>
      <text x="262" y="74" {...small} className="diagram-note">join · filter</text>
      <line x1="368" y1="60" x2="408" y2="60" stroke={rule} strokeWidth="1" />
      <path d="M403 55l6 5-6 5" stroke={rule} strokeWidth="1" />
      <rect x="420" y="20" width="180" height="80" stroke={accent} strokeWidth="1.6" />
      <path d="M438 84l28-28 22 16 26-30 24 26" stroke={accent} strokeWidth="1.4" />
      <text x="0" y="122" {...small} className="diagram-note">the report imports the view, not the tables</text>
    </svg>
  );
}

export type PlateKey = 'pipeline' | 'flow' | 'stock' | 'report' | 'sql';

const plates: Record<PlateKey, { Component: (p: Props) => JSX.Element; caption: string }> = {
  pipeline: { Component: PipelineDiagram, caption: 'Flow and stock feed one reporting layer, so the number matches everywhere.' },
  flow: { Component: FlowPlate, caption: 'One row per order, a stage, an owner, and days in that stage. The exception list is the report.' },
  stock: { Component: StockPlate, caption: 'Movements carry the sign. The balance is calculated, never typed.' },
  report: { Component: ReportPlate, caption: 'Numbers come from one model. The page reads the model, not a copy of it.' },
  sql: { Component: SqlPlate, caption: 'Join and shape once in a view, then let the report import the view.' },
};

export function Plate({ kind, className }: { kind: PlateKey; className?: string }) {
  const { Component } = plates[kind];
  return <Component className={className} />;
}

export function plateCaption(kind: PlateKey) {
  return plates[kind].caption;
}

export function Figure({ children, caption }: { children: React.ReactNode; caption: string }) {
  return (
    <figure>
      {children}
      <figcaption className="mt-5 max-w-[70ch] font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-[#8a8378]">
        {caption}
      </figcaption>
    </figure>
  );
}
