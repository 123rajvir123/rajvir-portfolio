import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Billboard, ContactShadows, Float, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

/* -------------------------------------------------------------------------- */
/*  Theme-aware palette                                                        */
/* -------------------------------------------------------------------------- */
const PALETTES = {
  dark: {
    accent: '#A78BFA',
    accent2: '#38BDF8',
    highlight: '#F472B6',
    body: '#1B2445',
    bodyEdge: '#2A3560',
    key: '#25305A',
    keyAccent: '#7C6CF6',
    trackpad: '#141B36',
    hinge: '#0D1227',
    screenBack: '#0C1124',
    rim: '#8B7CFF',
    badgeBg: 'rgba(12, 17, 36, 0.90)',
    badgeText: '#F8FAFC',
    badgeBorder: 'rgba(255, 255, 255, 0.16)',
    shadow: '#02040E',
    shadowOpacity: 0.42,
    glowOpacity: 0.5,
    sparkleOpacity: 0.65,
  },
  light: {
    accent: '#6D4AFF',
    accent2: '#0EA5E9',
    highlight: '#DB2777',
    body: '#E4EAFF',
    bodyEdge: '#C7D2FE',
    key: '#F3F6FF',
    keyAccent: '#6D4AFF',
    trackpad: '#C9D4F6',
    hinge: '#9AA8D6',
    screenBack: '#10162F',
    rim: '#6D4AFF',
    badgeBg: 'rgba(255, 255, 255, 0.94)',
    badgeText: '#151A35',
    badgeBorder: 'rgba(109, 74, 255, 0.26)',
    shadow: '#4C3D96',
    shadowOpacity: 0.26,
    glowOpacity: 0.3,
    sparkleOpacity: 0.5,
  },
};

/* -------------------------------------------------------------------------- */
/*  Procedural canvas textures (no external assets = instant, offline-safe)    */
/* -------------------------------------------------------------------------- */
function roundedRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

const CODE_LINES = [
  [
    ['import', 'kw'],
    [' { ', 'punct'],
    ['motion', 'var'],
    [' } ', 'punct'],
    ['from', 'kw'],
    [' "framer-motion"', 'str'],
    [';', 'punct'],
  ],
  [
    ['import', 'kw'],
    [' { ', 'punct'],
    ['Sparkles', 'var'],
    [' } ', 'punct'],
    ['from', 'kw'],
    [' "lucide-react"', 'str'],
    [';', 'punct'],
  ],
  [],
  [
    ['const', 'kw'],
    [' developer', 'var'],
    [' = ', 'punct'],
    ['{', 'punct'],
  ],
  [
    ['  name', 'prop'],
    [': ', 'punct'],
    ['"Rajvir Kaur"', 'str'],
    [',', 'punct'],
  ],
  [
    ['  role', 'prop'],
    [': ', 'punct'],
    ['"MERN Stack Developer"', 'str'],
    [',', 'punct'],
  ],
  [
    ['  stack', 'prop'],
    [': ', 'punct'],
    ['[', 'punct'],
    ['"React"', 'str'],
    [', ', 'punct'],
    ['"Node"', 'str'],
    [', ', 'punct'],
    ['"MongoDB"', 'str'],
    [']', 'punct'],
    [',', 'punct'],
  ],
  [
    ['  ai', 'prop'],
    [': ', 'punct'],
    ['[', 'punct'],
    ['"Python"', 'str'],
    [', ', 'punct'],
    ['"Generative AI"', 'str'],
    [']', 'punct'],
    [',', 'punct'],
  ],
  [
    ['  mindset', 'prop'],
    [': ', 'punct'],
    ['"always_learning"', 'str'],
    [',', 'punct'],
  ],
  [['};', 'punct']],
  [],
  [
    ['export', 'kw'],
    [' default', 'kw'],
    [' function', 'kw'],
    [' Portfolio', 'fn'],
    ['() {', 'punct'],
  ],
  [
    ['  return', 'kw'],
    [' <', 'punct'],
    ['Experience', 'fn'],
    [' magic', 'prop'],
    ['={', 'punct'],
    ['developer', 'var'],
    ['} />;', 'punct'],
  ],
  [['}', 'punct']],
];

const TOKEN_COLORS = {
  kw: '#C084FC',
  fn: '#60A5FA',
  str: '#86EFAC',
  punct: '#94A3B8',
  var: '#F8FAFC',
  prop: '#7DD3FC',
};

function createScreenTexture(theme, maxAnisotropy = 4) {
  const palette = PALETTES[theme] || PALETTES.dark;
  const width = 1024;
  const height = 640;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // Deep editor background with gentle colour washes.
  ctx.fillStyle = '#090E1F';
  ctx.fillRect(0, 0, width, height);
  const washOne = ctx.createRadialGradient(120, 40, 0, 120, 40, 560);
  washOne.addColorStop(0, 'rgba(139, 92, 246, 0.26)');
  washOne.addColorStop(1, 'rgba(139, 92, 246, 0)');
  ctx.fillStyle = washOne;
  ctx.fillRect(0, 0, width, height);
  const washTwo = ctx.createRadialGradient(width - 80, height - 20, 0, width - 80, height - 20, 560);
  washTwo.addColorStop(0, 'rgba(56, 189, 248, 0.18)');
  washTwo.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = washTwo;
  ctx.fillRect(0, 0, width, height);

  // Title bar
  ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
  ctx.fillRect(0, 0, width, 54);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.fillRect(0, 54, width, 1);
  const dots = ['#F472B6', '#FBBF24', '#34D399'];
  dots.forEach((color, index) => {
    ctx.beginPath();
    ctx.arc(30 + index * 22, 27, 6, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  });

  roundedRect(ctx, 102, 11, 148, 32, 9);
  ctx.fillStyle = 'rgba(167, 139, 250, 0.16)';
  ctx.fill();
  ctx.fillStyle = '#C4B5FD';
  ctx.font = '600 18px "JetBrains Mono", Consolas, "Courier New", monospace';
  ctx.textBaseline = 'middle';
  ctx.fillText('hero.jsx', 138, 28);
  ctx.beginPath();
  ctx.arc(120, 27, 4, 0, Math.PI * 2);
  ctx.fillStyle = '#38BDF8';
  ctx.fill();

  ctx.fillStyle = '#64748B';
  ctx.font = '500 17px "JetBrains Mono", Consolas, "Courier New", monospace';
  ctx.textAlign = 'right';
  ctx.fillText('rajvir / portfolio', width - 26, 28);
  ctx.textAlign = 'left';

  // Code lines
  const startY = 92;
  const lineHeight = 31.5;
  const fontSize = 21;
  ctx.font = `500 ${fontSize}px "JetBrains Mono", Consolas, "Courier New", monospace`;
  ctx.textBaseline = 'middle';

  const highlightIndex = 12;
  CODE_LINES.forEach((tokens, lineIndex) => {
    const y = startY + lineIndex * lineHeight;
    if (lineIndex === highlightIndex) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.075)';
      ctx.fillRect(50, y - 15, width - 70, 30);
      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(50, y - 15, 2, 30);
    }

    ctx.fillStyle = lineIndex === highlightIndex ? '#7DD3FC' : '#475569';
    ctx.font = '500 18px "JetBrains Mono", Consolas, "Courier New", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(String(lineIndex + 1).padStart(2, ' '), 44, y);
    ctx.textAlign = 'left';

    ctx.font = `500 ${fontSize}px "JetBrains Mono", Consolas, "Courier New", monospace`;
    let x = 66;
    tokens.forEach(([text, kind]) => {
      ctx.fillStyle = TOKEN_COLORS[kind] || '#E2E8F0';
      ctx.fillText(text, x, y);
      x += ctx.measureText(text).width;
    });

    if (lineIndex === highlightIndex) {
      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(x + 4, y - 11, 9, 22);
    }
  });

  // Integrated terminal strip
  const terminalY = 548;
  ctx.fillStyle = 'rgba(5, 8, 20, 0.72)';
  ctx.fillRect(0, terminalY, width, height - terminalY);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.fillRect(0, terminalY, width, 1);
  ctx.font = '500 18px "JetBrains Mono", Consolas, "Courier New", monospace';
  ctx.fillStyle = '#34D399';
  ctx.fillText('✓', 28, terminalY + 34);
  ctx.fillStyle = '#A7F3D0';
  ctx.fillText('portfolio compiled successfully', 56, terminalY + 34);
  ctx.fillStyle = '#64748B';
  ctx.textAlign = 'right';
  ctx.fillText('localhost:5173', width - 28, terminalY + 34);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#475569';
  ctx.font = '500 16px "JetBrains Mono", Consolas, "Courier New", monospace';
  ctx.fillText('▲ ready in 420 ms', 28, terminalY + 62);

  // Subtle inner border
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, width - 2, height - 2);

  // Theme-aware edge tint so the screen feels part of either palette.
  const edge = ctx.createLinearGradient(0, 0, width, height);
  edge.addColorStop(0, theme === 'light' ? 'rgba(109, 74, 255, 0.16)' : 'rgba(167, 139, 250, 0.10)');
  edge.addColorStop(1, theme === 'light' ? 'rgba(14, 165, 233, 0.10)' : 'rgba(56, 189, 248, 0.08)');
  ctx.fillStyle = edge;
  ctx.fillRect(0, 0, width, height);

  // Top sheen
  const sheen = ctx.createLinearGradient(0, 0, width, height * 0.6);
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0.10)');
  sheen.addColorStop(0.35, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, width, height);

  // keep palette referenced for future theme-specific variants
  void palette;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(maxAnisotropy, 8);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.needsUpdate = true;
  return texture;
}

function createBadgeTexture(label, color, theme) {
  const palette = PALETTES[theme] || PALETTES.dark;
  const width = 512;
  const height = 192;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // soft glow + glass pill
  ctx.save();
  ctx.shadowColor = color;
  ctx.shadowBlur = 30;
  roundedRect(ctx, 22, 28, 468, 136, 68);
  ctx.fillStyle = palette.badgeBg;
  ctx.fill();
  ctx.restore();

  const border = ctx.createLinearGradient(22, 28, 490, 164);
  border.addColorStop(0, color);
  border.addColorStop(0.5, palette.badgeBorder);
  border.addColorStop(1, palette.badgeBorder);
  roundedRect(ctx, 22, 28, 468, 136, 68);
  ctx.strokeStyle = border;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  const sheen = ctx.createLinearGradient(0, 28, 0, 110);
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0.14)');
  sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
  roundedRect(ctx, 24, 30, 464, 132, 66);
  ctx.fillStyle = sheen;
  ctx.fill();

  ctx.font = '700 56px Manrope, "Segoe UI", Arial, sans-serif';
  ctx.textBaseline = 'middle';
  const textWidth = ctx.measureText(label).width;
  const dotRadius = 11;
  const gap = 20;
  const groupWidth = dotRadius * 2 + gap + textWidth;
  const startX = (width - groupWidth) / 2;
  const centerY = height / 2 + 2;

  ctx.save();
  ctx.shadowColor = color;
  ctx.shadowBlur = 18;
  ctx.beginPath();
  ctx.arc(startX + dotRadius, centerY, dotRadius, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = palette.badgeText;
  ctx.fillText(label, startX + dotRadius * 2 + gap, centerY + 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.needsUpdate = true;
  return texture;
}

function createGlowTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
  gradient.addColorStop(0.28, 'rgba(255, 255, 255, 0.42)');
  gradient.addColorStop(0.6, 'rgba(255, 255, 255, 0.11)');
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/* -------------------------------------------------------------------------- */
/*  Laptop                                                                     */
/* -------------------------------------------------------------------------- */
const KEY_ROWS = [
  Array.from({ length: 11 }, (_, index) => ({ x: -1.75 + index * 0.35, z: 0.2, w: 0.27 })),
  Array.from({ length: 11 }, (_, index) => ({ x: -1.75 + index * 0.35, z: 0.48, w: 0.27 })),
  Array.from({ length: 11 }, (_, index) => ({ x: -1.75 + index * 0.35, z: 0.76, w: 0.27 })),
  [
    { x: -1.75, z: 1.04, w: 0.4 },
    { x: -1.25, z: 1.04, w: 0.4 },
    { x: -0.7, z: 1.04, w: 0.54 },
    { x: 0.05, z: 1.04, w: 1.76, accent: true },
    { x: 1.1, z: 1.04, w: 0.3 },
    { x: 1.55, z: 1.04, w: 0.27 },
    { x: 1.86, z: 1.04, w: 0.27 },
  ],
];

function Laptop({ theme, screenTexture }) {
  const palette = PALETTES[theme];
  const isDark = theme === 'dark';

  return (
    <group rotation={[0.035, -0.22, 0.018]}>
      {/* Lid: glowing rim behind the aluminium-style shell */}
      <RoundedBox args={[4.34, 2.7, 0.12]} radius={0.13} smoothness={4} position={[0, 0.95, -0.035]}>
        <meshStandardMaterial
          color={palette.rim}
          emissive={palette.rim}
          emissiveIntensity={isDark ? 0.9 : 0.55}
          transparent
          opacity={isDark ? 0.42 : 0.34}
          roughness={0.3}
          metalness={0.4}
        />
      </RoundedBox>

      <RoundedBox args={[4.26, 2.62, 0.15]} radius={0.12} smoothness={5} position={[0, 0.95, 0]}>
        <meshStandardMaterial
          color={palette.screenBack}
          metalness={0.62}
          roughness={0.32}
        />
      </RoundedBox>

      {/* Display */}
      <mesh position={[0, 0.95, 0.079]}>
        <planeGeometry args={[4.02, 2.51]} />
        <meshBasicMaterial map={screenTexture} toneMapped={false} />
      </mesh>

      {/* Glass glare */}
      <mesh position={[0, 0.95, 0.082]}>
        <planeGeometry args={[4.02, 2.51]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.035}
          roughness={0.12}
          metalness={0}
          depthWrite={false}
        />
      </mesh>

      {/* Hinge */}
      <mesh position={[0, -0.37, 0.02]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.075, 0.075, 4.1, 24]} />
        <meshStandardMaterial color={palette.hinge} metalness={0.75} roughness={0.35} />
      </mesh>

      {/* Base */}
      <RoundedBox args={[4.62, 0.14, 1.78]} radius={0.06} smoothness={4} position={[0, -0.46, 0.73]}>
        <meshStandardMaterial color={palette.body} metalness={0.6} roughness={0.3} />
      </RoundedBox>
      <RoundedBox args={[4.66, 0.05, 0.07]} radius={0.02} smoothness={2} position={[0, -0.46, 1.63]}>
        <meshStandardMaterial
          color={palette.bodyEdge}
          metalness={0.7}
          roughness={0.28}
          emissive={palette.accent}
          emissiveIntensity={isDark ? 0.18 : 0.08}
        />
      </RoundedBox>

      {/* Keyboard deck */}
      <RoundedBox args={[4.06, 0.02, 1.18]} radius={0.035} smoothness={2} position={[0, -0.392, 0.62]}>
        <meshStandardMaterial color={palette.trackpad} metalness={0.4} roughness={0.5} />
      </RoundedBox>

      {KEY_ROWS.flat().map((key, index) => (
        <mesh key={index} position={[key.x, -0.368, key.z]}>
          <boxGeometry args={[key.w, 0.045, 0.2]} />
          <meshStandardMaterial
            color={key.accent ? palette.keyAccent : palette.key}
            metalness={key.accent ? 0.45 : 0.3}
            roughness={key.accent ? 0.34 : 0.46}
            emissive={key.accent ? palette.accent : palette.accent2}
            emissiveIntensity={key.accent ? (isDark ? 0.55 : 0.3) : isDark ? 0.06 : 0.02}
          />
        </mesh>
      ))}

      {/* Trackpad */}
      <RoundedBox args={[1.22, 0.022, 0.45]} radius={0.03} smoothness={3} position={[0, -0.378, 1.34]}>
        <meshStandardMaterial
          color={palette.trackpad}
          metalness={0.55}
          roughness={0.28}
          emissive={palette.accent}
          emissiveIntensity={isDark ? 0.08 : 0.02}
        />
      </RoundedBox>

      {/* Side ports */}
      <mesh position={[-2.315, -0.45, 0.55]}>
        <boxGeometry args={[0.02, 0.045, 0.2]} />
        <meshStandardMaterial color={palette.hinge} metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[2.315, -0.45, 0.75]}>
        <boxGeometry args={[0.02, 0.045, 0.13]} />
        <meshStandardMaterial color={palette.hinge} metalness={0.6} roughness={0.4} />
      </mesh>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*  Floating technology badge                                                  */
/* -------------------------------------------------------------------------- */
const BADGES = [
  { label: 'React', color: '#61DAFB', position: [-2.55, 1.62, 0.95], size: [1.42, 0.53], tilt: -0.05 },
  { label: 'Node.js', color: '#7ED957', position: [2.55, 1.74, 0.6], size: [1.5, 0.56], tilt: 0.045 },
  { label: 'MongoDB', color: '#4ADE80', position: [2.62, -0.2, 1.05], size: [1.62, 0.6], tilt: -0.035 },
  { label: 'Python', color: '#FACC15', position: [-2.6, 0.12, 0.85], size: [1.48, 0.55], tilt: 0.055 },
  { label: 'JavaScript', color: '#F7DF1E', position: [0.05, 2.26, 0.1], size: [1.86, 0.69], tilt: -0.025 },
];

function TechBadge({ texture, position, size, tilt, speed }) {
  return (
    <Float speed={speed} rotationIntensity={0.25} floatIntensity={0.55} floatingRange={[-0.09, 0.11]}>
      <Billboard position={position} follow>
        <mesh rotation={[0, 0, tilt]}>
          <planeGeometry args={size} />
          <meshBasicMaterial map={texture} transparent toneMapped={false} depthWrite={false} />
        </mesh>
      </Billboard>
    </Float>
  );
}

/* -------------------------------------------------------------------------- */
/*  Scene content                                                              */
/* -------------------------------------------------------------------------- */
function SceneContent({ theme }) {
  const palette = PALETTES[theme];
  const isDark = theme === 'dark';
  const { viewport, gl } = useThree();
  const parallaxRef = useRef(null);
  const ringOneRef = useRef(null);
  const ringTwoRef = useRef(null);
  const knotRef = useRef(null);
  const gemRef = useRef(null);

  const maxAnisotropy = useMemo(() => gl.capabilities.getMaxAnisotropy(), [gl]);

  const screenTexture = useMemo(
    () => createScreenTexture(theme, maxAnisotropy),
    [theme, maxAnisotropy],
  );
  const glowTexture = useMemo(() => createGlowTexture(), []);
  const badgeTextures = useMemo(
    () => BADGES.map((badge) => createBadgeTexture(badge.label, badge.color, theme)),
    [theme],
  );

  useEffect(() => () => screenTexture.dispose(), [screenTexture]);
  useEffect(() => () => glowTexture.dispose(), [glowTexture]);
  useEffect(() => () => badgeTextures.forEach((texture) => texture.dispose()), [badgeTextures]);

  // Fit the scene to narrower visual columns (e.g. 1024px laptops).
  const sceneScale = Math.min(1, viewport.width / 6.55);

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05);

    if (parallaxRef.current) {
      const targetY = state.pointer.x * 0.2;
      const targetX = -state.pointer.y * 0.085;
      parallaxRef.current.rotation.y = THREE.MathUtils.damp(
        parallaxRef.current.rotation.y,
        targetY,
        2.4,
        clampedDelta,
      );
      parallaxRef.current.rotation.x = THREE.MathUtils.damp(
        parallaxRef.current.rotation.x,
        targetX,
        2.4,
        clampedDelta,
      );
    }

    if (ringOneRef.current) ringOneRef.current.rotation.z += clampedDelta * 0.085;
    if (ringTwoRef.current) ringTwoRef.current.rotation.z -= clampedDelta * 0.11;
    if (knotRef.current) {
      knotRef.current.rotation.x += clampedDelta * 0.22;
      knotRef.current.rotation.y += clampedDelta * 0.28;
    }
    if (gemRef.current) {
      gemRef.current.rotation.x -= clampedDelta * 0.18;
      gemRef.current.rotation.y += clampedDelta * 0.24;
    }
  });

  return (
    <>
      <ambientLight intensity={isDark ? 0.75 : 1.05} />
      <hemisphereLight
        args={[isDark ? '#BFD3FF' : '#FFFFFF', isDark ? '#1B1640' : '#C7D2FE', isDark ? 0.65 : 0.85]}
      />
      <directionalLight position={[4.5, 6.5, 7.5]} intensity={isDark ? 2.1 : 2.4} color="#FFFFFF" />
      <directionalLight position={[-5.5, 2.5, 4.5]} intensity={isDark ? 0.9 : 1.0} color={palette.accent} />
      <pointLight position={[0, 2.4, -3.2]} intensity={isDark ? 55 : 38} color={palette.accent2} distance={14} />
      <pointLight position={[-3.2, -1.6, 3.0]} intensity={isDark ? 28 : 20} color={palette.highlight} distance={12} />

      <group ref={parallaxRef} position={[0, -0.18, 0]} scale={sceneScale}>
        {/* Soft light blooms */}
        <sprite position={[-1.5, 1.25, -2.2]} scale={[6.8, 6.8, 1]}>
          <spriteMaterial
            map={glowTexture}
            color={palette.accent}
            transparent
            opacity={palette.glowOpacity}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
        <sprite position={[2.2, -0.55, -2.4]} scale={[5.6, 5.6, 1]}>
          <spriteMaterial
            map={glowTexture}
            color={palette.accent2}
            transparent
            opacity={palette.glowOpacity * 0.72}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
        <sprite position={[0.9, -1.45, -1.9]} scale={[4.2, 4.2, 1]}>
          <spriteMaterial
            map={glowTexture}
            color={palette.highlight}
            transparent
            opacity={palette.glowOpacity * 0.42}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>

        {/* Orbit rings */}
        <group ref={ringOneRef} rotation={[1.22, 0.05, 0.14]}>
          <mesh position={[0, 0.1, 0]}>
            <torusGeometry args={[3.05, 0.011, 12, 160]} />
            <meshBasicMaterial
              color={palette.accent}
              transparent
              opacity={isDark ? 0.55 : 0.38}
              toneMapped={false}
            />
          </mesh>
          <mesh position={[2.78, 1.3, 0]}>
            <sphereGeometry args={[0.065, 16, 16]} />
            <meshBasicMaterial color={palette.accent2} toneMapped={false} />
          </mesh>
        </group>
        <group ref={ringTwoRef} rotation={[1.08, -0.35, -0.34]}>
          <mesh position={[0, -0.15, 0]}>
            <torusGeometry args={[2.58, 0.008, 10, 140]} />
            <meshBasicMaterial
              color={palette.accent2}
              transparent
              opacity={isDark ? 0.42 : 0.3}
              toneMapped={false}
            />
          </mesh>
          <mesh position={[-2.4, -0.9, 0]}>
            <sphereGeometry args={[0.05, 14, 14]} />
            <meshBasicMaterial color={palette.highlight} toneMapped={false} />
          </mesh>
        </group>

        {/* Central floating laptop */}
        <Float speed={1.35} rotationIntensity={0.16} floatIntensity={0.42} floatingRange={[-0.07, 0.09]}>
          <Laptop theme={theme} screenTexture={screenTexture} />
        </Float>

        {/* Floating technology badges */}
        {BADGES.map((badge, index) => (
          <TechBadge
            key={badge.label}
            texture={badgeTextures[index]}
            position={badge.position}
            size={badge.size}
            tilt={badge.tilt}
            speed={1.4 + index * 0.13}
          />
        ))}

        {/* Rotating geometry accents */}
        <mesh ref={knotRef} position={[-2.62, 2.08, -1.55]} rotation={[0.5, 0.2, 0.4]}>
          <torusKnotGeometry args={[0.3, 0.075, 96, 14, 2, 3]} />
          <meshStandardMaterial
            color={palette.accent}
            emissive={palette.accent}
            emissiveIntensity={isDark ? 0.75 : 0.45}
            metalness={0.65}
            roughness={0.24}
          />
        </mesh>

        <mesh ref={gemRef} position={[2.58, -1.42, -1.45]} rotation={[0.4, 0.5, 0.2]}>
          <icosahedronGeometry args={[0.34, 0]} />
          <meshStandardMaterial
            color={palette.accent2}
            emissive={palette.accent2}
            emissiveIntensity={isDark ? 0.5 : 0.3}
            metalness={0.5}
            roughness={0.22}
            wireframe
          />
        </mesh>
        <mesh position={[-2.85, -1.15, -1.2]} rotation={[0.6, 0.4, 0.1]}>
          <octahedronGeometry args={[0.17, 0]} />
          <meshStandardMaterial
            color={palette.highlight}
            emissive={palette.highlight}
            emissiveIntensity={isDark ? 0.7 : 0.4}
            metalness={0.55}
            roughness={0.2}
          />
        </mesh>

        {/* Twinkling particles */}
        <Sparkles
          count={46}
          scale={[7.2, 5.2, 4.4]}
          size={2.6}
          speed={0.22}
          opacity={palette.sparkleOpacity}
          color={palette.accent2}
          noise={0.8}
        />
        <Sparkles
          count={34}
          scale={[6.6, 4.8, 4]}
          size={2.2}
          speed={0.18}
          opacity={palette.sparkleOpacity * 0.85}
          color={palette.accent}
          noise={0.7}
        />

        <ContactShadows
          position={[0, -1.72, 0]}
          opacity={palette.shadowOpacity}
          scale={8.4}
          blur={2.7}
          far={4.4}
          resolution={512}
          frames={1}
          color={palette.shadow}
        />
      </group>
    </>
  );
}

/**
 * Lazy-loaded WebGL hero. Kept as the default export of its own chunk so the
 * three.js bundle only downloads on capable desktop devices.
 */
export default function HeroScene({ theme = 'dark' }) {
  const handleCreated = ({ gl }) => {
    gl.setClearColor(0x000000, 0);
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.06;
  };

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.35, 9.8], fov: 35, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={handleCreated}
      style={{ background: 'transparent', width: '100%', height: '100%' }}
      aria-label="Interactive 3D illustration of a floating laptop displaying code, surrounded by React, Node.js, MongoDB, Python and JavaScript badges."
      role="img"
    >
      <SceneContent theme={theme} />
    </Canvas>
  );
}
