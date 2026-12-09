/**
 * All site content in one place. Edit text, links and images here;
 * the components in src/components only handle layout.
 */
import caseRbac from '../assets/images/case-rbac.png';
import caseMajorIncidents from '../assets/images/case-major-incidents.png';
import superdivide from '../assets/images/superdivide.png';
import showcaseNextleap from '../assets/images/showcase-nextleap.png';
import showcaseGlance from '../assets/images/showcase-glance.png';
import ve1 from '../assets/images/visual-experiment-1.png';
import ve2 from '../assets/images/visual-experiment-2.png';
import ve3 from '../assets/images/visual-experiment-3.png';
import ve4 from '../assets/images/visual-experiment-4.png';
import ve5 from '../assets/images/visual-experiment-5.png';
import ve6 from '../assets/images/visual-experiment-6.png';
import neil from '../assets/images/testimonial-neil-shroff.png';
import harshvardhan from '../assets/images/testimonial-harshvardhan-singh.png';
import harsh from '../assets/images/testimonial-harsh-doshi.png';
import amit from '../assets/images/testimonial-amit-sharma.png';
import aboutPhoto from '../assets/images/about-priya.jpg';
import centum1 from '../assets/images/studio-centum-1.png';
import centum2 from '../assets/images/studio-centum-2.png';
import centum3 from '../assets/images/studio-centum-3.png';
import centum4 from '../assets/images/studio-centum-4.png';
import based1 from '../assets/images/studio-basedcon-1.png';
import based2 from '../assets/images/studio-basedcon-2.png';
import based3 from '../assets/images/studio-basedcon-3.png';
import based4 from '../assets/images/studio-basedcon-4.png';
import based5 from '../assets/images/studio-basedcon-5.png';
import based6 from '../assets/images/studio-basedcon-6.png';
import vemifem1 from '../assets/images/studio-vemifem-1.png';
import vemifem2 from '../assets/images/studio-vemifem-2.png';
import vemifem3 from '../assets/images/studio-vemifem-3.png';
import vemifem4 from '../assets/images/studio-vemifem-4.png';

export const site = {
  title: 'Priya | Product Designer',
  description: 'Digital Product Designer based in Bangalore, India.',
  email: 'spriyak.work@gmail.com',
  workWithMeUrl: 'https://1xkd1ym3b78.typeform.com/to/iPaaNL9m',
  employer: { name: 'Atomicwork', url: 'https://www.atomicwork.com' },
};

/** Nav: "notes" is intentionally left out (pages still exist, just unlinked). */
export const nav = [
  { label: 'home', href: '/' },
  { label: 'work', href: '/work/' },
  { label: 'about', href: '/#about' },
];

/** "Selected company work" — image left, text right, whole right side clickable. */
export const caseStudies = [
  {
    title: 'Enabling hybrid access control on Atomicwork',
    description:
      'Designing how IT teams provide access on Atomicwork, with custom roles, scoped permissions, and role + attribute based assignment.',
    href: 'https://www.figma.com/deck/ZBFVAvYHJxYHqe8lJ6pKy9/RBAC?node-id=1-42&viewport=-5984%2C79%2C0.46&t=hJnDbfUzZA7U34Dr-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1',
    image: caseRbac,
    imageAlt: 'Role editor in Atomicwork showing global permissions for an IT asset manager role',
  },
  {
    title: 'Managing major incidents on Atomicwork',
    description:
      'Designing how IT teams declare, review, and manage high-severity (aka major) incidents on Atomicwork.',
    href: 'https://www.figma.com/deck/P3AUAUHBJEPkarqvN7KCEH/Major-incident-Management?node-id=1-42&viewport=-107%2C-56%2C0.58&t=cGnF0gzGagMoDlVD-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1',
    image: caseMajorIncidents,
    imageAlt: 'A major incident in Atomicwork with its six associated incidents',
  },
];

/** Two-up showcase cards (home + /work). */
export const showcases = [
  {
    title: 'Nextleap Showcase',
    from: 'August 2021',
    to: 'April 2023',
    href: 'https://www.figma.com/deck/jnwm5j3mWIMu80nIZWOTsp/Nextleap-Showcase?node-id=1-42&viewport=-111%2C-84%2C0.62&t=J1Ke7Qr4aO7VD5dE-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1',
    image: showcaseNextleap,
  },
  {
    title: 'Glance Showcase',
    from: 'September 2023',
    to: 'May 2025',
    href: 'https://www.figma.com/deck/m33sKdXNp5HKYBqdTYu0bn/Glance-Showcase?node-id=0-44&viewport=-111%2C-84%2C0.62&t=UTFuygrKwhjmffzn-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1',
    image: showcaseGlance,
  },
];

/** Hidden "off the clock" section — kept for later, not rendered (show: false). */
export const offTheClock = {
  show: false,
  label: 'off the clock',
  title: "the things I’m building when no one's watching.",
  project: {
    title: 'SuperDivide - A blazingly fast way to create, manage & settle shared expenses without any hassle.',
    description: 'Currently in development, releasing soon.',
    meta: ['November 2024', 'Personal Project'],
    cta: 'Check it out',
    href: 'https://www.superdivide.com/',
    image: superdivide,
  },
};

/** Home "visual experiments" slideshow (1280×720 frame, flips every 1s, no transition). */
export const visualExperiments = [ve1, ve2, ve3, ve4, ve5, ve6];

export const testimonials = [
  {
    name: 'Neil Shroff',
    role: 'Solana Foundation, Superteam',
    photo: neil,
    quote: [
      'Working with Priya on the BasedCon website was a smooth and productive experience. She quickly understood our vision — making event info easily accessible while staying true to our existing branding. She delivered clean, intuitive designs with fast turnarounds and added thoughtful touches, like a dedicated page for past speakers that aligned with our event’s theme of anonymity. Priya was receptive to feedback, shared her design decisions clearly, and made collaboration easy. The final site came together really well, and we were happy with the result.',
    ],
  },
  {
    name: 'Harshvardhan Singh',
    role: 'Group Product Manager at Flipkart, formerly at NextLeap',
    photo: harshvardhan,
    quote: [
      'Priya is a thoughtful, driven product designer who played a key role in shaping the Cohort Builder at NextLeap. She is able to turn complex workflows into clean, intuitive designs, making the UI/UX both functional and polished.',
      'Beyond her design skills, she’s collaborative and brings positive energy to the team. Whether building from scratch or improving existing systems, Priya has the ability to handle challenging problem statements and deliver impactful outcomes. I’m certain that she’ll be a great asset to any team that she’s a part of.',
    ],
  },
  {
    name: 'Harsh Doshi',
    role: 'Co-founder at Field, LxD Labs, formerly at Nextleap',
    photo: harsh,
    quote: [
      'I am thrilled to recommend Priya, an incredibly talented designer I had the pleasure of working with at NextLeap. She made significant contributions to our projects, especially the Cohort Builder, where her keen eye for aesthetics and attention to detail ensured our internal tool was both functional and visually appealing.',
      'Priya’s ability to understand user needs, voice her ideas with strong reasoning, and collaborate openly earned her the respect of our team. Beyond her work, she brought an infectious energy that made our team dynamic more enjoyable, blending professionalism with a sense of fun effortlessly.',
    ],
  },
  {
    name: 'Amit Sharma',
    role: 'Technical Architect at super.money, formerly at Nextleap',
    photo: amit,
    quote: [
      'I worked with Priya on the Cohort Builder project at NextLeap, and she made the design-to-development process smooth. Her handoffs were clear, organised, and easy to follow, saving me time.',
      'She understood technical limits; if something wasn’t feasible within the timeline, she quickly suggested smart alternatives. Priya’s attention to detail and positive, collaborative attitude made it easy to work together and bring the project to life smoothly.',
    ],
  },
];

/** About: paragraphs allow <strong> for the bold phrases. */
export const about = {
  photo: aboutPhoto,
  photoAlt: 'Priya smiling while seated by a stone archway',
  paragraphs: [
    'I’m a <strong>self-taught designer</strong> with a background in engineering.',
    'My expertise lies in creating user-centric experiences for <strong>web and mobile</strong> platforms, ranging from data-heavy dashboards to sleek landing pages.',
    'When I’m not designing, you can find me at the gym, cuddling with my cat, diving into a good book, or experimenting in the kitchen.',
  ],
};

export const philosophy = [
  { title: 'look good, work well.', text: 'I create designs that are both aesthetically pleasing and functional.' },
  { title: 'keep it simple.', text: 'By honing in on what’s necessary, I create designs that are easy to understand.' },
  { title: 'all about balance.', text: 'I strive to create products people love while also meeting business objectives.' },
  { title: 'team up.', text: 'I believe great products come from close collaboration across teams (like engineering & product).' },
];

/**
 * Footer links. `hoverLabel` replaces the label on hover (the handle);
 * Email has no href — clicking copies `site.email` and shows "copied to clipboard!".
 */
export const footer = {
  tagline: 'powered by french press & bench press',
  lastUpdated: "last updated in December '26",
  links: [
    { label: 'Email', icon: 'email', copy: true, hoverLabel: 'spriyak.work' },
    { label: 'X (Twitter)', icon: 'x', href: 'https://x.com/priyaality', hoverLabel: 'priyaality' },
    { label: 'LinkedIn', icon: 'linkedin', href: 'https://linkedin.com/in/priyaality', hoverLabel: 'priyaality' },
    { label: 'Résumé', icon: 'drive', href: 'https://drive.google.com/file/d/1GgDG91WLfhXnnIgget0MFITCCfBir-WT/view?usp=sharing' },
    { label: 'Github', icon: 'github', href: 'https://github.com/priyaality', hoverLabel: 'priyaality' },
  ],
} as const;

/** /work page */
export const workPage = {
  title: 'Featured work',
  intro:
    'Projects at my full-time jobs, freelance gigs, inspired weekends, or just concepts that randomly give me the itch.',
  showcasesLabel: 'office hours',
  studioTitle: 'Smaller studio projects.',
  studioProjects: [
    {
      caption: 'Centum Advertising, a seasoned advertising & marketing agency with a new look.',
      images: [centum1, centum2, centum3, centum4],
    },
    {
      caption: 'BasedCon, a roundtable of the most contrarian ideas, cancellable takes & talks.',
      images: [based1, based2, based3, based4, based5, based6],
    },
    {
      caption: 'Landing + product page for Vemifem, a German menstrual relief product.',
      images: [vemifem1, vemifem2, vemifem3, vemifem4],
    },
  ],
};
