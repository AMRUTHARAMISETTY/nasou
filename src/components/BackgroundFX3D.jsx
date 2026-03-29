import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { AdaptiveDpr, AdaptiveEvents, Float, Preload, Sparkles, Text } from "@react-three/drei";
import { MathUtils } from "three";
import SceneCanvas from "./SceneCanvas";

function FloatingLayer() {
  const rootRef = useRef(null);
  const retailerRef = useRef(null);
  const ringRef = useRef(null);
  const trackRef = useRef(null);

  useFrame(({ clock }, delta) => {
    if (rootRef.current) {
      rootRef.current.rotation.y = MathUtils.damp(
        rootRef.current.rotation.y,
        Math.sin(clock.elapsedTime * 0.12) * 0.03,
        2.4,
        delta,
      );
      rootRef.current.position.y = MathUtils.damp(
        rootRef.current.position.y,
        Math.sin(clock.elapsedTime * 0.42) * 0.08,
        2.4,
        delta,
      );
    }

    if (retailerRef.current) {
      retailerRef.current.rotation.y += delta * 0.18;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.22;
    }
    if (trackRef.current) {
      trackRef.current.rotation.z -= delta * 0.12;
    }
  });

  return (
    <>
      <color attach="background" args={["#255849"]} />
      <fog attach="fog" args={["#255849", 9, 26]} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 8, 6]} intensity={1.2} color="#E6ECEA" />
      <pointLight position={[1.5, 0.7, 1.5]} intensity={1.1} color="#EFE7DA" />

      <group ref={rootRef} position={[0, -0.4, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.9, -1.8]}>
          <circleGeometry args={[12.8, 80]} />
          <meshBasicMaterial color="#255849" />
        </mesh>

        <mesh ref={trackRef} rotation={[-Math.PI / 2, 0.1, 0]} position={[0, -2.45, -0.8]}>
          <torusGeometry args={[6.2, 0.18, 24, 120]} />
          <meshStandardMaterial color="#E6ECEA" emissive="#E6ECEA" emissiveIntensity={0.16} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, -0.24, 0]} position={[0.8, -2.35, -1.3]}>
          <torusGeometry args={[4.6, 0.24, 24, 120]} />
          <meshStandardMaterial color="#E5D8C7" emissive="#E5D8C7" emissiveIntensity={0.1} />
        </mesh>

        <group ref={retailerRef} position={[2.9, -1.6, -0.1]}>
          <mesh position={[0, 0.46, 0]}>
            <boxGeometry args={[2.2, 1.25, 1.5]} />
            <meshStandardMaterial color="#EFEAE1" />
          </mesh>
          <mesh position={[0, 1.36, 0]}>
            <boxGeometry args={[2.6, 0.5, 1.7]} />
            <meshStandardMaterial color="#255849" />
          </mesh>
          <mesh position={[0, 0.32, 0.78]}>
            <boxGeometry args={[0.7, 0.8, 0.04]} />
            <meshStandardMaterial color="#E6ECEA" />
          </mesh>
          {[-0.72, 0, 0.72].map((x) => (
            <mesh key={x} position={[x, 0.96, 0.78]}>
              <boxGeometry args={[0.28, 0.2, 0.04]} />
              <meshStandardMaterial color="#E6ECEA" />
            </mesh>
          ))}
        </group>

        <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.2}>
          <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[2.85, -2.2, -0.1]}>
            <ringGeometry args={[2.1, 2.35, 80]} />
            <meshBasicMaterial color="#E6ECEA" transparent opacity={0.82} />
          </mesh>
        </Float>

        <Text
          position={[2.95, 1.35, 0]}
          fontSize={0.72}
          color="#E6ECEA"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.02}
        >
          Retailer
        </Text>
      </group>

      <Sparkles count={22} size={2.8} speed={0.08} scale={[24, 16, 8]} color="#E6ECEA" />
      <Sparkles count={14} size={3.6} speed={0.04} scale={[22, 14, 10]} color="#FFFFFF" />
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />
      <Preload all />
    </>
  );
}

export default function BackgroundFX3D() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-30">
      <SceneCanvas
        className="!h-full !w-full"
        style={{ width: "100%", height: "100%" }}
        dpr={[1, 1.2]}
        gl={{ antialias: false, alpha: true }}
        camera={{ position: [0, 0, 11], fov: 42 }}
      >
        <FloatingLayer />
      </SceneCanvas>
    </div>
  );
}
