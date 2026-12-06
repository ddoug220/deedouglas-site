// Everything you'd want to tweak without touching layout lives here.
export const site = {
  name: 'Dee Douglas',
  handle: '~/dee-douglas',
  location: 'Calgary, AB',
  email: 'hello@deedouglas.com', // TODO: confirm the address you want public
  linkedin: 'https://www.linkedin.com/in/daniel-douglas-b8018448',
  resume: '/resume.pdf',
  // Paste a form endpoint (Formspree, Web3Forms, Basin...) to receive messages.
  // Left empty, the form opens the visitor's email app instead.
  formAction: '',
  bookingUrl: '', // e.g. a Cal.com or Calendly link for the free call
};

export type Project = {
  name: string;
  status: 'live' | 'in progress';
  line: string;
  url?: string;
};

export const featured: Project[] = [
  {
    name: 'Permission Slip',
    status: 'live',
    line: 'Two parents, two homes, one form. Both parents sign school and activity forms online.',
    url: '', // TODO: link on deedouglas.com
  },
  {
    name: 'Unlocked',
    status: 'live',
    line: 'A learning tool I built to help my daughter understand math, one idea at a time.',
    url: '', // TODO: link on deedouglas.com
  },
  {
    name: 'Sideline',
    status: 'in progress',
    line: 'A football coaching game where you call the plays and live with the results.',
  },
];

export const earlier = [
  { name: 'LatePass', line: 'attendance for daycares', url: 'https://role-call-ae34c.web.app' },
  { name: 'Spot Bruh', line: 'workout partners' },
  { name: 'Chore Roulette', line: 'spin for chores' },
];

export const services = [
  { kind: 'build', title: 'Custom tools', body: 'Booking, intake, client portals, quoting, e-signatures. Built for how you actually work.' },
  { kind: 'build', title: 'AI scaffolding', body: 'Assistants that draft, sort, summarize and prep, with guardrails so nothing embarrassing goes out.' },
  { kind: 'build', title: 'Automation & cleanup', body: 'Connect the apps you pay for, or swap three subscriptions for one tool you own.' },
  { kind: 'write', title: 'Copy & content', body: 'Website and sales copy, newsletters and guides, in your voice.' },
];

export const steps = ['free 30-min call', 'fixed-price plan', 'build + 30 days support'];
