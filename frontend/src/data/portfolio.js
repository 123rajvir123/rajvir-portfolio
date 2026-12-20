/**
 * Central configuration for Rajvir Kaur's portfolio.
 *
 * Fields left as empty strings ("") are intentional configurable placeholders.
 * The UI displays a clear fallback and never invents links, dates, or credentials.
 * Replace the placeholders with verified information before deploying.
 */
export const portfolio = {
  name: 'Rajvir Kaur',
  shortName: 'Rajvir',
  initials: 'RK',
  role: 'MERN Stack Developer | AI & Python Enthusiast',
  profession: 'Computer Science Engineering Student',
  availability: 'Open to Internship Opportunities',
  careerGoal:
    'Seeking Software Development Internships and Full-Stack Developer Opportunities.',
  location: 'India',
  email: '', // e.g. "rajvir@example.com" — add your real email address
  phone: '', // optional, e.g. "+91 ..."
  intro:
    'I am a Computer Science Engineering student passionate about building modern web applications and intelligent digital solutions. I enjoy working with the MERN stack, exploring Artificial Intelligence, and solving real-world problems through technology. I believe in continuous learning, practical implementation, and creating applications that provide meaningful user experiences.',
  heroRoles: ['MERN Stack Developer', 'AI & Python Enthusiast', 'Full Stack Developer'],
  resume: {
    // Replace the placeholder PDF in frontend/public/resume/ with your final resume
    // and update this URL (or set it to an external hosted resume link).
    url: '/resume/Rajvir-Kaur-Resume-Placeholder.pdf',
    isPlaceholder: true,
    label: 'Download Resume',
  },
  profileImage: '', // optional path/URL, e.g. "/images/rajvir.jpg". A designed 3D-style avatar is shown when empty.
  socials: {
    github: '', // e.g. "https://github.com/your-username"
    linkedin: '', // e.g. "https://www.linkedin.com/in/your-profile"
  },
  about: {
    paragraphs: [
      "Hello! I'm Rajvir Kaur, a Computer Science Engineering student who enjoys turning ideas into clean, reliable, and meaningful digital products. My core focus is full-stack development with the MERN stack — from designing intuitive interfaces in React to building REST APIs with Node.js and Express, and modelling data in MongoDB.",
      'My approach to problem-solving is simple: understand the problem deeply, break it into smaller pieces, and iterate toward a solution that is practical and easy to maintain. I care about clean code, thoughtful user experience, and learning why something works — not just making it work.',
      "Beyond the web, I'm fascinated by Artificial Intelligence and Python. I enjoy exploring machine learning fundamentals and integrating generative AI APIs into real applications, like my AI chatbot with weather integration. I'm always learning, experimenting, and looking for opportunities to grow as a developer.",
    ],
    highlights: [
      {
        id: 'fullstack',
        icon: 'layers',
        title: 'Full Stack Development',
        description:
          'Building end-to-end web experiences with React, Node.js, Express, and MongoDB.',
      },
      {
        id: 'ai',
        icon: 'sparkles',
        title: 'AI & Machine Learning',
        description:
          'Exploring Python, ML fundamentals, and practical generative AI integrations.',
      },
      {
        id: 'problem-solving',
        icon: 'puzzle',
        title: 'Problem Solving',
        description:
          'Approaching challenges with DSA, structured thinking, and curiosity.',
      },
    ],
    mindset: [
      { label: 'Curious by default', detail: 'Ask questions, explore how things work.' },
      { label: 'Learn → Build → Refine', detail: 'Turn concepts into working products.' },
      { label: 'Details matter', detail: 'Clean code, clear UX, solid foundations.' },
    ],
  },
  /**
   * Education, industrial training, achievements and contact copy are configured
   * from the supplied brief. Empty fields render as labelled placeholders.
   */
  education: [
    {
      id: 'cse-degree',
      degree: 'Computer Science Engineering',
      institution: '', // Add your college / university name
      location: '', // optional
      duration: '', // Add duration, e.g. "2023 — 2027"
      description:
        'Building strong foundations in programming, data structures, algorithms, databases, operating systems, and computer networks.',
      coursework: ['Data Structures & Algorithms', 'DBMS', 'Operating Systems', 'Computer Networks'],
    },
  ],
  training: [
    {
      id: 'core-systems-mern',
      organization: 'Core Systems',
      title: 'MERN Stack Development',
      type: 'Industrial Training',
      duration: '', // Add training duration
      description:
        'Hands-on industrial training focused on full-stack web development with MongoDB, Express.js, React.js, and Node.js.',
      practicalWork: {
        title: 'AI Chatbot with Weather Integration',
        description:
          'Practical work combining an AI assistant with weather information in a full-stack MERN application.',
      },
    },
  ],
  achievements: [
    {
      id: 'dsa',
      icon: 'code',
      title: 'Coding & DSA Practice',
      description:
        'Strengthening problem-solving fundamentals across arrays, trees, graphs, dynamic programming, and more.',
      value: '', // Add a verified count, e.g. "150+"
      valueLabel: 'Problems solved',
      note: 'Add a verified coding profile and real practice statistics here.',
      link: '', // e.g. "https://leetcode.com/u/your-handle"
      linkLabel: 'View coding profile',
    },
    {
      id: 'github',
      icon: 'github',
      title: 'GitHub Contributions',
      description:
        'Sharing projects, experiments, and learning work through version control and collaborative workflows.',
      value: '', // Connect verified GitHub data before adding a number
      valueLabel: 'Contributions',
      note: 'Contribution stats will be displayed once a GitHub profile is linked.',
      link: '', // e.g. "https://github.com/your-username"
      linkLabel: 'View GitHub',
    },
    {
      id: 'learning',
      icon: 'book',
      title: 'Technical Learning',
      description:
        'Continuously exploring modern web architecture, Python, machine learning basics, and generative AI APIs.',
      value: '6',
      valueLabel: 'Skill domains',
      note: 'Frontend, backend, databases, programming & AI, tools, and core CS.',
      link: '',
      linkLabel: '',
    },
    {
      id: 'projects',
      icon: 'rocket',
      title: 'Development Projects',
      description:
        'Turning concepts into practical builds — from an AI chatbot and stock dashboard to an e-waste management concept.',
      value: '3',
      valueLabel: 'Featured builds',
      note: 'Two project showcases and one concept currently in progress.',
      link: '',
      linkLabel: '',
    },
    {
      id: 'certifications',
      icon: 'award',
      title: 'Certifications',
      description:
        'A dedicated space for verified courses and certifications as they are completed.',
      value: '', // Add only verified certifications
      valueLabel: 'Verified certificates',
      note: 'No verified certifications added yet. Add completed ones with credential links.',
      link: '',
      linkLabel: '',
    },
  ],
  /** Clearly labelled slots for milestones that are not available yet. */
  futureAdditions: [
    {
      title: 'Certifications showcase',
      description: 'Verified certificates with issuing organisation, date, and credential link.',
    },
    {
      title: 'Coding profile stats',
      description: 'Real problem counts and contest history from verified profiles.',
    },
    {
      title: 'Open-source contributions',
      description: 'Merged pull requests, issues, and community work.',
    },
    {
      title: 'Hackathons & awards',
      description: 'Participation certificates and recognitions, added only when verified.',
    },
  ],
  contact: {
    heading: "Have a Project in Mind? Let's Connect.",
    description:
      "I'm open to internship opportunities, full-stack development roles, and collaborative projects. Have an idea, a role, or just want to talk tech? Drop a message and I'll get back to you.",
    responseNote: "I'll get back to you as soon as I can.",
  },
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];
