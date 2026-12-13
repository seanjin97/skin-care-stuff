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
    note: 'Retinol-free baseline. Continue only tolerated products while introducing the pads or preparing to start COSRX retinol.',
    nights: Array(7).fill('Azelaic') as Night[],
  },
  {
    title: 'Establish tolerance',
    period: 'Weeks 1–4',
    note: 'Use COSRX 0.1% retinol once weekly on comfortable skin after patch testing. Introduce the pads separately first; skip retinol if irritated. No BHA yet.',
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
const hydratingPad: Step = {
  name: 'Torriden DIVE-IN Multi Pad',
  detail:
    'Start 2–3 times weekly total, then up to once daily if tolerated. Place on dry areas for 3–5 minutes, remove before drying, and pat in essence. Use clean tweezers; avoid rubbing and the eye area. Skip if irritated or already used today.',
  optional: true,
};
export const morning: Step[] = [
  { name: 'Cleanser', detail: 'Gentle cleanse.' },
  hydratingPad,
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
  Recovery: [cleanser, hydratingPad, moisturizer, mask],
  Retinol: [
    { name: 'Cleanser', detail: 'Allow skin to dry fully.' },
    {
      name: 'Moisturizer',
      detail:
        'Apply a thin buffering layer of bland moisturizer and let it settle.',
    },
    {
      name: 'COSRX The Retinol 0.1 Cream',
      detail:
        'Use 0.1% retinol only on comfortable, intact skin. Start with a small amount as directed on the package; spread thinly, using no more than about a pea for the entire face. Avoid eyelids, lip corners and nose creases. Skip if irritated.',
    },
    {
      name: 'Moisturizer',
      detail:
        'Apply a second layer of moisturizer. No pads, azelaic acid or BHA tonight.',
    },
  ],
  BHA: [
    cleanser,
    {
      name: 'Cos De BAHA S2 · 2% BHA',
      detail: 'Thin layer on congested areas, especially the T-zone.',
    },
    moisturizer,
  ],
};
export const products = [
  ['Azelaic acid 10%', 'Helps with redness, acne and uneven pigmentation.'],
  [
    'COSRX The Retinol 0.1 Cream',
    'Manufacturer lists 0.1% retinol. Introduce gradually for texture and tone; use the buffered evening routine. Follow package storage instructions.',
  ],
  [
    'Cos De BAHA S2',
    '2% salicylic acid helps unclog pores. Optional later addition.',
  ],
  [
    'Torriden DIVE-IN Multi Pad',
    'Hydrating pad with hyaluronic acid, panthenol and allantoin. Published formula also lists gluconolactone (PHA) and botanical extracts; check your pack. Use gently on comfortable skin only, not on treatment nights.',
  ],
  ['Moisturizer', 'Reduces moisture loss and supports barrier function.'],
  ['Sunblock', 'Protects against UV damage and worsening pigmentation.'],
  [
    'Overnight mask',
    'Formulation not confirmed. Use only if compatible and hydrating.',
  ],
];
