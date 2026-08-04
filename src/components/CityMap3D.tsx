import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import * as THREE from 'three';
import { useSimStore } from '../store/simulationStore';
import { riskPoints } from '../data/mockData';

// ─── Building block ─────────────────────────────────────────────────────────
function Building({ x, z, h, w }: { x: number; z: number; h: number; w: number }) {
  return (
    <mesh position={[x, h / 2, z]} castShadow>
      <boxGeometry args={[w, h, w]} />
      <meshStandardMaterial
        color="#0a1628"
        emissive="#0a2040"
        emissiveIntensity={0.3}
        metalness={0.8}
        roughness={0.4}
      />
    </mesh>
  );
}

// ─── Risk point beacon ───────────────────────────────────────────────────────
function RiskBeacon({ x, z, active, label }: { x: number; z: number; active: boolean; label: string }) {
  const ringRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!active) return;
    if (ringRef.current) {
      ringRef.current.scale.x += delta * 1.2;
      ringRef.current.scale.z += delta * 1.2;
      if (ringRef.current.scale.x > 3) {
        ringRef.current.scale.set(0.3, 1, 0.3);
        (ringRef.current.material as THREE.MeshStandardMaterial).opacity = 0.8;
      }
      const mat = ringRef.current.material as THREE.MeshStandardMaterial;
      mat.opacity = Math.max(0, mat.opacity - delta * 0.8);
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 2;
    }
  });

  return (
    <group position={[x, 0, z]}>
      {/* Ground disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <circleGeometry args={[0.18, 16]} />
        <meshStandardMaterial
          color={active ? '#ff3b3b' : '#1e3a5f'}
          emissive={active ? '#ff0000' : '#0a1628'}
          emissiveIntensity={active ? 1.2 : 0.2}
          transparent opacity={active ? 0.9 : 0.5}
        />
      </mesh>

      {/* Ripple ring */}
      {active && (
        <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
          <ringGeometry args={[0.15, 0.22, 16]} />
          <meshStandardMaterial
            color="#ff3b3b"
            emissive="#ff0000"
            emissiveIntensity={1}
            transparent opacity={0.8}
          />
        </mesh>
      )}

      {/* Vertical beam */}
      {active && (
        <mesh position={[0, 0.6, 0]} ref={coreRef}>
          <cylinderGeometry args={[0.02, 0.05, 1.2, 6]} />
          <meshStandardMaterial
            color="#ff3b3b"
            emissive="#ff2020"
            emissiveIntensity={2}
            transparent opacity={0.7}
          />
        </mesh>
      )}

      {/* Label */}
      {active && (
        <Text
          position={[0, 1.5, 0]}
          fontSize={0.12}
          color="#ff8888"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.01}
          outlineColor="#000"
        >
          {label}
        </Text>
      )}
    </group>
  );
}

// ─── Road grid ──────────────────────────────────────────────────────────────
function Roads() {
  const roads = useMemo(() => {
    const items = [];
    for (let i = -4; i <= 4; i++) {
      items.push({ axis: 'x', pos: i * 0.6 });
      items.push({ axis: 'z', pos: i * 0.6 });
    }
    return items;
  }, []);

  return (
    <>
      {roads.map((r, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, r.axis === 'z' ? Math.PI / 2 : 0]} position={[r.axis === 'x' ? r.pos : 0, 0.01, r.axis === 'z' ? r.pos : 0]}>
          <planeGeometry args={[0.04, 12]} />
          <meshStandardMaterial color="#0d1e36" emissive="#0a2040" emissiveIntensity={0.5} />
        </mesh>
      ))}
    </>
  );
}

// ─── City scene ─────────────────────────────────────────────────────────────
function CityScene() {
  const { activePoints } = useSimStore();
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.06;
    }
  });

  // Procedural buildings
  const buildings = useMemo(() => {
    const arr = [];
    const rng = (seed: number) => {
      let s = seed;
      return () => { s = (s * 16807 + 0) % 2147483647; return (s - 1) / 2147483646; };
    };
    const rand = rng(42);
    for (let bx = -4; bx <= 4; bx++) {
      for (let bz = -4; bz <= 4; bz++) {
        if (Math.abs(bx) < 0.5 && Math.abs(bz) < 0.5) continue;
        const skip = rand() > 0.65;
        if (skip) continue;
        const h = 0.15 + rand() * 0.8;
        const w = 0.18 + rand() * 0.2;
        arr.push({ x: bx * 0.6 + (rand() - 0.5) * 0.25, z: bz * 0.6 + (rand() - 0.5) * 0.25, h, w });
      }
    }
    return arr;
  }, []);

  return (
    <group ref={groupRef}>
      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#030a18" />
      </mesh>

      {/* Grid overlay */}
      <gridHelper args={[12, 24, '#0d2040', '#0a1830']} position={[0, 0.005, 0]} />

      <Roads />

      {/* Buildings */}
      {buildings.map((b, i) => (
        <Building key={i} {...b} />
      ))}

      {/* Risk points */}
      {riskPoints.map(rp => {
        const nx = rp.x * 5;
        const nz = rp.z * 5;
        const active = activePoints.includes(rp.id);
        return (
          <RiskBeacon key={rp.id} x={nx} z={nz} active={active} label={rp.district} />
        );
      })}

      {/* Uludağ mountain hint */}
      <mesh position={[0, 0.3, -5.5]}>
        <coneGeometry args={[1.5, 1.2, 8]} />
        <meshStandardMaterial color="#060f20" emissive="#0a1828" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[-0.8, 0.15, -5.2]}>
        <coneGeometry args={[0.9, 0.7, 8]} />
        <meshStandardMaterial color="#060f20" emissive="#0a1828" emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

// ─── Main component ──────────────────────────────────────────────────────────
export default function CityMap3D() {
  const { isSimulating, activePoints } = useSimStore();

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {/* Overlay info */}
      <div style={{
        position: 'absolute', top: 10, left: 10, zIndex: 10,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 10, color: '#3d5a7a',
        display: 'flex', flexDirection: 'column', gap: 3,
        pointerEvents: 'none',
      }}>
        <span>BURSA 3D HARİTASI</span>
        <span>RİSK NOKTASI: {activePoints.length}/23</span>
        <span>{isSimulating ? '⚠️ SİMÜLASYON MOD' : '● NORMAL DURUM'}</span>
      </div>

      {/* 3D compass rose */}
      <div style={{
        position: 'absolute', bottom: 12, right: 12, zIndex: 10,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 9, color: '#3d5a7a',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1,
        pointerEvents: 'none',
      }}>
        <span style={{ color: '#00d4ff' }}>K</span>
        <span>↑</span>
        <span>3D · Sürükle</span>
      </div>

      <Canvas
        camera={{ position: [6, 5, 6], fov: 45 }}
        shadows
        style={{ background: 'transparent' }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.2} />
        <pointLight position={[0, 8, 0]} intensity={0.5} color="#0080ff" />
        <pointLight position={[-4, 4, -4]} intensity={0.3} color="#00d4ff" />
        {isSimulating && activePoints.length > 0 && (
          <pointLight position={[0, 3, 0]} intensity={1.5} color="#ff3b3b" distance={8} />
        )}

        <CityScene />

        <OrbitControls
          enablePan={false}
          minDistance={4}
          maxDistance={14}
          maxPolarAngle={Math.PI / 2.1}
          autoRotate={false}
        />
      </Canvas>
    </div>
  );
}