/**
 * Skill groups. No proficiency percentages are stored or displayed — only
 * technologies that Rajvir works with, grouped by discipline.
 *
 * `icon` keys map to components in src/components/SkillIcon.jsx.
 * `color` is the brand-accurate accent used for subtle tints and icon colour.
 */
export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    shortTitle: 'Frontend',
    icon: 'layout',
    description: 'Interfaces that feel fast, clear, and delightful to use.',
    accent: '#A78BFA',
    skills: [
      { name: 'HTML5', icon: 'html5', color: '#E34F26', use: 'Semantic structure' },
      { name: 'CSS3', icon: 'css3', color: '#1572B6', use: 'Modern layouts & motion' },
      { name: 'JavaScript', icon: 'javascript', color: '#F7DF1E', use: 'Interactive logic' },
      { name: 'React.js', icon: 'react', color: '#61DAFB', use: 'Component architecture' },
      { name: 'Bootstrap', icon: 'bootstrap', color: '#7952B3', use: 'Rapid responsive UI' },
      { name: 'Tailwind CSS', icon: 'tailwind', color: '#38BDF8', use: 'Utility-first styling' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    shortTitle: 'Backend',
    icon: 'server',
    description: 'Reliable APIs and server-side logic that connect the dots.',
    accent: '#38BDF8',
    skills: [
      { name: 'Node.js', icon: 'node', color: '#5FA04E', use: 'JavaScript runtime' },
      { name: 'Express.js', icon: 'express', color: '#F8FAFC', use: 'Web framework & routing' },
      { name: 'REST APIs', icon: 'api', color: '#38BDF8', use: 'Resource-oriented services' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    shortTitle: 'Database',
    icon: 'database',
    description: 'Structured and document data modelling for real applications.',
    accent: '#34D399',
    skills: [
      { name: 'MongoDB', icon: 'mongodb', color: '#47A248', use: 'Document database' },
      { name: 'MySQL', icon: 'mysql', color: '#4479A1', use: 'Relational database' },
    ],
  },
  {
    id: 'programming-ai',
    title: 'Programming & AI',
    shortTitle: 'Programming & AI',
    icon: 'brain',
    description: 'Python foundations, machine learning basics, and practical AI APIs.',
    accent: '#F472B6',
    skills: [
      { name: 'Python', icon: 'python', color: '#3776AB', use: 'Scripting & ML workflows' },
      { name: 'C++', icon: 'cpp', color: '#00599C', use: 'DSA & problem solving' },
      {
        name: 'Machine Learning Fundamentals',
        icon: 'ml',
        color: '#F59E0B',
        use: 'Core ML concepts',
      },
      {
        name: 'Data Science Fundamentals',
        icon: 'data',
        color: '#22C55E',
        use: 'Data exploration & analysis',
      },
      {
        name: 'Generative AI API Integration',
        icon: 'genai',
        color: '#C084FC',
        use: 'LLM-powered features',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    shortTitle: 'Tools',
    icon: 'wrench',
    description: 'Everyday tools for version control, API testing, and development.',
    accent: '#FBBF24',
    skills: [
      { name: 'Git', icon: 'git', color: '#F05032', use: 'Version control' },
      { name: 'GitHub', icon: 'github', color: '#F8FAFC', use: 'Collaboration & repositories' },
      { name: 'VS Code', icon: 'vscode', color: '#007ACC', use: 'Primary code editor' },
      { name: 'Postman', icon: 'postman', color: '#FF6C37', use: 'API testing' },
    ],
  },
];

export const coreCS = {
  id: 'core-cs',
  title: 'Core Computer Science',
  shortTitle: 'Core CS',
  icon: 'cpu',
  description: 'The fundamentals behind dependable software.',
  accent: '#A78BFA',
  skills: [
    {
      name: 'Data Structures & Algorithms',
      shortName: 'DSA',
      icon: 'tree',
      color: '#A78BFA',
      use: 'Efficient problem solving',
    },
    {
      name: 'Database Management Systems',
      shortName: 'DBMS',
      icon: 'database',
      color: '#38BDF8',
      use: 'Data organization & queries',
    },
    {
      name: 'Operating Systems',
      shortName: 'OS',
      icon: 'cpu',
      color: '#F472B6',
      use: 'Processes, memory & scheduling',
    },
    {
      name: 'Computer Networks',
      shortName: 'CN',
      icon: 'network',
      color: '#34D399',
      use: 'Protocols & communication',
    },
  ],
};

export const allSkillCategories = [...skillCategories, coreCS];
