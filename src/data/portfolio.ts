/**
 * Central, expandable portfolio content module for Divyanshi Dhingra.
 * Add future projects, experiences, publications, profile links, resume PDF,
 * or contact details directly in this file without altering layout components.
 */

export interface NavItem {
  id: string;
  label: string;
  index: string;
  primary?: boolean;
}

export interface PortfolioDimension {
  title: string;
  description: string;
  href: string;
}

export interface EducationItem {
  id: string;
  period: string;
  level: string;
  title: string;
  institution?: string;
  details: { label: string; value: string }[];
}

export interface CourseworkCategory {
  category: string;
  items: string[];
}

export interface SkillGroup {
  title: string;
  note: string;
  items: string[];
}

export type ProjectStatus = 'In Progress' | 'Completed' | 'Concept' | 'Prototype';

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  problemAddressed: string;
  contribution: string;
  technologies: string[];
  screenshots: { src: string; alt: string; caption?: string }[];
  githubUrl?: string;
  liveUrl?: string;
  status: ProjectStatus;
  year?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  summary: string;
  highlights?: string[];
}

export interface ActivityGroup {
  title: string;
  items: string[];
}

export interface LearningProfile {
  id: string;
  platform: string;
  description: string;
  url?: string;
  buttonLabel: string;
  placeholderNote?: string;
}

export interface PublishedBook {
  id: string;
  title: string;
  authorCredit: string;
  authorNote?: string;
  description: string;
  tagline: string;
  amazonUrl?: string;
  ctaLabel?: string;
  coverImage?: string;
  backCoverImage?: string;
  coverAlt: string;
  backCoverAlt?: string;
}

export interface ContactLinkItem {
  id: string;
  label: string;
  value?: string;
  href?: string;
  placeholder: string;
}

export const ASSETS = {
  portrait: '/assets/aistudio/image_5491cff2.jpeg',
  heroStudy: '/src/assets/images/hero_editorial_study_1797934052192.jpg',
  aboutInterdisciplinary: '/src/assets/images/about_interdisciplinary_1797934053550.jpg',
  researchDesk: '/src/assets/images/focus_research_desk_1797934053766.jpg',
  bookFront: '/assets/questioning-patriarchy-front.jpg',
  bookBack: '/assets/questioning-patriarchy-back.jpg',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', index: '01' },
  { id: 'about', label: 'About Me', index: '02', primary: true },
  { id: 'education', label: 'Education', index: '03', primary: true },
  { id: 'skills', label: 'Skills', index: '04', primary: true },
  { id: 'projects', label: 'Projects', index: '05', primary: true },
  { id: 'experience', label: 'Experience', index: '06' },
  { id: 'achievements', label: 'Achievements', index: '07' },
  { id: 'learning-profiles', label: 'Learning Profiles', index: '08' },
  { id: 'published-work', label: 'Published Work', index: '09', primary: true },
  { id: 'resume', label: 'Resume', index: '10' },
  { id: 'contact', label: 'Contact', index: '11' },
];

export const HERO = {
  greeting: 'Hello, I’m',
  name: 'Divyanshi Dhingra',
  headline: 'Aspiring AI & Machine Learning Professional | Application Development | Creative Thinker',
  intro: [
    "I'm a BCA student specializing in Artificial Intelligence and Machine Learning, with an academic foundation in PCB and an interest in exploring the intersection of technology, medicine, and innovation.",
    "I'm a published author, an aspiring developer, and someone who enjoys turning ideas into meaningful projects.",
  ],
  tagline: 'Curious by nature. Creative by approach. Driven by innovation.',
  primaryAction: { label: 'Explore My Work', href: '#projects' },
  secondaryAction: { label: 'Get in Touch', href: '#contact' },
  imageCaption: 'Technology, inquiry, and written expression — grounded in disciplined study.',
};

export const ROTATING_FOCUS: string[] = [
  'AI & Machine Learning',
  'Application Development',
  'Technology & Medicine',
  'Creative Problem-Solving',
  'Independent Writing',
];

export const MARQUEE_ITEMS: string[] = [
  'AI & Machine Learning',
  'Application Development',
  'Science & Medicine',
  'Published Author',
  'Creative Thinker',
  'Independent Learner',
  'Curious by Nature',
];

export const CASE_STUDY_LENS = [
  {
    id: 'problem',
    label: 'Why I Build It',
    prompt: 'I like starting with a simple question—what feels frustrating, confusing, or overlooked? Understanding the “why” matters to me before I ever start coding.',
  },
  {
    id: 'contribution',
    label: 'What I Take On',
    prompt: 'I try to stay honest about my role: the ideas I shaped, the parts I struggled through, what I figured out myself, and where feedback made it better.',
  },
  {
    id: 'stack',
    label: 'Tools I Reach For',
    prompt: 'I pick languages and tools that fit the idea—starting from what I know in class and picking up new ones along the way as the project asks for them.',
  },
  {
    id: 'outcome',
    label: 'What I Share',
    prompt: 'Once something is ready, I like sharing screenshots, the GitHub repo, a working link, and a quick note on what I’d improve next.',
  },
];

export const QUICK_CONTACT_TOPICS: { label: string; subject: string }[] = [
  { label: 'Collaboration', subject: 'Collaboration Idea' },
  { label: 'Project Discussion', subject: 'Let’s Talk About a Project' },
  { label: 'Writing & Speaking', subject: 'Writing or Speaking Inquiry' },
  { label: 'Learning Exchange', subject: 'Connecting & Sharing Perspectives' },
  { label: 'Say Hello', subject: 'Hello from Your Portfolio' },
];

export const PORTFOLIO_DIMENSIONS: PortfolioDimension[] = [
  {
    title: 'AI & Machine Learning',
    description: 'Undergraduate specialization focused on computational thinking, data structures, and intelligent applications.',
    href: '#education',
  },
  {
    title: 'Application Development',
    description: 'Learning by building — turning thoughtful concepts into structured, practical software.',
    href: '#projects',
  },
  {
    title: 'Interdisciplinary Inquiry',
    description: 'Connecting a science foundation in Physics, Chemistry, and Biology with modern computing and medical technology.',
    href: '#about',
  },
  {
    title: 'Writing & Expression',
    description: 'Published author exploring society, philosophy, and perspective alongside creative problem-solving.',
    href: '#published-work',
  },
];

export const ABOUT = {
  paragraphs: [
    "I'm a BCA student specializing in Artificial Intelligence and Machine Learning, with an academic foundation in PCB and an interest in exploring the intersection of technology, medicine, and innovation.",
    "I'm a published author, an aspiring developer, and someone who enjoys turning ideas into meaningful projects. My interests range from AI-driven applications and medical technology to research, writing, and creative problem-solving.",
    "I believe in learning by building, questioning conventional approaches, and exploring possibilities beyond traditional boundaries.",
    "Whether it's developing an application, understanding a new technology, or working on an idea that could make a difference, I'm always looking for ways to connect knowledge with practical innovation.",
  ],
  beyondTitle: 'Beyond the Resume',
  reflection: [
    "For me, learning has never been about merely arriving at an answer that satisfies a rubric or repeats an accepted formula. It begins with understanding the why behind things — why a system behaves the way it does, why a tradition persists, why a problem remains unsolved when viewed from a single discipline.",
    "Asking that question turns passive study into genuine inquiry. It invites experimentation, encourages stepping outside comfortable boundaries, and makes room for ideas that bridge logic with imagination.",
  ],
  themes: [
    {
      title: 'Independent thinking',
      description: 'Evaluating concepts on their merits rather than accepting assumptions at face value.',
    },
    {
      title: 'Intellectual curiosity',
      description: 'Pursuing questions across computing, life sciences, medicine, and human society.',
    },
    {
      title: 'Creative exploration',
      description: 'Approaching technical and conceptual challenges with originality and openness.',
    },
    {
      title: 'Writing and expression',
      description: 'Using language to clarify complex thoughts, examine perspective, and communicate with intent.',
    },
    {
      title: 'Questioning conventional ideas',
      description: 'Looking beyond established defaults to imagine fairer, more thoughtful possibilities.',
    },
    {
      title: 'Learning through experimentation',
      description: 'Treating iteration, curiosity, and honest reflection as the foundation of growth.',
    },
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    id: 'undergraduate',
    period: 'Current · Second Year',
    level: 'Undergraduate Education',
    title: 'Bachelor of Computer Applications',
    institution: 'Birla Institute of Technology, Mesra',
    details: [
      { label: 'Degree', value: 'Bachelor of Computer Applications (BCA)' },
      { label: 'Specialization', value: 'Artificial Intelligence and Machine Learning' },
      { label: 'Current Year', value: 'Second year' },
    ],
  },
  {
    id: 'school',
    period: 'Completed · 2025',
    level: 'School Education',
    title: 'Senior Secondary Education — Science (PCB)',
    details: [
      { label: 'Board', value: 'CBSE' },
      { label: 'Stream', value: 'Science (Physics, Chemistry and Biology)' },
      { label: 'Passing Year', value: '2025' },
    ],
  },
];

export const COURSEWORK_EXPOSURE: CourseworkCategory[] = [
  {
    category: 'Programming',
    items: ['C', 'Python', 'Java'],
  },
  {
    category: 'Technical tools',
    items: ['Linux', 'MATLAB'],
  },
  {
    category: 'Computer science',
    items: ['Database Management Systems', 'Data Structures', 'Programming Fundamentals'],
  },
];

export const ACADEMIC_INTERESTS: string[] = [
  'Biology and life sciences',
  'Artificial intelligence',
  'Medical technology',
  'Application development',
  'Research and innovation',
  'Communication and presenting ideas',
];

export const SKILLS: SkillGroup[] = [
  {
    title: 'Technical',
    note: 'Academic coursework and hands-on foundation',
    items: ['C', 'Python', 'Java', 'Linux', 'MATLAB', 'DBMS', 'Data Structures'],
  },
  {
    title: 'Creative',
    note: 'Ideation, narrative, and original thinking',
    items: ['Creative writing', 'Storytelling', 'Idea development', 'Creative problem-solving'],
  },
  {
    title: 'Communication',
    note: 'Articulating ideas with clarity and presence',
    items: ['Public speaking', 'Presentations', 'Written communication', 'Collaborative thinking'],
  },
  {
    title: 'Interpersonal',
    note: 'Mindset and ways of working',
    items: ['Independent thinking', 'Curiosity', 'Adaptability', 'Collaboration', 'Continuous learning'],
  },
];

export const PROJECTS_INTRO =
  "I'm continuously exploring ideas, experimenting with technology, and working on independent projects. I like sharing work once it's thoughtfully built—so I'll keep adding them here as they come together.";

export const PROJECTS_IN_PROGRESS_NOTE =
  "Right now, I'm working on independent projects and learning a lot through building, breaking, and refining ideas. I'll share proper walkthroughs, code, and demos here as soon as they're ready.";

/**
 * Future projects can be added to this array. Each entry automatically renders
 * as an interactive project card with a detailed view modal.
 */
export const PROJECTS: ProjectItem[] = [];

export const EXPERIENCE_INTRO =
  "I'm always looking for opportunities to learn outside the classroom, collaborate with thoughtful people, and challenge how I think—because real growth happens when you put what you know into practice.";

/**
 * Future internships, leadership positions, and engagements can be added here
 * once completed and approved for public disclosure.
 */
export const EXPERIENCES: ExperienceItem[] = [];

export const BEYOND_ACADEMICS_INTRO =
  'Participation across athletics, creative expression, public discourse, and science engagement that has shaped discipline, confidence, and collaborative perspective.';

export const ACTIVITY_GROUPS: ActivityGroup[] = [
  {
    title: 'Sports and Discipline',
    items: ['Basketball', 'Yoga', 'Taekwondo'],
  },
  {
    title: 'Creative Arts',
    items: ['Singing', 'Drawing', 'Poster-making', 'Songwriting'],
  },
  {
    title: 'Public Speaking and Performance',
    items: ['Stage performances', 'School events', 'Activity selections and judging rounds'],
  },
  {
    title: 'Leadership and Collaboration',
    items: [
      'Participation in school teams and departments',
      'Group activities and event contributions',
    ],
  },
  {
    title: 'Science Engagement',
    items: ['Participation in interactive science demonstrations for junior students'],
  },
  {
    title: 'Model United Nations',
    items: [
      'Participation in MUN activities',
      'Exposure to discussion, diplomacy and collaborative thinking',
    ],
  },
];

export const LEARNING_PROFILES: LearningProfile[] = [
  {
    id: 'google-skills',
    platform: 'Google Skills',
    description: 'Public learning profile tracking cloud, data, and emerging technology coursework.',
    url: 'https://www.skills.google/public_profiles/d6078b88-0d6b-47d3-bac1-95f485529636',
    buttonLabel: 'Explore My Google Skills Profile',
  },
  {
    id: 'freecodecamp',
    platform: 'freeCodeCamp',
    description: 'Self-paced web development, programming, and certification coursework.',
    url: 'https://www.freecodecamp.org/divyajd',
    buttonLabel: 'Explore My freeCodeCamp Profile',
  },
  {
    id: 'github',
    platform: 'GitHub',
    description: 'Repository home for upcoming application development and machine learning projects.',
    url: 'https://github.com/diivvyaa',
    buttonLabel: 'Explore My GitHub',
  },
  {
    id: 'leetcode',
    platform: 'LeetCode',
    description: 'Dedicated space for data structures, algorithms, and structured problem-solving practice.',
    url: 'https://leetcode.com/u/QUFy1WAZRl/',
    buttonLabel: 'View My LeetCode Profile',
  },
];

export const PUBLISHED_BOOKS: PublishedBook[] = [
  {
    id: 'questioning-patriarchy',
    title: 'QUESTIONING PATRIARCHY',
    authorCredit: 'Divya D.',
    authorNote: 'Published under pen name',
    description:
      'An exploration of history, philosophy, religion and modern society, examining patriarchal structures, conversations around equality and the possibility of building a fairer future.',
    tagline: 'Because power should never silence perspective.',
    amazonUrl: 'https://www.amazon.in/dp/B0H7LNZK1H',
    ctaLabel: 'Read on Amazon',
    coverImage: ASSETS.bookFront,
    backCoverImage: ASSETS.bookBack,
    coverAlt: 'Front book cover of Questioning Patriarchy by Divya D.',
    backCoverAlt: 'Back book cover of Questioning Patriarchy by Divya D.',
  },
];

export const RESUME = {
  intro:
    "If you'd like a quick overview of my background—my coursework in AI and Machine Learning, what I've been learning, my writing, and activities—my resume will be right here for easy download.",
  /**
   * Place the finalized resume PDF in /public/ (e.g., '/Divyanshi-Dhingra-Resume.pdf')
   * and assign its path here to enable direct download.
   */
  pdfUrl: '' as string,
  fileName: 'Divyanshi-Dhingra-Resume.pdf',
  sectionsPreview: [
    'Education & Academic Specialization',
    'Coursework & Technical Exposure',
    'Creative, Communication & Interpersonal Strengths',
    'Published Work & Extracurricular Participation',
  ],
};

export const CONTACT = {
  intro:
    "Whether you'd like to talk about tech, share advice, collaborate on an idea, or just connect—I'd genuinely love to hear from you.",
  email: 'edak.divyanshi@gmail.com',
  /**
   * Optional: attach a live form submission endpoint (e.g., Formspree or backend API route).
   * When empty, submitting the form validates all fields and opens a ready-to-send email draft.
   */
  formEndpoint: '' as string,
  links: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/divyanshi-dhingra-48560a379',
      href: 'https://www.linkedin.com/in/divyanshi-dhingra-48560a379',
      placeholder: 'Profile link to be added',
    },
    {
      id: 'email',
      label: 'Professional Email',
      value: 'edak.divyanshi@gmail.com',
      href: 'mailto:edak.divyanshi@gmail.com',
      placeholder: 'Email address to be added',
    },
    {
      id: 'other',
      label: 'Other Professional Links',
      placeholder: 'Additional links may be added over time',
    },
  ] as ContactLinkItem[],
};
