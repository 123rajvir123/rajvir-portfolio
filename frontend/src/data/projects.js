/**
 * Featured projects.
 *
 * Add verified URLs to `githubUrl` / `liveUrl` when they exist.
 * Empty URLs render as clearly labelled "pending" buttons and never as fake links.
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
      'A full-stack AI chatbot application with weather integration, allowing users to interact with an AI assistant and access weather information.',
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
      'Weather information integration',
      'User authentication',
      'Chat history',
      'Responsive interface',
    ],
    githubUrl: '', // e.g. "https://github.com/your-username/ai-chatbot-weather"
    liveUrl: '', // e.g. "https://your-chatbot-demo.vercel.app"
    preview: 'chatbot',
    disclaimer: '',
  },
  {
    id: 'stock-prediction-dashboard',
    number: '02',
    title: 'Stock Prediction Dashboard',
    shortTitle: 'Stock Dashboard',
    category: 'Machine Learning · Data Visualization',
    status: 'completed',
    statusLabel: 'Completed Project',
    description:
      'A stock market dashboard that uses historical stock data and machine learning to predict potential stock price movements.',
    technologies: [
      'Python',
      'Flask',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'yfinance',
      'Chart.js',
    ],
    features: [
      'Historical stock data visualization',
      'Machine learning-based price prediction',
      'Interactive stock charts',
      'Market news section',
      'Stock selection functionality',
    ],
    githubUrl: '', // e.g. "https://github.com/your-username/stock-prediction-dashboard"
    liveUrl: '', // e.g. "https://your-stock-dashboard-demo.onrender.com"
    preview: 'stock',
    disclaimer:
      'Predictions are experimental and for educational purposes only. They are not financial advice.',
  },
  {
    id: 'travst-ewaste',
    number: '03',
    title: 'TRAVST – Smart E-Waste Management Platform',
    shortTitle: 'TRAVST',
    category: 'Sustainability · AI/ML Concept',
    status: 'in-progress',
    statusLabel: 'Work in Progress',
    description:
      'An intelligent e-waste management concept designed to encourage recycling, repairing, and reusing electronic devices.',
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Python', 'AI/ML'],
    features: [
      'AI-based e-waste identification',
      'Repairability and recyclability assessment',
      'E-waste marketplace',
      'Recycling center discovery',
      'Reward-based participation',
    ],
    plannedNote:
      'TRAVST is currently a concept in development. Every module listed here is planned — none are presented as implemented or live.',
    githubUrl: '', // Add when a public repository exists
    liveUrl: '', // Add when a live deployment exists
    preview: 'travst',
    disclaimer: '',
  },
];

/** Optional external archive link, e.g. a GitHub repositories tab. Leave empty to use the built-in project index. */
export const allProjectsUrl = '';
