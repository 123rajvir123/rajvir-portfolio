/**
 * Featured projects, in display order.
 *
 * Add verified URLs to `githubUrl` / `liveUrl` when they exist.
 * Empty URLs render as clearly labelled "pending" buttons and never as fake links.
 * Only add a `liveUrl` when the project is genuinely deployed.
 */
export const projects = [
  {
    id: 'ai-chatbot-weather',
    number: '01',
    title: 'AI Chatbot with Weather Integration',
    shortTitle: 'AI Chatbot',
    category: 'Full-Stack · Generative AI',
    status: 'completed',
    statusLabel: 'Completed Project',
    description:
      'An AI-powered chatbot that combines natural AI conversation with real-time weather retrieval, built on the MERN stack.',
    technologies: [
      'React.js',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Gemini API',
      'OpenWeather API',
    ],
    features: [
      'AI-powered conversations',
      'Real-time weather information',
      'Weather retrieval inside chat',
    ],
    githubUrl: 'https://github.com/123rajvir123/AIchatbot-and-weather-app', 
    liveUrl: '', // Add only when a real deployment exists
    preview: 'chatbot',
    disclaimer: '',
  },
  {
    id: 'stock-prediction-dashboard',
    number: '02',
    title: 'Stock Prediction Dashboard',
    shortTitle: 'Stock Dashboard',
    category: 'Data Science · Machine Learning',
    status: 'completed',
    statusLabel: 'Completed Project',
    description:
      'A data-driven dashboard that analyses historical stock data and uses machine learning to predict potential price movements, paired with clear market-trend visualizations.',
    technologies: ['Python', 'Flask', 'Pandas', 'NumPy', 'Scikit-learn', 'Chart.js'],
    features: [
      'Historical stock data analysis',
      'Machine learning price predictions',
      'Market trend visualization',
      'Interactive Chart.js charts',
    ],
    githubUrl: 'https://github.com/123rajvir123/stockai-dashboard', 
    liveUrl: 'https://stockai-dashboard-six.vercel.app/', 
    preview: 'stock',
    disclaimer:
      'Predictions are experimental and for educational purposes only. They are not financial advice.',
  },
  {
    id: 'sleep-face-detection',
    number: '03',
    title: 'Sleep / Face Detection',
    shortTitle: 'Sleep Detection',
    category: 'Computer Vision · Python',
    status: 'completed',
    statusLabel: 'Completed Project',
    description:
      'A Python and OpenCV application that detects facial and eye-related patterns to support sleepiness monitoring.',
    technologies: ['Python', 'Computer Vision', 'OpenCV'],
    features: [
      'Facial pattern detection',
      'Eye-related pattern analysis',
      'Sleepiness monitoring',
    ],
    githubUrl: 'https://github.com/123rajvir123/sleep',
    liveUrl: '', // Add only when a real deployment exists
    preview: 'sleep',
    disclaimer: '',
  },
  {
    id: 'travst-ewaste',
    number: '04',
    title: 'TRAVST – E-Waste Management Platform',
    shortTitle: 'TRAVST',
    category: 'Sustainability · AI Platform',
    status: 'in-progress',
    statusLabel: 'Work in Progress',
    description:
      'An AI-powered e-waste management platform that identifies electronic waste and promotes repair, reuse, recycling, and responsible disposal.',
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Python', 'AI'],
    features: [
      'AI-based e-waste identification',
      'Repair and reuse guidance',
      'Recycling support',
      'Responsible disposal guidance',
    ],
    plannedNote:
      'TRAVST is currently a concept in development. Every module listed here is planned — none are presented as implemented or live.',
    githubUrl: '', // Add when a public repository exists
    liveUrl: '', // Add when a live deployment exists
    preview: 'travst',
    disclaimer: '',
  },
];

/** External archive opened by "View All Projects". */
export const allProjectsUrl = 'https://github.com/123rajvir123?tab=repositories';

