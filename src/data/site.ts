// Everything you'd want to tweak without touching layout lives here.
export const site = {
  name: 'Dee Douglas',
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
  art: 'slip' | 'unlocked' | 'sideline';
  url?: string;
};

export const featured: Project[] = [
  {
    name: 'Permission Slip',
    art: 'slip',
    status: 'live',
    line: 'Two parents, two homes, one form. Both parents sign school and activity forms online.',
    url: '', // TODO: link on deedouglas.com
  },
  {
    name: 'Unlocked',
    art: 'unlocked',
    status: 'live',
    line: 'A learning tool I built to help my daughter understand math, one idea at a time.',
    url: '', // TODO: link on deedouglas.com
  },
  {
    name: 'Sideline',
    art: 'sideline',
    status: 'in progress',
    line: 'A football coaching game where you call the plays and live with the results.',
  },
];

export const earlier = [
  { name: 'LatePass', line: 'Attendance tracking for daycares and schools.', url: 'https://role-call-ae34c.web.app' },
  { name: 'Spot Bruh', line: 'A social app for finding a workout partner.' },
  { name: 'Chore Roulette', line: "Spin the wheel, get tonight's chores." },
];

export const services = [
  { title: 'Custom tools', body: 'Booking, intake forms, client portals, quoting, e-signatures. Built for how you actually work, not how a SaaS company guessed you work.' },
  { title: 'AI scaffolding', body: 'Assistants that draft emails, sort inquiries, summarize calls and prep proposals, with guardrails so nothing embarrassing goes out.' },
  { title: 'Automation & cleanup', body: 'Connect the apps you already pay for, or replace three subscriptions with one tool you own.' },
  { title: 'Copy & content', body: 'Website and sales copy, newsletters and how-to guides for your customers, written in your voice.' },
];

export const steps = [
  { title: 'Free 30-minute call', body: 'We find where your time and money leak.' },
  { title: 'Fixed-price plan', body: 'A clear scope and one price. No surprise hourly bills.' },
  { title: 'Build and hand-off', body: 'You get the tool, a short guide and 30 days of support.' },
];

// Real numbers only. Edit freely.
export const stats = [
  { value: '12+', label: 'years shipping production software' },
  { value: '6', label: 'of my own products built' },
  { value: '58%', label: 'faster page loads on a rebuild I led' },
  { value: '60%', label: 'fewer bugs reaching customers on my team' },
];
