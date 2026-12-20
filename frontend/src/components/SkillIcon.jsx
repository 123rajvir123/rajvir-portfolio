import { SiHtml5, SiCss, SiJavascript, SiReact, SiBootstrap, SiTailwindcss, SiNodedotjs, SiExpress, SiMongodb, SiMysql, SiPython, SiCplusplus, SiScikitlearn, SiPandas, SiGooglegemini, SiGit, SiGithub, SiPostman } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { TbApi, TbBinaryTree } from 'react-icons/tb';
import { Code2, Cpu, Database, Network } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';

const SKILL_ICONS = {
  html5: SiHtml5,
  css3: SiCss,
  javascript: SiJavascript,
  react: SiReact,
  bootstrap: SiBootstrap,
  tailwind: SiTailwindcss,
  node: SiNodedotjs,
  express: SiExpress,
  api: TbApi,
  mongodb: SiMongodb,
  mysql: SiMysql,
  python: SiPython,
  cpp: SiCplusplus,
  ml: SiScikitlearn,
  data: SiPandas,
  genai: SiGooglegemini,
  git: SiGit,
  github: SiGithub,
  vscode: VscVscode,
  postman: SiPostman,
  tree: TbBinaryTree,
  database: Database,
  cpu: Cpu,
  network: Network,
};

// Brighter, contrast-safe variants of dark brand colours for the dark theme.
const DARK_THEME_COLORS = {
  html5: '#FB7185',
  css3: '#38BDF8',
  bootstrap: '#A78BFA',
  node: '#6EE7A8',
  express: '#E2E8F0',
  mongodb: '#4ADE80',
  mysql: '#60A5FA',
  python: '#60A5FA',
  cpp: '#60A5FA',
  git: '#FB7185',
  github: '#F8FAFC',
  vscode: '#38BDF8',
  postman: '#FB923C',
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
