import { panel, sectionHeading } from '../ui/classes';

export function SafetyNotice() {
  return (
    <section className={panel}>
      <h2 className={`${sectionHeading} text-accent`}>Barrier first</h2>
      <p className="mt-3 text-sm leading-relaxed text-supporting">
        Do not use YEOUTH until its finished-product retinol strength is
        confirmed to be suitable. Prefer verified 0.1–0.2% retinol. If strength
        is unknown or skin is irritated, replace retinol with recovery. Check
        how skin feels over the next few days, not just on application night.
        Pause retinol, BHA and azelaic acid if burning, persistent redness,
        tightness or peeling occurs. Restart one active at a lower frequency
        only when skin is comfortable again. Avoid retinoids during pregnancy
        or when trying to conceive.
      </p>
    </section>
  );
}
