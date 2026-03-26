import { OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { ChevronDown, Zap } from "lucide-react";
import { motion } from "motion/react";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

function TorusKnot() {
  const ref = useRef<THREE.Mesh | null>(null);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.25;
      ref.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <mesh ref={ref}>
      <torusKnotGeometry args={[1.2, 0.38, 180, 20, 2, 3]} />
      <meshStandardMaterial
        color="#00ff88"
        emissive="#00ff88"
        emissiveIntensity={0.45}
        metalness={0.9}
        roughness={0.1}
      />
    </mesh>
  );
}

function PlatformRing() {
  const ref = useRef<THREE.Mesh | null>(null);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.z += delta * 0.2;
    }
  });

  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.2, 0]}>
      <torusGeometry args={[2.4, 0.04, 8, 128]} />
      <meshStandardMaterial
        color="#00ff88"
        emissive="#00ff88"
        emissiveIntensity={1.2}
        metalness={1}
        roughness={0}
      />
    </mesh>
  );
}

function Particles() {
  const pointsRef = useRef<THREE.Points | null>(null);

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const count = 700;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 35;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 25;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
      const isGreen = Math.random() > 0.6;
      if (isGreen) {
        colors[i * 3] = 0;
        colors[i * 3 + 1] = 1;
        colors[i * 3 + 2] = 0.53;
      } else {
        const v = 0.6 + Math.random() * 0.4;
        colors[i * 3] = v;
        colors[i * 3 + 1] = v;
        colors[i * 3 + 2] = v;
      }
    }
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return g;
  }, []);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.02;
      pointsRef.current.rotation.x += delta * 0.005;
    }
  });

  return (
    <points ref={pointsRef} geometry={geo}>
      <pointsMaterial
        size={0.07}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.8}
      />
    </points>
  );
}

function Scene() {
  return (
    <>
      <ambientLight color="#00ff88" intensity={0.2} />
      <pointLight color="#00ff88" intensity={4} position={[3, 3, 3]} />
      <pointLight color="#ffffff" intensity={1.5} position={[-4, 2, 2]} />
      <pointLight color="#00ff44" intensity={2} position={[0, -2, 4]} />
      <TorusKnot />
      <PlatformRing />
      <Particles />
      <OrbitControls
        autoRotate
        autoRotateSpeed={0.6}
        enableZoom={false}
        enablePan={false}
        maxPolarAngle={Math.PI / 1.8}
        minPolarAngle={Math.PI / 3}
      />
    </>
  );
}

interface Hero3DProps {
  onScrollToProducts: () => void;
}

export default function Hero3D({ onScrollToProducts }: Hero3DProps) {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        height: "100vh",
        background:
          "linear-gradient(135deg, #000000 0%, #07161b 40%, #0b0f12 70%, #000000 100%)",
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        style={{ position: "absolute", inset: 0 }}
        gl={{ antialias: true, alpha: false }}
        onCreated={({ gl }) => {
          gl.setClearColor(new THREE.Color("#000000"), 1);
        }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{ paddingTop: "64px" }}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center">
          <div className="flex items-center justify-between w-full">
            {/* Left: Hero text */}
            <motion.div
              className="pointer-events-auto max-w-md z-10"
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="mb-3">
                <span
                  className="text-xs font-bold tracking-widest px-3 py-1 rounded-full"
                  style={{ border: "1px solid #00ff8855", color: "#00ff88" }}
                >
                  \u26a1 PREMIUM SUPPLEMENTS
                </span>
              </div>
              <h1
                className="font-black leading-none mb-4"
                style={{ fontSize: "clamp(2.8rem, 6vw, 5rem)" }}
              >
                <span className="text-white uppercase block">FUEL YOUR</span>
                <span
                  className="uppercase block glow-text"
                  style={{ color: "#00ff88", fontStyle: "italic" }}
                >
                  PRIME
                </span>
                <span className="text-white uppercase block">POTENTIAL</span>
              </h1>
              <p
                className="text-sm leading-relaxed mb-6 max-w-sm"
                style={{ color: "#a7b0b6" }}
              >
                Science-backed supplements engineered for elite performance.
                Push beyond limits with BodyPrime's premium nutrition stack.
              </p>
              <div className="flex items-center gap-4">
                <motion.button
                  type="button"
                  onClick={onScrollToProducts}
                  className="btn-green flex items-center gap-2 px-6 py-3 text-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  data-ocid="hero.explore.primary_button"
                >
                  <Zap size={16} />
                  EXPLORE SUPPS
                </motion.button>
                <button
                  type="button"
                  className="btn-outline-green flex items-center gap-2 px-5 py-3 text-sm"
                  onClick={onScrollToProducts}
                  data-ocid="hero.products.secondary_button"
                >
                  VIEW ALL
                </button>
              </div>
              <div className="flex gap-6 mt-8">
                {[
                  { val: "50K+", label: "Athletes" },
                  { val: "100%", label: "Natural" },
                  { val: "5\u2605", label: "Rated" },
                ].map((s) => (
                  <div key={s.label}>
                    <div
                      className="font-black text-lg"
                      style={{ color: "#00ff88" }}
                    >
                      {s.val}
                    </div>
                    <div className="text-xs" style={{ color: "#a7b0b6" }}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="hidden lg:block flex-1" />

            {/* Right: Circular badge */}
            <motion.div
              className="pointer-events-auto hidden lg:flex flex-col items-center"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <button
                type="button"
                onClick={onScrollToProducts}
                className="relative w-32 h-32 rounded-full flex items-center justify-center text-center cursor-pointer"
                style={{
                  border: "2px dashed #00ff8866",
                  animation: "spin-slow 20s linear infinite",
                }}
                data-ocid="hero.badge.button"
              >
                <div
                  className="absolute inset-4 rounded-full flex items-center justify-center"
                  style={{ border: "1px solid #00ff8833" }}
                >
                  <div className="text-center">
                    <div
                      className="font-black text-xs leading-tight"
                      style={{ color: "#00ff88" }}
                    >
                      EXPLORE
                    </div>
                    <div className="font-black text-xs leading-tight text-white">
                      BEST
                    </div>
                    <div className="font-black text-xs leading-tight text-white">
                      SELLERS
                    </div>
                  </div>
                </div>
              </button>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.button
          type="button"
          onClick={onScrollToProducts}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 pointer-events-auto flex flex-col items-center gap-1"
          style={{ color: "#00ff8888" }}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
          data-ocid="hero.scroll.button"
        >
          <span className="text-xs font-semibold tracking-widest">SCROLL</span>
          <ChevronDown size={16} />
        </motion.button>
      </div>
    </section>
  );
}
