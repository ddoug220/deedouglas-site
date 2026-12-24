// Everything you'd want to tweak without touching layout lives here.
export const site = {
  name: 'Dee Douglas',
  location: 'Calgary, AB',
  // Stopgap until hello@deedouglas.com is set up; swap it back here.
  email: 'danielmdouglas@gmail.com',
  linkedin: 'https://www.linkedin.com/in/daniel-douglas-b8018448',
  github: 'https://github.com/ddoug220',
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
  linkText?: string; // shown after the line, for projects with no screenshot to tap
  shot?: string;
  caption?: string;
};

export const featured: Project[] = [
  {
    name: 'Permission Slip',
    status: 'live',
    line: "Forward the school's email and the form is waiting in the app. Everyone signs from their own phone, and it nags whoever hasn't. When the last person does, everyone gets the finished PDF. I built it for my family. Your contracts and waivers have the same problem.",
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
    name: 'Drive IQ',
    status: 'live',
    line: 'A watch-party game. Scan a code, guess how the drive ends, gloat. Everybody has to be in before the next snap, so it had to be fast to join.',
    url: 'https://drive-iq-lac.vercel.app/',
    linkText: 'Play it',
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
