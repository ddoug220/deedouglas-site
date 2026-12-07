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
  url?: string;
  shot?: string;
};

export const featured: Project[] = [
  {
    name: 'Permission Slip',
    status: 'live',
    line: "Both parents sign the same school form from their own house, so nothing dies at the bottom of a backpack.",
    url: '', // TODO: link
    shot: '', // TODO: screenshot at public/work/permission-slip.png
  },
  {
    name: 'Unlocked',
    status: 'live',
    line: 'A math tool I built for my daughter, because the worksheet way of explaining it was not landing.',
    url: '', // TODO: link
    shot: '', // TODO: screenshot at public/work/unlocked.png
  },
  {
    name: 'Sideline',
    status: 'in progress',
    line: 'A football coaching game. You call the plays and live with the results. Still in the oven.',
    shot: '',
  },
];

export const earlier = [
  { name: 'LatePass', line: 'Attendance tracking for daycares and schools.', url: 'https://role-call-ae34c.web.app' },
  { name: 'Spot Bruh', line: 'Find somebody to lift with.' },
  { name: 'Chore Roulette', line: "The wheel picks tonight's chore. Nobody argues with the wheel." },
];

export const services = [
  {
    title: 'Tools built around how you already work',
    body: 'Say you retype every new client into your calendar, then again into your invoicing app. I can make that one form that does both.',
  },
  {
    title: 'AI that drafts, you decide',
    body: 'An assistant that writes the first pass of your replies and proposals in your voice. You still hit send. I set the rules so it never promises a client something you would not.',
  },
  {
    title: 'Fewer subscriptions',
    body: 'If you pay for five apps that each do a fifth of the job, I will either get them talking to each other or replace them with one thing you own outright.',
  },
  {
    title: 'Writing',
    body: 'I studied journalism before I learned to code. I will write your website or your how-to guides so they sound like you on a good day.',
  },
];
