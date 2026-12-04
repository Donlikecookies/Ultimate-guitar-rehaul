export const plans = [
  {
    id: 1,
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Everything you need to start playing.',
    features: ['Browse chords and tabs', 'Basic search', 'Community ratings'],
    isFeatured: false,
  },
  {
    id: 2,
    name: 'Pro',
    price: '$9.99',
    period: 'per month',
    description: 'Practice tools for serious players.',
    features: ['Official tabs', 'Autoscroll and transposing', 'Speed control', 'Backing tracks'],
    isFeatured: true,
  },
  {
    id: 3,
    name: 'Pro Yearly',
    price: '$59.99',
    period: 'per year',
    description: 'The same tools with an annual discount.',
    features: ['Everything in Pro', 'Two months free'],
    isFeatured: false,
  },
]