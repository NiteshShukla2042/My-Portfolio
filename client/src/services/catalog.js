import profilePhoto from '../assets/images/home/nitesh-shukla.jpg';
import homeImg2 from '../assets/images/home/image_2.png';
import homeImg3 from '../assets/images/home/image_3.png';
import projImg1 from '../assets/images/projects/image_1.png';
import projImg2 from '../assets/images/projects/image_2.png';

export const PROFILE = {
  name: 'Nitesh Shukla',
  role: 'Full Stack Developer',
  email: 'niteshshukla2042@gmail.com',
  phoneDisplay: '+91 7991216140',
  phoneHref: 'tel:+917991216140',
  location: 'Sultanpur, Uttar Pradesh, India',
  githubUrl: 'https://github.com/NiteshShukla2042',
  githubLabel: 'github.com/NiteshShukla2042',
  linkedinUrl: 'https://www.linkedin.com/in/niteshshukla9999/',
  linkedinLabel: 'linkedin.com/in/niteshshukla9999',
  techRoadmapUrl: 'https://learn-tech-roadmap.vercel.app/',
  techRoadmapRepo: 'https://github.com/NiteshShukla2042/tech-roadmap',
};

export const ASSETS = {
  homeHero: profilePhoto,
  aboutPortrait: profilePhoto,
};

export const SERVICES_CATALOG = [
  {
    id: 'web-development',
    code: 'Service 01',
    name: 'Web Development',
    icon: 'code',
    priceDisplay: '₹15,000',
    amount: 15000,
    summary: 'Modern, responsive and user-friendly websites for businesses and individuals.',
    homeSummary: 'Modern, responsive, and user-friendly websites for businesses and individuals.',
    homeDeliverables: [
      'Responsive website & frontend development',
      'Backend integration & basic deployment',
    ],
    deliverables: [
      'Responsive website development',
      'Frontend development',
      'Backend integration',
      'Basic deployment assistance',
    ],
  },
  {
    id: 'it-services',
    code: 'Service 02',
    name: 'Freelance IT Services',
    icon: 'build',
    priceDisplay: '₹3,500',
    amount: 3500,
    summary: 'Technical assistance and development support for individuals and small businesses.',
    homeSummary: 'Technical assistance and development support for individuals and small businesses.',
    homeDeliverables: [
      'Website maintenance & bug fixing',
      'Technical consultation & basic IT support',
    ],
    deliverables: [
      'Website maintenance',
      'Bug fixing',
      'Technical consultation',
      'Basic IT support',
    ],
  },
];

export const SERVICES_BY_ID = SERVICES_CATALOG.reduce((acc, svc) => {
  acc[svc.id] = svc;
  return acc;
}, {});

export const HOME_PROJECTS = [
  {
    id: 'tech-roadmap',
    title: 'Tech Roadmap',
    description:
      'Live career-learning platform that helps students discover technology roadmaps, with a responsive interface deployed on Vercel.',
    image: homeImg2,
    imageAlt: 'Dark laptop on a desk, used as the Tech Roadmap project card image',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    githubHref: 'https://github.com/NiteshShukla2042/tech-roadmap',
  },
  {
    id: 'movie-recommendation',
    title: 'Movie Recommendation System',
    description:
      'Content-based Python system that suggests similar movies by analyzing genres, keywords, cast, and crew.',
    image: homeImg3,
    imageAlt: 'Dark monitor on a desk, used as the Movie Recommendation System project card image',
    tags: ['Python'],
    githubHref: 'https://github.com/NiteshShukla2042/movie-recommendationsystem',
  },
];

export const ALL_PROJECTS = [
  {
    id: 'tech-roadmap',
    title: 'Tech Roadmap',
    description:
      'Team-built career learning platform. I contributed to the frontend and backend, including the responsive interface, and deployed it on Vercel.',
    image: projImg1,
    imageAlt: 'Dark laptop on a desk, used as the Tech Roadmap project card image',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    demoUrl: 'https://learn-tech-roadmap.vercel.app/',
    githubUrl: 'https://github.com/NiteshShukla2042/tech-roadmap',
  },
  {
    id: 'movie-recommendation',
    title: 'Movie Recommendation System',
    description:
      'Content-based recommendation system in Python. It suggests movies similar to one you like by comparing genres, keywords, cast, and crew.',
    image: projImg2,
    imageAlt: 'Dark workspace display, used as the Movie Recommendation System project card image',
    tags: ['Python'],
    githubUrl: 'https://github.com/NiteshShukla2042/movie-recommendationsystem',
  },
];

export const TECH_STACK = [
  { icon: 'web', label: 'React.js' },
  { icon: 'javascript', label: 'Next.js' },
  { icon: 'data_object', label: 'TypeScript' },
  { icon: 'dns', label: 'Node.js' },
  { icon: 'api', label: 'Express.js' },
  { icon: 'database', label: 'MongoDB' },
];

export const TIME_SLOTS = [
  '10:00 AM IST',
  '12:30 PM IST',
  '03:00 PM IST',
  '05:30 PM IST',
];
