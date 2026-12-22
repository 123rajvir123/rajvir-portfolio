/**
 * Skill groups. No proficiency percentages are stored or displayed — only
 * technologies that Rajvir works with, grouped by discipline.
 *
 * `icon` keys map to components in src/components/SkillIcon.jsx.
 * `color` is the brand-accurate accent used for subtle tints and icon colour.
 */
export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    shortTitle: 'Languages',
    icon: 'code',
    description: 'Core languages for web development, Python solutions, and problem solving.',
    accent: '#A78BFA',
    skills: [
      { name: 'Python', icon: 'python', color: '#3776AB', use: 'Scripting, data & ML workflows' },
      { name: 'JavaScript', icon: 'javascript', color: '#F7DF1E', use: 'Interactive web logic' },
      { name: 'C++', icon: 'cpp', color: '#00599C', use: 'DSA & problem solving' },
    ],
  },
  {
    id: 'fullstack',
    title: 'Full Stack Development',
    shortTitle: 'Full Stack',
    icon: 'layers',
    description: 'End-to-end web applications with the MERN stack.',
    accent: '#38BDF8',
    skills: [
      { name: 'MongoDB', icon: 'mongodb', color: '#47A248', use: 'Document database' },
      { name: 'Express.js', icon: 'express', color: '#F8FAFC', use: 'Web framework & routing' },
      { name: 'React.js', icon: 'react', color: '#61DAFB', use: 'Component-driven interfaces' },
      { name: 'Node.js', icon: 'node', color: '#5FA04E', use: 'JavaScript runtime' },
    ],
  },
  {
    id: 'data-science',
    title: 'Python & Data Science',
    shortTitle: 'Data Science',
    icon: 'chart',
    description: 'Analysing data, visualising trends, and building practical models.',
    accent: '#34D399',
    skills: [
      { name: 'NumPy', icon: 'numpy', color: '#4D77CF', use: 'Numerical computing' },
      { name: 'Pandas', icon: 'pandas', color: '#150458', use: 'Data analysis & manipulation' },
      { name: 'Matplotlib', icon: 'matplotlib', color: '#11557C', use: 'Data visualization' },
      { name: 'Scikit-learn', icon: 'scikit', color: '#F7931E', use: 'Machine learning models' },
    ],
  },
  {
    id: 'ai-vision',
    title: 'AI & Computer Vision',
    shortTitle: 'AI & Vision',
    icon: 'brain',
    description: 'Computer vision techniques, generative AI, and external API integrations.',
    accent: '#F472B6',
    skills: [
      { name: 'OpenCV', icon: 'opencv', color: '#5C3EE8', use: 'Computer vision library' },
      { name: 'Computer Vision', icon: 'vision', color: '#22D3EE', use: 'Facial & eye-pattern analysis' },
      { name: 'Gemini API', icon: 'genai', color: '#8E75B2', use: 'Generative AI features' },
      { name: 'API Integration', icon: 'api', color: '#38BDF8', use: 'Connecting external services' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    shortTitle: 'Tools',
    icon: 'wrench',
    description: 'Everyday tools for version control, coding, and interactive notebooks.',
    accent: '#FBBF24',
    skills: [
      { name: 'Git', icon: 'git', color: '#F05032', use: 'Version control' },
      { name: 'GitHub', icon: 'github', color: '#F8FAFC', use: 'Repositories & collaboration' },
      { name: 'VS Code', icon: 'vscode', color: '#007ACC', use: 'Primary code editor' },
      {
        name: 'Jupyter Notebook / JupyterLab',
        icon: 'jupyter',
        color: '#F37626',
        use: 'Interactive data notebooks',
      },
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

