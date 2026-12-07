import { phases } from '../routine';
import {
  mutedText,
  panel,
  sectionHeading,
  selectableControl,
} from '../ui/classes';

type Props = { phase: number; onSelect: (phase: number) => void };

export function PhaseSelector({ phase, onSelect }: Props) {
  return (
    <section className={panel} aria-labelledby="phase">
      <h2 id="phase" className={sectionHeading}>
        Treatment progression
      </h2>
      <p className={`mt-1 ${mutedText}`}>
        Advance manually, based on tolerance rather than the calendar.
      </p>
      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {phases.map((p, i) => (
          <button
            key={p.title}
            aria-pressed={phase === i}
            onClick={() => onSelect(i)}
            className={`${selectableControl} text-left`}
          >
            <span className="block text-xs opacity-90">{p.period}</span>
            {p.title}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-supporting">{phases[phase].note}</p>
    </section>
  );
}
