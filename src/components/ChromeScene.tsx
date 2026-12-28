import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, MeshDistortMaterial } from '@react-three/drei';
import { useReducedMotion } from 'framer-motion';
import * as THREE from 'three';

class SceneErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <ChromeFallback staticMode /> : this.props.children;
  }
}

function ChromeFallback({ staticMode = false }: { staticMode?: boolean }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
      <div
        className={`relative aspect-square w-[68%] max-w-[420px] rounded-full ${staticMode ? '' : 'animate-pulse'}`}
        style={{
          background:
            'radial-gradient(circle at 30% 24%, #ffffff 0%, #e5e7eb 14%, #6b7280 30%, #18181b 46%, #cbd5e1 62%, #4b5563 76%, #f8fafc 92%)',
          boxShadow:
            'inset -28px -30px 60px rgba(0,0,0,.7), inset 20px 16px 40px rgba(255,255,255,.55), 0 40px 120px -20px rgba(203,213,225,.28)',
        }}
      />
    </div>
  );
}

function LiquidChrome({ mobile }: { mobile: boolean }) {
  const group = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const reduce = useReducedMotion();

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame((state, delta) => {
    const damp = Math.min(1, delta * 3.2);
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, mouse.current.x * 0.42, damp);
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -mouse.current.y * 0.3, damp);
      group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, mouse.current.x * 0.12, damp);
    }
    if (ringA.current && !reduce) ringA.current.rotation.z += delta * 0.16;
    if (ringB.current && !reduce) ringB.current.rotation.x += delta * 0.11;
    void state;
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#ffffff" />
      <group ref={group}>
        <Float speed={reduce ? 0 : 1.6} rotationIntensity={reduce ? 0 : 0.35} floatIntensity={reduce ? 0 : 0.45}>
          <mesh castShadow>
            <icosahedronGeometry args={[1.38, mobile ? 16 : 24]} />
            <MeshDistortMaterial
              color="#e6e9ef"
              metalness={1}
              roughness={0.08}
              distort={reduce ? 0.12 : 0.34}
              speed={reduce ? 0 : 1.5}
            />
          </mesh>
          <mesh ref={ringA} rotation={[Math.PI / 2.4, 0.35, 0]}>
            <torusGeometry args={[2.02, 0.018, 12, 160]} />
            <meshStandardMaterial color="#f8fafc" metalness={1} roughness={0.14} />
          </mesh>
          <mesh ref={ringB} rotation={[0.4, 1.1, 0.6]}>
            <torusGeometry args={[2.32, 0.012, 10, 180]} />
            <meshStandardMaterial color="#94a3b8" metalness={1} roughness={0.2} />
          </mesh>
          <mesh position={[1.95, 1.05, 0.4]}>
            <sphereGeometry args={[0.14, 32, 32]} />
            <meshStandardMaterial color="#ffffff" metalness={1} roughness={0.06} />
          </mesh>
          <mesh position={[-1.85, -1.2, 0.6]}>
            <sphereGeometry args={[0.09, 24, 24]} />
            <meshStandardMaterial color="#cbd5e1" metalness={1} roughness={0.12} />
          </mesh>
        </Float>
      </group>
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={4.5} color="#ffffff" scale={[6, 1.2, 1]} position={[-3, 4, 4]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={3.5} color="#dbe2ee" scale={[5, 1, 1]} position={[4, -1, 3]} rotation={[0, -Math.PI / 2, 0]} />
        <Lightformer form="ring" intensity={5} color="#ffffff" scale={3.5} position={[0, 5, -3]} />
        <Lightformer form="rect" intensity={2.5} color="#94a3b8" scale={[8, 1.6, 1]} position={[0, -4, -2]} rotation={[Math.PI / 2, 0, 0]} />
        <Lightformer form="rect" intensity={3} color="#f8fafc" scale={[1.2, 5, 1]} position={[-4, 0, -2]} rotation={[0, Math.PI / 2, 0]} />
      </Environment>
    </>
  );
}

export default function ChromeScene({ mobile = false, active = true }: { mobile?: boolean; active?: boolean }) {
  const [ready, setReady] = useState(false);
  return (
    <div className="absolute inset-0">
      <ChromeFallback />
      <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}>
        <SceneErrorBoundary>
          <Canvas
            dpr={mobile ? [1, 1.5] : [1, 2]}
            camera={{ position: [0, 0, 5.4], fov: 40 }}
            frameloop={active ? 'always' : 'never'}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            style={{ background: 'transparent' }}
            onCreated={({ gl }) => {
              gl.toneMapping = THREE.ACESFilmicToneMapping;
              gl.toneMappingExposure = 1.08;
              setReady(true);
            }}
          >
            <Suspense fallback={null}>
              <LiquidChrome mobile={mobile} />
            </Suspense>
          </Canvas>
        </SceneErrorBoundary>
      </div>
    </div>
  );
}
