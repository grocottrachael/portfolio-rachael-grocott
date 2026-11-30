/*
 * The give-way order, drawn: a chart in its fixed box, with each part numbered by when it steps aside.
 * The chart holds its 60%; title, legend and source are never removed.
 */
function Step({ n }: { n: number | string }) {
  return (
    <span className="inline-grid place-items-center min-w-[22px] h-[22px] px-1 rounded-full bg-[var(--ink)] text-[var(--paper)] text-[11px] font-bold leading-none tabular-nums">
      {n}
    </span>
  );
}

function Keep() {
  return <span className="text-[11px] font-bold uppercase tracking-wide text-[var(--ink)]/55">never removed</span>;
}

function Row({ children, steps, keep, className = '' }: { children: React.ReactNode; steps?: (number | string)[]; keep?: boolean; className?: string }) {
  return (
    <div className={`flex items-center justify-between gap-3 ${className}`}>
      <div className="min-w-0">{children}</div>
      <div className="flex items-center gap-1 shrink-0">
        {steps?.map((s) => <Step key={s} n={s} />)}
        {keep && <Keep />}
      </div>
    </div>
  );
}

const bars = [38, 42, 50, 48, 58, 66, 64, 60, 66, 74, 84, 100];

export default function GiveWay() {
  return (
    <div className="bg-[#F5F0E6] border-2 border-[var(--ink)] rounded-xl p-4 md:p-6 flex flex-col gap-2.5 text-[var(--ink)] sm:aspect-[4/3] max-w-[560px] mx-auto">
      <Row steps={[9]} keep>
        <p className="font-bold text-[15px] md:text-[17px] leading-tight">December revenue was the best month on record</p>
      </Row>
      <Row steps={[6, 7, 11]}>
        <p className="text-[13px] md:text-[14px]">Monthly revenue, 2025</p>
      </Row>
      <Row steps={[10]}>
        <p className="font-display text-[22px] leading-none">$412k</p>
      </Row>

      {/* The chart: it keeps 60% of the box */}
      <div className="relative flex-1 min-h-[220px] sm:min-h-0 rounded-lg border-2 border-dashed border-[var(--ink)]/35 bg-[var(--c-accent)]/25 px-3 pt-16 pb-7">
        <span className="absolute -top-3 left-3 rounded-full bg-[var(--c-accent)] border-2 border-[var(--ink)] px-2 py-0.5 text-[11px] font-bold">The chart keeps 60%</span>
        <div className="absolute top-2 right-2 flex items-center gap-1 text-[11px]"><span className="text-[var(--ink)]/70">data labels</span><Step n={1} /></div>
        <div className="absolute top-8 right-2 flex items-center gap-1 text-[11px]"><span className="text-[var(--ink)]/70">note text</span><Step n={2} /><span className="text-[var(--ink)]/70 ml-1">marks</span><Step n={3} /></div>
        <div className="absolute left-3 right-3 top-16 bottom-7 flex items-end gap-[4%]">
          {bars.map((h, i) => (
            <div key={i} className="flex-1 rounded-t-full border border-[var(--ink)]/40" style={{ height: `${h * 0.8}%`, background: i === 11 ? '#B8473A' : '#C9786C' }} />
          ))}
        </div>
        <div className="absolute bottom-1 left-3 right-3 flex justify-between items-center text-[11px] text-[var(--ink)]/70">
          <span className="tracking-[0.35em]">JFMAMJJASOND</span>
          <span className="flex items-center gap-1">axis titles <Step n={5} /></span>
        </div>
      </div>

      <Row steps={[4]}>
        <p className="text-[12px] text-[var(--ink)]/75">Revenue is recognised at point of sale.</p>
      </Row>
      <Row keep>
        <p className="text-[12px] flex items-center gap-3"><span><i className="inline-block w-2.5 h-2.5 rounded-sm bg-[#B8473A] mr-1 align-middle" />Revenue</span><span><i className="inline-block w-2.5 h-2.5 rounded-sm bg-[#C9786C] mr-1 align-middle" />Forecast</span></p>
      </Row>
      <Row steps={[8]} keep>
        <p className="text-[12px] text-[var(--ink)]/75">Source: Finance team, internal ledger</p>
      </Row>
    </div>
  );
}
