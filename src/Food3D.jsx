import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';

function Burger() {
  return (
    <group>

      {/* Bottom Bun */}
      <mesh position={[0, -0.7, 0]}>
        <cylinderGeometry args={[1, 1, 0.35, 64]} />
        <meshStandardMaterial color="#bd762d" roughness={0.6} />
      </mesh>

      {/* Patty */}
      <mesh position={[0, -0.42, 0]}>
        <cylinderGeometry args={[1.08, 1.08, 0.3, 64]} />
        <meshStandardMaterial color="#402015" roughness={0.85} />
      </mesh>

      {/* Cheese */}
      <mesh position={[0, -0.19, 0]}>
        <cylinderGeometry args={[1.12, 1.12, 0.12, 64]} />
        <meshStandardMaterial color="#ffbd19" roughness={0.35} />
      </mesh>

      {/* Tomato */}
      <mesh position={[0, -0.08, 0]}>
        <cylinderGeometry args={[0.96, 0.96, 0.13, 64]} />
        <meshStandardMaterial color="#d92316" />
      </mesh>

      {/* Lettuce */}
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[1.08, 1.08, 0.12, 64]} />
        <meshStandardMaterial color="#58a832" roughness={0.8} />
      </mesh>

      {/* Top Bun */}
      <mesh position={[0, 0.32, 0]}>
        <sphereGeometry args={[1, 64, 64, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          color="#e6a34b"
          roughness={0.55}
        />
      </mesh>

      {/* Sesame Seeds */}
      {Array.from({ length: 18 }).map((_, i) => {
        const angle = i * 2.4;
        const radius = 0.65;

        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * radius,
              0.32 + Math.sin(i * 1.7) * 0.12,
              Math.sin(angle) * radius
            ]}
            rotation={[0.5, angle, 0.4]}
            scale={[0.09, 0.025, 0.035]}
          >
            <sphereGeometry args={[1, 12, 12]} />
            <meshStandardMaterial color="#fff0c5" />
          </mesh>
        );
      })}

    </group>
  );
}

export default function Food3D() {
  return (
    <Canvas camera={{ position: [3, 2, 4], fov: 45 }}>
      <ambientLight intensity={1.2} />

      <directionalLight
        position={[3, 5, 5]}
        intensity={3}
      />

      <pointLight
        position={[-3, 2, -2]}
        intensity={2}
        color="#ffbd19"
      />

      <Float
        speed={1.5}
        rotationIntensity={0.25}
        floatIntensity={0.25}
      >
        <Burger />
      </Float>

      <OrbitControls enableZoom={false} />

    </Canvas>
  );
}