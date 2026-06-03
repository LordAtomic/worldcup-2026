'use client';

import { useRef, useEffect, Suspense, useState, useCallback, Component, ReactNode } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls } from '@react-three/drei';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import * as THREE from 'three';

// ─── PBR texture application ────────────────────────────────────────────────

function applyTextures(fbx: THREE.Group) {
  const tl  = new THREE.TextureLoader();
  const B   = '/trophy/textures-opt';

  const bodyTex = {
    map:          tl.load(`${B}/wctrophy_body_BaseColor.webp`),
    normalMap:    tl.load(`${B}/wctrophy_body_Normal.webp`),
    roughnessMap: tl.load(`${B}/wctrophy_body_Roughness.webp`),
    metalnessMap: tl.load(`${B}/wctrophy_body_Metallic.webp`),
  };
  const globeTex = {
    map:          tl.load(`${B}/wctrophy_globe_BaseColor.webp`),
    normalMap:    tl.load(`${B}/wctrophy_globe_Normal.webp`),
    roughnessMap: tl.load(`${B}/wctrophy_globe_Roughness.webp`),
  };
  bodyTex.map.colorSpace  = THREE.SRGBColorSpace;
  globeTex.map.colorSpace = THREE.SRGBColorSpace;

  const modelBox  = new THREE.Box3().setFromObject(fbx);
  const modelSize = modelBox.getSize(new THREE.Vector3());

  fbx.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return;
    const bb   = new THREE.Box3().setFromObject(child);
    const sz   = bb.getSize(new THREE.Vector3());
    const ctr  = bb.getCenter(new THREE.Vector3());
    const maxD = Math.max(sz.x, sz.y, sz.z);
    const minD = Math.min(sz.x, sz.y, sz.z);
    const sphericity  = maxD > 0 ? minD / maxD : 0;
    const relativeTop = modelSize.y > 0 ? (ctr.y - modelBox.min.y) / modelSize.y : 0;
    const nmLow       = child.name.toLowerCase();
    const isGlobe     = (sphericity > 0.65 && relativeTop > 0.72) ||
                        nmLow.includes('globe') || nmLow.includes('world') ||
                        nmLow.includes('ball')  || nmLow.includes('sphere');

    child.material = new THREE.MeshStandardMaterial({
      ...(isGlobe ? globeTex : bodyTex),
      metalness:       isGlobe ? 0.4 : 0.92,
      roughness:       isGlobe ? 0.35 : 0.12,
      envMapIntensity: 2.2,
      side: THREE.FrontSide,
    });
    child.castShadow    = true;
    child.receiveShadow = false;
  });
}

// ─── Three.js mesh ──────────────────────────────────────────────────────────

function TrophyModel({ onLoaded }: { onLoaded: () => void }) {
  const fbx      = useLoader(FBXLoader, '/trophy/source/wctrophy_lowpoly.fbx');
  const groupRef = useRef<THREE.Group>(null!);
  const doneRef  = useRef(false);

  useEffect(() => {
    if (!fbx || doneRef.current) return;
    doneRef.current = true;
    applyTextures(fbx);
    const box   = new THREE.Box3().setFromObject(fbx);
    const size  = box.getSize(new THREE.Vector3());
    fbx.scale.setScalar(3.4 / Math.max(size.x, size.y, size.z));
    box.setFromObject(fbx);
    fbx.position.sub(box.getCenter(new THREE.Vector3()));
    onLoaded();
  }, [fbx, onLoaded]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y  = t * 0.38;
    groupRef.current.position.y  = Math.sin(t * 0.75) * 0.09;
  });

  return <group ref={groupRef}><primitive object={fbx} /></group>;
}

// ─── CSS trophy (always rendered; fades out once 3D is ready) ──────────────

function TrophyCSS({ fading }: { fading: boolean }) {
  return (
    <div style={{
      width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', position: 'relative',
      transition: 'opacity 0.6s ease', opacity: fading ? 0 : 1,
      pointerEvents: fading ? 'none' : 'auto',
    }}>
      <div style={{
        position: 'absolute', width: 220, height: 220, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(245,200,66,0.18) 0%, transparent 70%)',
        animation: 'trophyGlow 2.5s ease-in-out infinite',
      }} />
      <svg width="170" height="240" viewBox="0 0 160 220"
        style={{ filter: 'drop-shadow(0 0 28px rgba(245,200,66,0.55))' }}>
        {/* Globe */}
        <circle cx="80" cy="36" r="30" fill="url(#tGlobe)" />
        <ellipse cx="80" cy="36" rx="30" ry="11" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
        <line x1="80" y1="6" x2="80" y2="66" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
        {/* Cup body */}
        <path d="M28 66 Q22 108 50 132 Q65 146 80 146 Q95 146 110 132 Q138 108 132 66 Z" fill="url(#tCup)" />
        <ellipse cx="80" cy="66" rx="52" ry="11" fill="#f5c842" />
        {/* Handles */}
        <path d="M28 82 Q6 82 8 104 Q10 122 28 118" stroke="#f0bc30" strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d="M132 82 Q154 82 152 104 Q150 122 132 118" stroke="#f0bc30" strokeWidth="8" fill="none" strokeLinecap="round" />
        {/* Stem */}
        <path d="M64 146 Q62 178 58 192 L102 192 Q98 178 96 146 Z" fill="url(#tStem)" />
        {/* Base tiers */}
        <rect x="38" y="192" width="84" height="13" rx="4" fill="#d49010" />
        <rect x="28" y="202" width="104" height="14" rx="5" fill="#c07a08" />
        <defs>
          <linearGradient id="tCup" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#f9d84a" /><stop offset="55%" stopColor="#e8a00a" /><stop offset="100%" stopColor="#b86000" />
          </linearGradient>
          <linearGradient id="tStem" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#b86000" /><stop offset="50%" stopColor="#f5c842" /><stop offset="100%" stopColor="#b86000" />
          </linearGradient>
          <radialGradient id="tGlobe" cx="35%" cy="32%">
            <stop offset="0%" stopColor="#fffae0" /><stop offset="45%" stopColor="#f5c842" /><stop offset="100%" stopColor="#9a5c00" />
          </radialGradient>
        </defs>
      </svg>
      <style>{`
        @keyframes trophyGlow { 0%,100%{opacity:.7;transform:scale(1)} 50%{opacity:1;transform:scale(1.08)} }
      `}</style>
    </div>
  );
}

// ─── Error boundary ──────────────────────────────────────────────────────────

class WebGLBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { err: boolean }> {
  state = { err: false };
  static getDerivedStateFromError() { return { err: true }; }
  render() { return this.state.err ? this.props.fallback : this.props.children; }
}

// ─── Main export ─────────────────────────────────────────────────────────────

export default function Trophy3D({ height = 420 }: { height?: number }) {
  // 'ready' once the model is in; CSS placeholder fades out then.
  const [ready, setReady] = useState(false);
  const onLoaded = useCallback(() => setReady(true), []);

  return (
    <div style={{ position: 'relative', width: '100%', height }} aria-label="World Cup 2026 Trophy">

      {/* Gold glow ring underneath everything */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{ width: 280, height: 280, borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,200,66,0.12) 0%, transparent 70%)' }} />
      </div>

      {/* 3D canvas — ALWAYS mounted. If WebGL never initialises, the CSS
          placeholder above simply never fades, acting as a permanent fallback. */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <WebGLBoundary fallback={<TrophyCSS fading={false} />}>
          <Canvas
            camera={{ position: [0, 0.8, 4.8], fov: 40 }}
            style={{ background: 'transparent' }}
            gl={{ alpha: true, antialias: true, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: false }}
            dpr={[1, 1.75]}
            shadows={false}
            frameloop="always"
          >
            <ambientLight intensity={0.45} />
            <spotLight position={[3, 8, 5]}   intensity={55} color="#fff8e0" angle={0.4} penumbra={0.5} />
            <spotLight position={[-4, 5, -3]} intensity={20} color="#ffb830" angle={0.5} />
            <pointLight position={[0, 2, 2]}  intensity={7}  color="#f5c842" />
            <Suspense fallback={null}>
              <TrophyModel onLoaded={onLoaded} />
            </Suspense>
            {/* Procedural environment — renders instantly, no remote HDR download */}
            <Environment resolution={64} frames={1}>
              <Lightformer form="rect" intensity={4} color="#fff4d6" position={[0, 3, 2]}  scale={[6, 4, 1]} />
              <Lightformer form="rect" intensity={2} color="#ffb830" position={[-4, 1, 1]} scale={[3, 4, 1]} />
              <Lightformer form="rect" intensity={2} color="#ffffff" position={[4, 1, 1]}  scale={[3, 4, 1]} />
              <Lightformer form="ring" intensity={3} color="#f5c842" position={[0, -2, 3]} scale={[4, 4, 1]} />
            </Environment>
            <OrbitControls enableZoom={false} enablePan={false}
              minPolarAngle={Math.PI * 0.22} maxPolarAngle={Math.PI * 0.68} />
          </Canvas>
        </WebGLBoundary>
      </div>

      {/* CSS trophy placeholder — on top, fades out once the model is ready.
          Stays fully visible if 3D never loads (slow / no WebGL). */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2,
        pointerEvents: ready ? 'none' : 'auto',
      }}>
        <TrophyCSS fading={ready} />
      </div>
    </div>
  );
}

// Kick off FBX download as soon as this module loads (before the Canvas mounts)
useLoader.preload(FBXLoader, '/trophy/source/wctrophy_lowpoly.fbx');
