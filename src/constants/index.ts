export const JOB_CATEGORIES = [
  'Web Development',
  'Mobile Development',
  'UI/UX Design',
  'Graphic Design',
  'Content Writing',
  'Digital Marketing',
  'Data Science',
  'Video Editing',
  'Virtual Assistant',
  'Other',
];

export const JOB_SKILLS = [
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Python',
  'Java',
  'PHP',
  'Ruby',
  'Go',
  'Swift',
  'Kotlin',
  'SQL',
  'MongoDB',
  'PostgreSQL',
  'AWS',
  'Docker',
  'Figma',
  'Adobe XD',
  'Photoshop',
  'Illustrator',
  'WordPress',
  'Shopify',
  'SEO',
  'Google Ads',
  'Facebook Ads',
];

export const JOB_DURATIONS = [
  { value: 'less_than_1_week', label: 'Less than 1 week' },
  { value: '1_week_to_1_month', label: '1 week to 1 month' },
  { value: '1_to_3_months', label: '1 to 3 months' },
  { value: '3_to_6_months', label: '3 to 6 months' },
  { value: 'more_than_6_months', label: 'More than 6 months' },
];

export const CONTRACT_STATUS = {
  PENDING: 'pending',
  ACTIVE: 'active',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  DISPUTED: 'disputed',
};

export const PROPOSAL_STATUS = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
};

export const PAYMENT_STATUS = {
  PENDING: 'pending',
  IN_ESCROW: 'in_escrow',
  RELEASED: 'released',
  REFUNDED: 'refunded',
};
