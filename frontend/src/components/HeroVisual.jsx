import { Component, Suspense, lazy, useEffect, useState } from 'react';
import { MousePointer2, Sparkles } from 'lucide-react';
import HeroFallback from './HeroFallback.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { useMediaQuery } from '../hooks/useMediaQuery.js';

// The Three.js bundle is split into its own chunk and fetched only when needed.
const HeroScene = lazy(() => import('../three/HeroScene.jsx'));

function detectWebGL() {
  try {
    const canvas = document.createElement('canvas');
    const context =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    if (!context) return false;
    const loseContext = context.getExtension('WEBGL_lose_context');
    loseContext?.loseContext();
    return true;
  } catch {
    return false;
  }
}

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.warn('[HeroScene] WebGL scene failed — using the static fallback.', error?.message);
  }

  render() {
    if (this.state.hasError) return <HeroFallback />;
    return this.props.children;
  }
}

/**
 * Decides whether to mount the lazy WebGL scene or the lightweight fallback:
 * 3D is used on fine-pointer desktop viewports (≥1024px) without reduced
 * motion or data-saver preferences, and only when WebGL is available.
 */
export default function HeroVisual() {
  const { theme } = useTheme();
  const isDesktop = useMediaQuery('(min-width: 1024px) and (pointer: fine)', false);
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)', false);
  const saveData = useMediaQuery('(prefers-reduced-data: reduce)', false);
  const [webglSupported, setWebglSupported] = useState(null);

  useEffect(() => {
    setWebglSupported(detectWebGL());
  }, []);

  const use3D = isDesktop && !reduceMotion && !saveData && webglSupported === true;
  const stageLabel = use3D
    ? 'Interactive 3D illustration of a floating laptop showing code, surrounded by React, Node.js, MongoDB, Python and JavaScript badges. Move your cursor to tilt the scene.'
    : 'Stylised illustration of a floating laptop showing code, surrounded by React, Node.js, MongoDB, Python and JavaScript badges.';

  return (
    <div className="hero__visual">
      <div className="hero-visual__halo" aria-hidden="true" />
      <div className="hero-visual__ring hero-visual__ring--outer" aria-hidden="true" />
      <div className="hero-visual__ring hero-visual__ring--inner" aria-hidden="true" />

      <div className="hero-visual__stage" role="img" aria-label={stageLabel}>
        {use3D ? (
          <div className="hero-visual__scene">
            <SceneErrorBoundary>
              <Suspense fallback={<HeroFallback />}>
                <HeroScene theme={theme} />
              </Suspense>
            </SceneErrorBoundary>
          </div>
        ) : (
          <HeroFallback />
        )}
      </div>

      <span className="hero-visual__chip hero-visual__chip--top" aria-hidden="true">
        <Sparkles size={11} aria-hidden="true" />
        {use3D ? 'Interactive 3D' : '3D Illustration'}
      </span>
      {use3D ? (
        <span className="hero-visual__chip hero-visual__chip--bottom" aria-hidden="true">
          <MousePointer2 size={11} aria-hidden="true" />
          Move cursor to explore
        </span>
      ) : null}
    </div>
  );
}
