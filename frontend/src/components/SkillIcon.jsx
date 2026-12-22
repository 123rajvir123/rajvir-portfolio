import {
  SiCplusplus,
  SiExpress,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiJavascript,
  SiJupyter,
  SiMongodb,
  SiNodedotjs,
  SiNumpy,
  SiOpencv,
  SiPandas,
  SiPython,
  SiReact,
  SiScikitlearn,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { TbApi, TbBinaryTree, TbChartLine } from 'react-icons/tb';
import { Code2, Cpu, Database, Network, ScanEye } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';

const SKILL_ICONS = {
  javascript: SiJavascript,
  react: SiReact,
  node: SiNodedotjs,
  express: SiExpress,
  mongodb: SiMongodb,
  python: SiPython,
  cpp: SiCplusplus,
  numpy: SiNumpy,
  pandas: SiPandas,
  matplotlib: TbChartLine,
  scikit: SiScikitlearn,
  opencv: SiOpencv,
  vision: ScanEye,
  genai: SiGooglegemini,
  api: TbApi,
  git: SiGit,
  github: SiGithub,
  vscode: VscVscode,
  jupyter: SiJupyter,
  tree: TbBinaryTree,
  database: Database,
  cpu: Cpu,
  network: Network,
};

// Brighter, contrast-safe variants of dark brand colours for the dark theme.
const DARK_THEME_COLORS = {
  javascript: '#FDE047',
  node: '#6EE7A8',
  express: '#E2E8F0',
  mongodb: '#4ADE80',
  python: '#60A5FA',
  cpp: '#60A5FA',
  numpy: '#60A5FA',
  pandas: '#C4B5FD',
  matplotlib: '#7DD3FC',
  scikit: '#FDBA74',
  opencv: '#A78BFA',
  vision: '#67E8F9',
  genai: '#C4B5FD',
  api: '#38BDF8',
  git: '#FB7185',
  github: '#F8FAFC',
  vscode: '#38BDF8',
  jupyter: '#FDBA74',
};

const LIGHT_NEUTRAL_ICONS = new Set(['express', 'github']);

/** Renders a recognisable technology icon with a theme-appropriate colour. */
export default function SkillIcon({ name, color = '#A78BFA', size = 20 }) {
  const { theme } = useTheme();
  const Icon = SKILL_ICONS[name] || Code2;
  let iconColor = color;

  if (theme === 'dark') {
    iconColor = DARK_THEME_COLORS[name] || color;
  } else if (LIGHT_NEUTRAL_ICONS.has(name)) {
    iconColor = '#334155';
  }

  return <Icon size={size} color={iconColor} aria-hidden="true" focusable="false" />;
}

