/**
 * Central configuration for Rajvir Kaur's portfolio.
 *
 * Contact values wrapped in square brackets (for example "[MY_EMAIL]") are
 * intentional placeholders. They are treated as "not configured" by the UI,
 * which shows a clear pending state instead of creating a broken or invented
 * link. Replace each placeholder with verified information before deploying.
 */
export const portfolio = {
  name: 'Rajvir Kaur',
  shortName: 'Rajvir',
  initials: 'RK',
  role: 'Software Developer | MERN Stack & Python',
  profession: 'Final-Year Computer Science Engineering Student',
  availability: 'Open to Internships & Entry-Level Roles',
  careerGoal:
    'Seeking Software Development Internships and Entry-Level Full-Stack Developer Opportunities.',
  location: 'India',
  intro:
    "I'm a Software Developer with hands-on experience in building full-stack web applications using the MERN stack and developing Python-based solutions using various libraries, APIs, and Computer Vision techniques. I enjoy solving real-world problems through technology and am currently expanding my knowledge of Data Science and data-driven applications.",
  heroRoles: ['Software Developer', 'MERN Stack Developer', 'Python & Data Science'],
  resume: {
    // Replace the placeholder PDF in frontend/public/resume/ with your final resume
    // and update this URL (or set it to an external hosted resume link).
    url: '/resume/Rajvir-Kaur-Resume-Placeholder.pdf',
    isPlaceholder: true,
    label: 'Download Resume',
  },
  profileImage: '', // optional path/URL, e.g. "/images/rajvir.jpg". A designed 3D-style avatar is shown when empty.
  /**
   * Single source of truth for all contact and profile links.
   * Email uses mailto:, phone uses tel:, and GitHub / LinkedIn / LeetCode open
   * in a new tab. Placeholder values render as clearly labelled pending states.
   */
  contactDetails: {
    email: 'rajvirkaursallan150@gmail.com', 
    phone: '8360917782', 
    github: 'https://github.com/123rajvir123',
    linkedin: 'https://www.linkedin.com/in/rajvir-kaur-1ba81a365/',
    leetcode: 'https://leetcode.com/u/rajvirkaur_/', 
  },
  about: {
    paragraphs: [
      "Hello! I'm Rajvir Kaur, a final-year Computer Science Engineering student who enjoys turning ideas into clean, reliable, and meaningful digital products. My core focus is full-stack development with the MERN stack — from designing intuitive interfaces in React to building REST APIs with Node.js and Express, and modelling data in MongoDB.",
      'My approach to problem-solving is simple: understand the problem deeply, break it into smaller pieces, and iterate toward a solution that is practical and easy to maintain. I care about clean code, thoughtful user experience, and learning why something works — not just making it work.',
      "Alongside web development, I build Python-based solutions and am expanding my knowledge of Data Science. I enjoy working with libraries like NumPy, Pandas, Matplotlib, and Scikit-learn to analyse data, visualise trends, and create data-driven applications, while also exploring Computer Vision techniques such as facial and eye-pattern detection.",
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
        id: 'data-science',
        icon: 'chart',
        title: 'Data Science',
        description:
          'Turning raw data into clear insights and practical models using Python and its data science ecosystem.',
        tags: [
          'Python',
          'NumPy',
          'Pandas',
          'Matplotlib',
          'Scikit-learn',
          'Data Analysis',
          'Data Visualization',
        ],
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
   * Education and industrial training details supplied so far. Empty fields
   * render as labelled placeholders instead of guessed values.
   */
  education: [
    {
      id: 'cse-degree',
      degree: 'Computer Science Engineering',
      institution:  'I.K.GUJRAL PUNJAB TECHNICAL UNIVERSITY,KAPURTHALA',
      location: 'kapurthala,punjab', 
      duration: '2023-2027', // Add duration, e.g. "2023 — 2027"
      description:
        'Building strong foundations in programming, data structures, algorithms, databases, operating systems, and computer networks.',
      coursework: ['Data Structures & Algorithms', 'DBMS', 'Operating Systems', 'Computer Networks'],
    },
  ],
  training: [
    {
      id: 'core-systems-mern',
      organization: 'The Core Systems',
      title: 'MERN Stack Development',
      type: 'Industrial Training',
      duration: 'June2025-August2025', 
      description:
        'Hands-on industrial training focused on full-stack web development with MongoDB, Express.js, React.js, and Node.js.',
      practicalWork: {
        title: 'AI Chatbot with Weather Integration',
        description:
          'Practical work combining an AI assistant with weather information in a full-stack MERN application.',
      },
    },
  ],
  /**
   * Achievement categories. Only verified links are rendered as real anchors;
   * no problem counts, contribution totals, or certificate details are invented.
   * Certificates live in src/data/certificates.js.
   */
  achievements: {
    leetcode: {
      kicker: 'Coding Profile',
      title: 'LeetCode & DSA',
      description:
        'Practising data structures and algorithms to strengthen problem-solving fundamentals — arrays, trees, graphs, dynamic programming, and more.',
      tags: ['Data Structures', 'Algorithms', 'Problem Solving'],
      linkLabel: 'View LeetCode Profile',
    },
    github: {
      kicker: 'Open Source & Projects',
      title: 'GitHub Contributions',
      description:
        'Sharing projects, experiments, and learning work through version control, repositories, and collaborative workflows.',
      tags: ['Repositories', 'Version Control', 'Collaboration'],
      linkLabel: 'View GitHub Profile',
    },
    certifications: {
      title: 'Certifications',
      description:
        'Verified courses and certifications, each shown with its issuing organization, optional issue date, and a preview of the certificate.',
    },
  },
  contact: {
    heading: "Have a Project in Mind? Let's Connect.",
    description:
      "I'm open to software development internships, entry-level full-stack roles, and collaborative projects. Have an idea, a role, or just want to talk tech? Drop a message and I'll get back to you.",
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

