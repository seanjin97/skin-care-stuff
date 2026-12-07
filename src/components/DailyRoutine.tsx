import { morning, nights, type Night, type Step } from '../routine';
import {
  mutedText,
  panel,
  sectionHeading,
  selectableControl,
} from '../ui/classes';

export type Period = 'am' | 'pm';

type Props = {
  dayName: string;
  date: Date;
  night: Night;
  period: Period;
  onPeriodChange: (period: Period) => void;
};

export function DailyRoutine({
  dayName,
  date,
  night,
  period,
  onPeriodChange,
}: Props) {
  return (
    <section className={panel}>
      <h2 className={sectionHeading}>{dayName}'s routine</h2>
      <p className={`mt-1 ${mutedText}`}>
        {date.toLocaleDateString(undefined, { day: 'numeric', month: 'long' })}
      </p>
      <div className="my-4 flex gap-2">
        {(['am', 'pm'] as const).map((p) => (
          <button
            key={p}
            aria-pressed={period === p}
            onClick={() => onPeriodChange(p)}
            className={`${selectableControl} flex-1`}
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
      <StepList steps={period === 'am' ? morning : nights[night]} />
    </section>
  );
}

function StepList({ steps }: { steps: Step[] }) {
  return (
    <ol className="mt-3 divide-y divide-border">
      {steps.map((s, i) => (
        <li key={i} className="flex items-start gap-3 py-4">
          <span className="mt-0.5 w-6 shrink-0 text-sm font-semibold text-accent">
            {i + 1}.
          </span>
          <span>
            <span className="block font-semibold">
              {s.name}
              {s.optional ? ' (optional)' : ''}
            </span>
            <span className={`mt-1 block leading-relaxed ${mutedText}`}>
              {s.detail}
            </span>
          </span>
        </li>
      ))}
    </ol>
  );
}
