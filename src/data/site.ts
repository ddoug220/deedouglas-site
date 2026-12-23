// Everything you'd want to tweak without touching layout lives here.
export const site = {
  name: 'Dee Douglas',
  location: 'Calgary, AB',
  // Stopgap until hello@deedouglas.com is set up; swap it back here.
  email: 'danielmdouglas@gmail.com',
  linkedin: 'https://www.linkedin.com/in/daniel-douglas-b8018448',
  resume: '/resume.pdf',
  // Paste a form endpoint (Formspree, Web3Forms, Basin...) to receive messages.
  // Left empty, the form opens the visitor's email app instead.
  formAction: '',
  bookingUrl: '', // e.g. a Cal.com or Calendly link for the free call
  firstJobPrice: '$750 CAD', // starting price for automating one task
};

export type Project = {
  name: string;
  status: 'live' | 'in progress';
  line: string;
  url?: string;
  shot?: string;
  caption?: string;
};

export const featured: Project[] = [
  {
    name: 'Permission Slip',
    status: 'live',
    line: "Both parents e-sign their kid's forms, from their own devices. No more permission slips gathering mold at the bottom of the backpack.",
    url: '', // TODO: link
    shot: '', // TODO: screenshot at public/work/permission-slip.png
  },
  {
    name: 'Unlocked',
    status: 'live',
    line: "A math tool I built for my kid because sometimes even I couldn't complete the worksheet she brought home.",
    url: 'https://unlocked.deedouglas.com',
    shot: '/work/unlocked.jpg',
    caption: 'Furnish your first apartment on $500 of game money, and solve a math problem before each piece arrives.',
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
    title: 'Custom tools',
    body: "If you type every new client into your calendar and again into your invoicing app, I'll make that one form.",
  },
  {
    title: 'AI helpers',
    body: 'An assistant that drafts your replies and proposals in your voice. You still hit send.',
  },
  {
    title: 'Writing',
    body: "Website copy and how-to guides that sound like you on a good day.",
  },
];
