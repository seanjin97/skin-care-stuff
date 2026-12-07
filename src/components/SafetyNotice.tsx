import { panel, sectionHeading } from '../ui/classes';

export function SafetyNotice() {
  return (
    <section className={panel}>
      <h2 className={`${sectionHeading} text-accent`}>Barrier first</h2>
      <p className="mt-3 text-sm leading-relaxed text-supporting">
        Do not use YEOUTH until its finished-product retinol strength is
        confirmed to be suitable. Prefer verified 0.1–0.2% retinol. If strength
        is unknown or skin is irritated, replace retinol with recovery. Avoid
        retinoids during pregnancy or when trying to conceive.
      </p>
      <h3 className="mt-5 font-semibold">Understanding your skin’s tolerance</h3>
      <p className="mt-2 text-sm leading-relaxed text-supporting">
        Assess skin during application, the next morning and over the following
        24–72 hours. Check again before the next application; irritation can
        also appear later.
      </p>
      <dl className="mt-2 divide-y divide-border text-sm leading-relaxed text-supporting">
        <div className="py-3">
          <dt className="font-semibold">01 · Healthy tolerance — Continue</dt>
          <dd className="mt-1 text-muted">
            Skin feels normal and comfortable; no unusual dryness, tightness,
            burning or peeling. Your usual moisturizer feels comfortable.
          </dd>
          <dd className="mt-1">
            <strong>Action:</strong>{' '}
            Maintain frequency. Consider progressing only after several
            comfortable weeks.
          </dd>
        </div>
        <div className="py-3">
          <dt className="font-semibold">02 · Mild irritation — Hold</dt>
          <dd className="mt-1 text-muted">
            Slight, temporary dryness or tightness; otherwise comfortable skin.
          </dd>
          <dd className="mt-1">
            <strong>Action:</strong>{' '}
            Moisturize more. Do not escalate. Delay retinol until skin is back
            to baseline.
          </dd>
        </div>
        <div className="py-3">
          <dt className="font-semibold">03 · Poor tolerance — Recover</dt>
          <dd className="mt-1 text-muted">
            Persistent redness or other colour changes, burning, itching,
            tightness or peeling; or your usual moisturizer starts stinging.
          </dd>
          <dd className="mt-1">
            <strong>Action:</strong>{' '}
            Pause retinol, BHA and azelaic acid. Use gentle cleanser, bland
            moisturizer and sunscreen. Restart one active at a lower frequency
            only after full recovery. Seek advice if symptoms persist or recur.
          </dd>
        </div>
        <div className="py-3">
          <dt className="font-semibold">04 · Severe reaction — Stop and seek care</dt>
          <dd className="mt-1 text-muted">
            Significant swelling, pain, blistering or raw, weeping skin.
          </dd>
          <dd className="mt-1">
            <strong>Action:</strong>{' '}
            Stop suspected products and seek prompt medical care. Breathing
            difficulty or throat swelling requires emergency care.
          </dd>
        </div>
      </dl>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        These are practical response ranges, not a clinical score. Irritation is
        not evidence of efficacy. If unsure, choose recovery rather than
        increasing exposure.
      </p>
    </section>
  );
}
