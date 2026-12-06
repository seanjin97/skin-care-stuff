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
    note: 'Continue your tolerated routine while confirming the retinol concentration.',
    nights: Array(7).fill('Azelaic') as Night[],
  },
  {
    title: 'Establish tolerance',
    period: 'Weeks 1–4',
    note: 'Start retinol once weekly only after confirming a suitable low strength. No BHA yet.',
    nights: [
      'Recovery',
      'Azelaic',
      'Recovery',
      'Azelaic',
      'Recovery',
      'Azelaic',
      'Retinol',
    ],
  },
  {
    title: 'Build tolerance',
    period: 'Weeks 5–8',
    note: 'Increase to twice weekly only if there is no irritation. If switching after Sunday retinol, keep Monday as recovery. Stay at the previous phase if needed.',
    nights: [
      'Retinol',
      'Recovery',
      'Azelaic',
      'Recovery',
      'Retinol',
      'Recovery',
      'Azelaic',
    ],
  },
  {
    title: 'Optional pore care',
    period: 'Weeks 9–12+',
    note: 'Introduce BHA once weekly only if congestion remains and the skin barrier is comfortable.',
    nights: [
      'Retinol',
      'Recovery',
      'Azelaic',
      'BHA',
      'Recovery',
      'Retinol',
      'Recovery',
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
      'Broad-spectrum SPF 50+. Reapply outdoors and after heavy sweating.',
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
    { name: 'Azelaic acid 10%', detail: 'Your existing tolerated treatment.' },
    moisturizer,
  ],
  Recovery: [cleanser, morning[1], moisturizer, mask],
  Retinol: [
    { name: 'Cleanser', detail: 'Allow skin to dry fully.' },
    { name: 'Moisturizer', detail: 'Apply a thin buffering layer.' },
    {
      name: 'Retinol',
      detail:
        'Pea-sized amount for the face, following product instructions. Avoid eyelids and corners of nose and mouth.',
    },
    { name: 'Moisturizer', detail: 'Apply a second protective layer.' },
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
    'Supports smoother texture and collagen over time. The advertised 2.5% may refer to pure retinol or a complex; actual pure retinol concentration is unconfirmed. Verify suitable strength before further use.',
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
