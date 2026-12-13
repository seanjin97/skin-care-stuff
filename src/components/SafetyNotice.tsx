import { panel, sectionHeading } from '../ui/classes';

const toleranceRanges = [
  {
    label: '01 · Healthy tolerance — Continue',
    symptoms:
      'Skin feels normal and comfortable; no unusual dryness, tightness, burning or peeling. Your usual moisturizer feels comfortable.',
    action:
      'Maintain frequency. Consider progressing only after several comfortable weeks.',
  },
  {
    label: '02 · Mild irritation — Hold',
    symptoms:
      'Slight, temporary dryness or tightness; otherwise comfortable skin.',
    action:
      'Moisturize more. Do not escalate. Delay retinol until skin is back to baseline.',
  },
  {
    label: '03 · Poor tolerance — Recover',
    symptoms:
      'Persistent redness or other colour changes, burning, itching, tightness or peeling; or your usual moisturizer starts stinging.',
    action:
      'Pause retinol, BHA, azelaic acid and pads. Use gentle cleanser, bland moisturizer and sunscreen. Restart one active at a lower frequency only after full recovery. Seek advice if symptoms persist or recur.',
  },
  {
    label: '04 · Severe reaction — Stop and seek care',
    symptoms: 'Significant swelling, pain, blistering or raw, weeping skin.',
    action:
      'Stop suspected products and seek prompt medical care. Breathing difficulty or throat swelling requires emergency care.',
  },
];

const copy = 'text-sm leading-relaxed text-supporting';
const mutedCopy = 'text-sm leading-relaxed text-muted';
const toleranceHeading = 'Understanding your skin’s tolerance';
const prerequisite =
  'COSRX The Retinol 0.1 Cream is the selected starter formula. Patch-test new products separately; do not start the pads and retinol together. If skin is irritated, skip both and use bland recovery care. Avoid retinoids during pregnancy or when trying to conceive.';
const observationWindow =
  'Assess skin during application, the next morning and over the following 24–72 hours. Check again before the next application; irritation can also appear later.';
const interpretation =
  'These are practical response ranges, not a clinical score. Irritation is not evidence of efficacy. If unsure, choose recovery rather than increasing exposure.';

export function SafetyNotice() {
  return (
    <section className={panel}>
      <h2 className={`${sectionHeading} text-accent`}>Barrier first</h2>
      <p className={`mt-3 ${copy}`}>{prerequisite}</p>
      <h3 className="mt-5 font-semibold">{toleranceHeading}</h3>
      <p className={`mt-2 ${copy}`}>{observationWindow}</p>
      <dl className={`mt-2 divide-y divide-border ${copy}`}>
        {toleranceRanges.map((range) => (
          <div key={range.label} className="py-3">
            <dt className="font-semibold">{range.label}</dt>
            <dd className="mt-1 text-muted">{range.symptoms}</dd>
            <dd className="mt-1">
              <strong>Action:</strong> {range.action}
            </dd>
          </div>
        ))}
      </dl>
      <p className={`mt-2 ${mutedCopy}`}>{interpretation}</p>
    </section>
  );
}
