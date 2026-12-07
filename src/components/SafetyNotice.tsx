import { panel, sectionHeading } from '../ui/classes';

export function SafetyNotice() {
  return (
    <section className={panel}>
      <h2 className={`${sectionHeading} text-accent`}>Barrier first</h2>
      <p className="mt-3 text-sm leading-relaxed text-supporting">
        If tretinoin has caused irritation, retinol can be gentler, but the
        YEOUTH concentration is unconfirmed. Prefer verified low-strength
        retinol. Do not combine BHA and retinol initially. Pause irritating
        actives if persistent redness, burning, tightness or peeling occurs.
      </p>
    </section>
  );
}
