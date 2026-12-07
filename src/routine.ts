export type Night = 'Azelaic' | 'Recovery' | 'Retinol' | 'BHA';
export type Step = { name: string; detail: string; optional?: boolean };
export const days = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];
export const phases: {
  title: string;
  period: string;
  note: string;
  nights: Night[];
}[] = [
  {
    title: 'Current routine',
    period: 'Baseline',
    note: 'Continue only tolerated products. Until a suitable low-strength retinol is verified, use this phase or recovery nights.',
    nights: Array(7).fill('Azelaic') as Night[],
  },
  {
    title: 'Establish tolerance',
    period: 'Weeks 1–4',
    note: 'Illustrative schedule: use verified low-strength retinol once weekly on comfortable skin only. Until verified, replace retinol with recovery. No BHA yet.',
    nights: [
      'Recovery',
      'Azelaic',
      'Recovery',
      'Azelaic',
      'Recovery',
      'Recovery',
      'Retinol',
    ],
  },
  {
    title: 'Build tolerance',
    period: 'Weeks 5–8',
    note: 'Increase to twice weekly only after several comfortable weeks at the previous frequency. Keep at least one full recovery day between retinol applications; skip a night if needed. No need to advance if the current frequency works.',
    nights: [
      'Recovery',
      'Retinol',
      'Recovery',
      'Azelaic',
      'Retinol',
      'Recovery',
      'Azelaic',
    ],
  },
  {
    title: 'Optional pore care',
    period: 'Weeks 9–12+',
    note: 'Optional, not a required next step. Add BHA only for persistent congestion after several comfortable weeks at a stable retinol frequency. Keep retinol unchanged; replace BHA with recovery if irritated.',
    nights: [
      'Recovery',
      'Retinol',
      'Recovery',
      'Azelaic',
      'Retinol',
      'Recovery',
      'BHA',
    ],
  },
];
export const morning: Step[] = [
  { name: 'Cleanser', detail: 'Gentle cleanse.' },
  { name: 'Hyaluronic acid', detail: 'Apply to slightly damp skin.' },
  { name: 'Moisturizer', detail: 'Light on the T-zone, more on dry cheeks.' },
  {
    name: 'Sunblock',
    detail:
      'Broad-spectrum SPF 50+. Apply generously; reapply about every two hours outdoors and after swimming or heavy sweating.',
  },
];
const cleanser = { name: 'Cleanser', detail: 'Cleanse gently and pat dry.' };
const moisturizer = {
  name: 'Moisturizer',
  detail: 'Support your skin barrier.',
};
const mask = {
  name: 'Overnight mask',
  detail:
    'Optional every 2–3 days, preferably on recovery nights; only if hydrating and free of irritating actives.',
  optional: true,
};
export const nights: Record<Night, Step[]> = {
  Azelaic: [
    cleanser,
    {
      name: 'Azelaic acid 10%',
      detail:
        'Use only if already tolerated and skin is comfortable; otherwise choose recovery.',
    },
    moisturizer,
  ],
  Recovery: [cleanser, morning[1], moisturizer, mask],
  Retinol: [
    { name: 'Cleanser', detail: 'Allow skin to dry fully.' },
    {
      name: 'Moisturizer',
      detail:
        'Apply a thin buffering layer of bland moisturizer and let it settle.',
    },
    {
      name: 'Retinol',
      detail:
        'Only use verified low-strength retinol on comfortable skin; otherwise skip to recovery. Spread a thin layer (about a pea for the entire face, or the verified formula’s advised amount). Avoid eyelids, lip corners and nose creases.',
    },
    {
      name: 'Moisturizer',
      detail:
        'Apply a second layer of moisturizer. No other treatment actives tonight.',
    },
  ],
  BHA: [
    cleanser,
    {
      name: 'Cos De BAHA S2 · 2% BHA',
      detail: 'Thin layer on congested areas, especially the T-zone.',
    },
    morning[1],
    moisturizer,
  ],
};
export const products = [
  ['Azelaic acid 10%', 'Helps with redness, acne and uneven pigmentation.'],
  [
    'YEOUTH Retinol Serum (2.5% marketed version)',
    'Supports smoother texture and collagen over time. The marketed 2.5% is not verified as pure retinol in the finished formula. Do not use until the manufacturer confirms a suitable low strength; prefer a verified 0.1–0.2% starter formula.',
  ],
  [
    'Cos De BAHA S2',
    '2% salicylic acid helps unclog pores. Optional later addition.',
  ],
  ['Hyaluronic acid', 'Humectant that supports hydration.'],
  ['Moisturizer', 'Reduces moisture loss and supports barrier function.'],
  ['Sunblock', 'Protects against UV damage and worsening pigmentation.'],
  [
    'Overnight mask',
    'Formulation not confirmed. Use only if compatible and hydrating.',
  ],
];
