/* ============================================================
   CONSTANTS — All site data. Edit this file to update content.
   ============================================================ */
var SITE_CONFIG = {
  name: 'Techfest',
  year: '2026',
  tagline: 'Where Human Imagination Meets Machine Intelligence',
  dates: 'October 3 – 5, 2026',
  location: 'IIT Bombay, Mumbai, India',
  registrationUrl: '#register',
  edition: '25th Edition'
};

var STATS = [
  { value: 145,  suffix: '+',  label: 'Events'         },
  { value: 180,  suffix: '+',  label: 'Countries'       },
  { value: 150,  suffix: 'K+', label: 'Participants'    },
  { value: 120,  suffix: 'Cr+',label: 'Prize Pool (₹)'  }
];

var NAV_LINKS = [
  { label: 'About',    href: '#about'    },
  { label: 'Events',   href: '#events'   },
  { label: 'Speakers', href: '#speakers' },
  { label: 'Schedule', href: '#timeline' },
  { label: 'Partners', href: '#sponsors' }
];

var ABOUT_FEATURES = [
  { icon: 'icon-cpu',   title: 'Cutting-Edge Tech',    desc: 'Hands-on labs with bleeding-edge robotics, quantum computing, and neural interfaces.' },
  { icon: 'icon-globe', title: 'Global Scale',         desc: 'Participants from 180+ nations converge for Asia\'s most prestigious tech festival.' },
  { icon: 'icon-award', title: '₹12 Cr Prize Pool',    desc: 'Compete for life-changing prize money across 145+ events and competitions.' },
  { icon: 'icon-brain', title: 'AI & Beyond',          desc: 'Explore the frontier of artificial general intelligence, LLMs, and machine perception.' },
  { icon: 'icon-users', title: 'Industry Connect',     desc: 'Network with 500+ industry leaders, CXOs, and pioneers shaping the future of tech.' },
  { icon: 'icon-zap',   title: 'Live Exhibitions',     desc: 'Experience interactive exhibitions, live demos, and immersive installations.' }
];

var EVENTS = [
  {
    id: 'e1',
    title: 'Robotics Rumble',
    category: 'Robotics',
    desc: 'Design and deploy autonomous robots that battle in a dynamic arena. AI-powered control systems encouraged.',
    prize: '₹8,00,000',
    team: '2-4 members',
    icon: 'icon-robot'
  },
  {
    id: 'e2',
    title: 'Hackathon X',
    category: 'Tech',
    desc: '36-hour sprint to build deployable products. Cloud, AI, and IoT problem statements from industry sponsors.',
    prize: '₹15,00,000',
    team: '3-5 members',
    icon: 'icon-code'
  },
  {
    id: 'e3',
    title: 'AI Arena',
    category: 'AI/ML',
    desc: 'Train ML models to compete head-to-head in real-time classification, generation, and reasoning tasks.',
    prize: '₹10,00,000',
    team: '1-3 members',
    icon: 'icon-brain'
  },
  {
    id: 'e4',
    title: 'Drone Wars',
    category: 'Aerospace',
    desc: 'FPV drone obstacle course with autonomous navigation challenges. Design your own chassis or bring a commercial unit.',
    prize: '₹6,00,000',
    team: '2-4 members',
    icon: 'icon-drone'
  },
  {
    id: 'e5',
    title: 'Circuit Breaker',
    category: 'Electronics',
    desc: 'Electronics design challenge — build and optimize circuits for real-world applications under tight constraints.',
    prize: '₹4,00,000',
    team: '1-3 members',
    icon: 'icon-zap'
  },
  {
    id: 'e6',
    title: 'Code Combat',
    category: 'Tech',
    desc: 'Competitive programming at its most extreme — algorithmic challenges, data structures, and speed rounds.',
    prize: '₹5,00,000',
    team: '1-2 members',
    icon: 'icon-code'
  },
  {
    id: 'e7',
    title: 'Robocon 2026',
    category: 'Robotics',
    desc: 'Asia-Pacific Robocon qualifier. Build theme-based robots that solve complex manipulation and mobility tasks.',
    prize: '₹20,00,000',
    team: '5-10 members',
    icon: 'icon-robot'
  },
  {
    id: 'e8',
    title: 'Electrothon',
    category: 'Electronics',
    desc: 'Hardware hackathon — prototype and pitch an innovative electronic product using provided component kits.',
    prize: '₹7,00,000',
    team: '2-5 members',
    icon: 'icon-zap'
  }
];

var EVENT_CATEGORIES = ['All', 'Robotics', 'Tech', 'AI/ML', 'Aerospace', 'Electronics'];

var SPEAKERS = [
  {
    initials: 'SK',
    name: 'Dr. Sundar Krishnamurthy',
    role: 'Director of AI Research',
    org: 'Stanford University',
    topic: '"The Architecture of AGI: Are We Close?"',
    color: '#00f5ff'
  },
  {
    initials: 'AV',
    name: 'Prof. Ananya Venkat',
    role: 'Quantum Computing Lead',
    org: 'MIT CSAIL',
    topic: '"Quantum Supremacy in Real-World Applications"',
    color: '#ff00cc'
  },
  {
    initials: 'RM',
    name: 'Raj Mahindra',
    role: 'Chief Technology Officer',
    org: 'IndiaTech Corp',
    topic: '"Building for a Billion: Scale at the Edge"',
    color: '#7b2fff'
  },
  {
    initials: 'EC',
    name: 'Dr. Emily Chen',
    role: 'Computational Neuroscientist',
    org: 'Oxford Robotics Institute',
    topic: '"Brain-Machine Interfaces: The Next Decade"',
    color: '#00f5ff'
  },
  {
    initials: 'VN',
    name: 'Vikram Nair',
    role: 'Systems Engineer, Space Division',
    org: 'ISRO',
    topic: '"AI-Guided Navigation for Lunar Missions"',
    color: '#ff00cc'
  },
  {
    initials: 'LP',
    name: 'Dr. Leila Petrov',
    role: 'Head of Robotics',
    org: 'Boston Dynamics',
    topic: '"From Factory Floors to Unstructured Worlds"',
    color: '#00c8d4'
  }
];

var TIMELINE = [
  {
    date: 'Jan 15, 2026',
    title: 'Registrations Open',
    desc: 'Early-bird registration begins. Team sign-ups unlock premium workshop slots and discounted passes.'
  },
  {
    date: 'Mar 1, 2026',
    title: 'Problem Statements Released',
    desc: 'Hackathon, AI Arena, and Robotics Rumble problem statements published in collaboration with industry partners.'
  },
  {
    date: 'Apr 15, 2026',
    title: 'Submissions Deadline',
    desc: 'Abstracts, project proposals, and qualifying round submissions close for shortlisting teams.'
  },
  {
    date: 'Jul 1, 2026',
    title: 'Workshop Series Begins',
    desc: 'Online pre-event workshops on Robotics, Quantum Computing, and Advanced ML begin across 8 weeks.'
  },
  {
    date: 'Sep 15, 2026',
    title: 'Finalist Announcements',
    desc: 'Selected teams for on-site competitions announced. Travel and accommodation support confirmed.'
  },
  {
    date: 'Oct 3–5, 2026',
    title: 'TECHFEST 2026 — Main Event',
    desc: 'Asia\'s largest Science & Technology Festival goes live. 150,000+ participants. 145+ events. One stage.',
    highlight: true
  }
];

var SPONSORS = {
  title: [
    { name: 'GOOGLE', tier: 'title' },
    { name: 'MICROSOFT', tier: 'title' }
  ],
  gold: [
    { name: 'NVIDIA', tier: 'gold' },
    { name: 'INTEL', tier: 'gold' },
    { name: 'QUALCOMM', tier: 'gold' },
    { name: 'AMAZON', tier: 'gold' }
  ],
  silver: [
    { name: 'META', tier: 'silver' },
    { name: 'SAMSUNG', tier: 'silver' },
    { name: 'IBM', tier: 'silver' },
    { name: 'ORACLE', tier: 'silver' },
    { name: 'CISCO', tier: 'silver' },
    { name: 'ADOBE', tier: 'silver' }
  ]
};
