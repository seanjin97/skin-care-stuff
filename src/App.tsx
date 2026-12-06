import { useState } from 'react';
import { days, phases, morning, nights, products, type Night } from './routine';
const tones: Record<Night, string> = {
  Azelaic: 'bg-[#60451e] text-white',
  Recovery: 'bg-[#294737] text-white',
  Retinol: 'bg-[#4b356c] text-white',
  BHA: 'bg-[#174d65] text-white',
};
const panel = 'rounded-2xl border border-[#43534a] bg-[#202a24] p-4 sm:p-6';
const control =
  'rounded-xl border border-[#617368] px-3 py-3 text-sm font-semibold text-white';
const establishTolerance = 1;
function monday(d: Date) {
  const result = new Date(d);
  result.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return result;
}
function App() {
  const [phase, setPhase] = useState(establishTolerance);
  const [day, setDay] = useState(() => (new Date().getDay() + 6) % 7);
  const [week, setWeek] = useState(0);
  const [period, setPeriod] = useState<'am' | 'pm'>(() =>
    new Date().getHours() < 17 ? 'am' : 'pm',
  );
  const start = monday(new Date());
  start.setDate(start.getDate() + week * 7);
  const selected = new Date(start);
  selected.setDate(start.getDate() + day);
  const active = phases[phase];
  const night = active.nights[day];
  const steps = period === 'am' ? morning : nights[night];
  return (
    <main className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-8 sm:py-12">
      <header className="space-y-3">
        <p className="text-xs font-bold tracking-[.25em] text-[#a2efbd]">
          PERSONAL SKINCARE / 01
        </p>
        <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
          Glass skin<span className="text-[#a2efbd]">.</span>
        </h1>
        <p className="text-[#c4d4ca]">
          Combination skin · Retinoid-sensitive · Hydrate, refine, protect.
        </p>
      </header>
      <section className={panel} aria-labelledby="phase">
        <h2 id="phase" className="text-xl font-semibold">
          Treatment progression
        </h2>
        <p className="mt-1 text-sm text-[#c4d4ca]">
          Advance manually, based on tolerance rather than the calendar.
        </p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {phases.map((p, i) => (
            <button
              key={p.title}
              aria-pressed={phase === i}
              onClick={() => setPhase(i)}
              className={`${control} text-left ${phase === i ? 'bg-[#a2efbd] !text-[#102218]' : 'bg-[#29372e]'}`}
            >
              <span className="block text-xs opacity-90">{p.period}</span>
              {p.title}
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm text-[#e1eee5]">{active.note}</p>
      </section>
      <section className={panel} aria-labelledby="schedule">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="schedule" className="text-xl font-semibold">
            Weekly schedule
          </h2>
          <div className="flex gap-2">
            <button
              className={control}
              aria-label="Previous week"
              onClick={() => setWeek((w) => w - 1)}
            >
              ←
            </button>
            <button
              className={control}
              onClick={() => {
                setWeek(0);
                setDay((new Date().getDay() + 6) % 7);
              }}
            >
              Today
            </button>
            <button
              className={control}
              aria-label="Next week"
              onClick={() => setWeek((w) => w + 1)}
            >
              →
            </button>
          </div>
        </div>
        <p className="my-3 text-sm text-[#c4d4ca]">
          Week of{' '}
          {start.toLocaleDateString(undefined, {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}{' '}
          · Morning routine stays unchanged.
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-7">
          {days.map((name, i) => {
            const d = new Date(start);
            d.setDate(start.getDate() + i);
            return (
              <button
                key={name}
                aria-pressed={day === i}
                onClick={() => {
                  setDay(i);
                  setPeriod('pm');
                }}
                className={`rounded-xl border p-3 text-left sm:text-center ${tones[active.nights[i]]} ${day === i ? 'border-white ring-2 ring-[#a2efbd]' : 'border-transparent'}`}
              >
                <span className="block text-xs">
                  {name.slice(0, 3)} · {d.getDate()}
                </span>
                <span className="mt-2 block text-sm font-bold">
                  {active.nights[i]}
                </span>
              </button>
            );
          })}
        </div>
      </section>
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <section className={panel}>
          <h2 className="text-xl font-semibold">{days[day]}'s routine</h2>
          <p className="mt-1 text-sm text-[#c4d4ca]">
            {selected.toLocaleDateString(undefined, {
              day: 'numeric',
              month: 'long',
            })}
          </p>
          <div className="my-4 flex gap-2">
            {(['am', 'pm'] as const).map((p) => (
              <button
                key={p}
                aria-pressed={period === p}
                onClick={() => setPeriod(p)}
                className={`${control} flex-1 ${period === p ? 'bg-[#a2efbd] !text-[#102218]' : 'bg-[#29372e]'}`}
              >
                {p === 'am' ? '☀ Morning' : '☾ Evening'}
              </button>
            ))}
          </div>
          <div className="flex justify-between gap-2">
            <h3 className="font-semibold">
              {period === 'am' ? 'Daily protection' : `${night} night`}
            </h3>
          </div>
          <ol className="mt-3 divide-y divide-[#43534a]">
            {steps.map((s, i) => (
              <li key={i} className="flex items-start gap-3 py-4">
                <span className="mt-0.5 w-6 shrink-0 text-sm font-semibold text-[#a2efbd]">
                  {i + 1}.
                </span>
                <span>
                  <span className="block font-semibold">
                    {s.name}
                    {s.optional ? ' (optional)' : ''}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-[#c4d4ca]">
                    {s.detail}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </section>
        <aside className="space-y-6">
          <section className={panel}>
            <h2 className="text-xl font-semibold text-[#a2efbd]">
              Barrier first
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#e1eee5]">
              If tretinoin has caused irritation, retinol can be gentler, but
              the YEOUTH concentration is unconfirmed. Prefer verified
              low-strength retinol. Do not combine BHA and retinol initially.
              Pause irritating actives if persistent redness, burning, tightness
              or peeling occurs.
            </p>
          </section>
          <section className={panel}>
            <h2 className="text-xl font-semibold">Product library</h2>
            <div className="mt-2 divide-y divide-[#43534a]">
              {products.map(([name, desc]) => (
                <details key={name} className="py-3">
                  <summary className="cursor-pointer font-medium">
                    {name}
                  </summary>
                  <p className="mt-2 text-sm text-[#c4d4ca]">{desc}</p>
                </details>
              ))}
            </div>
          </section>
        </aside>
      </div>
      <footer className="text-center text-sm text-[#c4d4ca]">
        Routine reference · No progress tracking · Consistency over intensity.
      </footer>
    </main>
  );
}
export default App;
