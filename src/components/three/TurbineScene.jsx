import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer } from '@react-three/drei';
import SceneCanvas from './SceneCanvas';

const BLADES = 22;

function useBladeGeometry() {
  return useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, -0.09);
    shape.quadraticCurveTo(0.9, -0.16, 1.55, -0.05);
    shape.lineTo(1.55, 0.14);
    shape.quadraticCurveTo(0.9, 0.12, 0, 0.09);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.02, bevelEnabled: false, steps: 1 });
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const twist = (v.x / 1.55) * 0.9;
      const y = v.y * Math.cos(twist) - v.z * Math.sin(twist);
      const z = v.y * Math.sin(twist) + v.z * Math.cos(twist);
      pos.setXYZ(i, v.x, y, z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);
}

function Fan() {
  const rotor = useRef();
  const blade = useBladeGeometry();

  useFrame((_, delta) => {
    const scrollBoost = Math.min(Math.abs(window.scrollY - (rotor.current.userData.lastY ?? window.scrollY)), 80) / 80;
    rotor.current.userData.lastY = window.scrollY;
    rotor.current.userData.speed = THREE.MathUtils.lerp(rotor.current.userData.speed ?? 0.8, 0.8 + scrollBoost * 6, 0.05);
    rotor.current.rotation.z -= delta * rotor.current.userData.speed;
  });

  return (
    <group rotation={[0.25, -0.55, 0]}>
      <group ref={rotor}>
        {Array.from({ length: BLADES }).map((_, i) => (
          <mesh key={i} geometry={blade} rotation={[0, 0, (i / BLADES) * Math.PI * 2]} position={[0, 0, 0]}>
            <meshStandardMaterial color="#cbd5e1" metalness={1} roughness={0.22} side={THREE.DoubleSide} />
          </mesh>
        ))}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.12]}>
          <coneGeometry args={[0.42, 0.75, 48]} />
          <meshStandardMaterial color="#0f172a" metalness={1} roughness={0.15} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.62]}>
          <coneGeometry args={[0.08, 0.2, 24]} />
          <meshBasicMaterial color="#22d3ee" toneMapped={false} />
        </mesh>
      </group>

      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.2]}>
        <cylinderGeometry args={[1.72, 1.72, 1.1, 96, 1, true]} />
        <meshStandardMaterial color="#0b1220" metalness={0.9} roughness={0.3} side={THREE.BackSide} />
      </mesh>
      <mesh position={[0, 0, 0.35]}>
        <torusGeometry args={[1.74, 0.07, 24, 120]} />
        <meshStandardMaterial color="#94a3b8" metalness={1} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0.36]}>
        <torusGeometry args={[1.84, 0.006, 8, 160]} />
        <meshBasicMaterial color="#22d3ee" toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, -0.75]}>
        <torusGeometry args={[1.74, 0.005, 8, 160]} />
        <meshBasicMaterial color="#a78bfa" toneMapped={false} />
      </mesh>
    </group>
  );
}

function Airflow({ count = 260 }) {
  const ref = useRef();
  const { positions, speeds } = useMemo(() => {
    const p = new Float32Array(count * 3);
    const s = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.5 + Math.random() * 1.2;
      p[i * 3] = Math.cos(a) * r;
      p[i * 3 + 1] = Math.sin(a) * r;
      p[i * 3 + 2] = 3 - Math.random() * 6;
      s[i] = 1.5 + Math.random() * 2;
    }
    return { positions: p, speeds: s };
  }, [count]);

  useFrame((_, delta) => {
    const arr = ref.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 2] -= delta * speeds[i];
      if (arr[i * 3 + 2] < -3) arr[i * 3 + 2] = 3;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref} rotation={[0.25, -0.55, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#67e8f9" transparent opacity={0.7} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

const TurbineScene = ({ className }) => (
  <SceneCanvas className={className} camera={{ position: [0, 0, 6], fov: 42 }}>
    <ambientLight intensity={0.25} />
    <directionalLight position={[3, 4, 5]} intensity={2} />
    <pointLight position={[-3, -2, 3]} intensity={25} color="#22d3ee" />
    <Environment resolution={256}>
      <Lightformer intensity={3} color="#22d3ee" position={[0, 0, 5]} rotation={[0, 0, Math.PI / 4]} scale={[12, 0.3, 1]} />
      <Lightformer intensity={2} color="#a78bfa" position={[-5, 1, 1]} rotation={[0, Math.PI / 2, 0]} scale={[12, 0.5, 1]} />
      <Lightformer intensity={1.5} color="#ffffff" position={[0, 6, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[8, 8, 1]} />
    </Environment>
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.5}>
      <Fan />
      <Airflow />
    </Float>
  </SceneCanvas>
);

export default TurbineScene;
