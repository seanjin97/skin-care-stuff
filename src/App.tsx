import { useState } from 'react';
import { DailyRoutine, type Period } from './components/DailyRoutine';
import { Header } from './components/Header';
import { PhaseSelector } from './components/PhaseSelector';
import { ProductLibrary } from './components/ProductLibrary';
import { SafetyNotice } from './components/SafetyNotice';
import { WeeklySchedule } from './components/WeeklySchedule';
import { addDays, weekdayIndex, weekStart } from './lib/dates';
import { days, phases } from './routine';
import { mutedText } from './ui/classes';

const establishTolerance = 1;

function App() {
  const [phase, setPhase] = useState(establishTolerance);
  const [day, setDay] = useState(() => weekdayIndex(new Date()));
  const [week, setWeek] = useState(0);
  const [period, setPeriod] = useState<Period>(() =>
    new Date().getHours() < 17 ? 'am' : 'pm',
  );
  const start = weekStart(new Date(), week);
  const nights = phases[phase].nights;

  return (
    <main className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-8 sm:py-12">
      <Header />
      <PhaseSelector phase={phase} onSelect={setPhase} />
      <WeeklySchedule
        nights={nights}
        weekStart={start}
        selectedDay={day}
        onSelectDay={(i) => {
          setDay(i);
          setPeriod('pm');
        }}
        onPreviousWeek={() => setWeek((w) => w - 1)}
        onNextWeek={() => setWeek((w) => w + 1)}
        onToday={() => {
          setWeek(0);
          setDay(weekdayIndex(new Date()));
        }}
      />
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <DailyRoutine
          dayName={days[day]}
          date={addDays(start, day)}
          night={nights[day]}
          period={period}
          onPeriodChange={setPeriod}
        />
        <aside className="space-y-6">
          <SafetyNotice />
          <ProductLibrary />
        </aside>
      </div>
      <footer className={`text-center ${mutedText}`}>
        Routine reference · No progress tracking · Consistency over intensity.
      </footer>
    </main>
  );
}

export default App;
