// Single source of truth for everything Alta Zenith sells.
// Edit prices and names here — the site and the payment server both read this file.

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: string;
  priceInPence: number;
}

export interface Plan {
  id: string;
  name: string;
  tagline: string;
  monthlyPence: number;
  annualPence: number; // price per month when billed yearly
  features: string[];
  highlighted?: boolean;
}

// One-off bookings (PT, classes, inductions)
export const SERVICES: Service[] = [
  {
    id: 'pt-session',
    name: '1:1 Personal Training',
    description: 'A focused session with a coach, built around your goals.',
    duration: '60 min',
    price: '£45',
    priceInPence: 4500,
  },
  {
    id: 'class-dropin',
    name: 'Class Drop-in',
    description: 'Join any group class. No membership needed.',
    duration: '45 min',
    price: '£10',
    priceInPence: 1000,
  },
  {
    id: 'induction',
    name: 'Gym Induction',
    description: 'Learn the kit, set your baseline, get your first plan.',
    duration: '30 min',
    price: '£15',
    priceInPence: 1500,
  },
];

// Placeholder memberships — swap these for real tiers before launch
export const PLANS: Plan[] = [
  {
    id: 'base',
    name: 'Base',
    tagline: 'Everything you need to train on your own.',
    monthlyPence: 2500,
    annualPence: 2000,
    features: ['Full gym access', 'Off-peak hours (9am–4pm)', 'Free induction', 'Progress tracking app'],
  },
  {
    id: 'summit',
    name: 'Summit',
    tagline: 'Unlimited access plus every class.',
    monthlyPence: 4500,
    annualPence: 3600,
    highlighted: true,
    features: [
      'Everything in Base',
      '24/7 gym access',
      'Unlimited group classes',
      'Monthly body-comp check',
      '10% off personal training',
    ],
  },
  {
    id: 'zenith',
    name: 'Zenith',
    tagline: 'Coached training, start to finish.',
    monthlyPence: 12000,
    annualPence: 9600,
    features: [
      'Everything in Summit',
      '4 × 1:1 PT sessions / month',
      'Personalised programme',
      'Nutrition guidance',
      'Priority class booking',
    ],
  },
];

export const formatPence = (p: number) =>
  `£${(p / 100).toFixed(p % 100 === 0 ? 0 : 2)}`;
