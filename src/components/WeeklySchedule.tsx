import { addDays } from '../lib/dates';
import { days, type Night } from '../routine';
import { control, mutedText, panel, sectionHeading } from '../ui/classes';

const tones: Record<Night, string> = {
  Azelaic: 'bg-azelaic',
  Recovery: 'bg-recovery',
  Retinol: 'bg-retinol',
  BHA: 'bg-bha',
};

type Props = {
  nights: Night[];
  weekStart: Date;
  selectedDay: number;
  onSelectDay: (day: number) => void;
  onPreviousWeek: () => void;
  onNextWeek: () => void;
  onToday: () => void;
};

export function WeeklySchedule({
  nights,
  weekStart,
  selectedDay,
  onSelectDay,
  onPreviousWeek,
  onNextWeek,
  onToday,
}: Props) {
  return (
    <section className={panel} aria-labelledby="schedule">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="schedule" className={sectionHeading}>
          Weekly schedule
        </h2>
        <div className="flex gap-2">
          <button
            className={control}
            aria-label="Previous week"
            onClick={onPreviousWeek}
          >
            ←
          </button>
          <button className={control} onClick={onToday}>
            Today
          </button>
          <button
            className={control}
            aria-label="Next week"
            onClick={onNextWeek}
          >
            →
          </button>
        </div>
      </div>
      <p className={`my-3 ${mutedText}`}>
        Week of{' '}
        {weekStart.toLocaleDateString(undefined, {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })}{' '}
        · Morning routine stays unchanged.
      </p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-7">
        {days.map((name, i) => (
          <DayTile
            key={name}
            label={`${name.slice(0, 3)} · ${addDays(weekStart, i).getDate()}`}
            night={nights[i]}
            selected={selectedDay === i}
            onSelect={() => onSelectDay(i)}
          />
        ))}
      </div>
    </section>
  );
}

type DayTileProps = {
  label: string;
  night: Night;
  selected: boolean;
  onSelect: () => void;
};

function DayTile({ label, night, selected, onSelect }: DayTileProps) {
  return (
    <button
      aria-pressed={selected}
      onClick={onSelect}
      className={`rounded-xl border p-3 text-left sm:text-center text-white ${tones[night]} ${selected ? 'border-white ring-2 ring-accent' : 'border-transparent'}`}
    >
      <span className="block text-xs">{label}</span>
      <span className="mt-2 block text-sm font-bold">{night}</span>
    </button>
  );
}
