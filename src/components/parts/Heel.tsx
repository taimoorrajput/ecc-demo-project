import { useMemo } from 'react';
import * as THREE from 'three';
import type { PatternType } from '../../types/sneaker';
import { usePatternTexture } from './usePatternTexture';

interface Props {
  color: string;
  pattern: PatternType;
  isSelected: boolean;
  onClick: () => void;
}

export function Heel({ color, pattern, isSelected, onClick }: Props) {
  // Jordan 1 high-top heel counter + ankle collar
  const counterGeo = useMemo(() => new THREE.BoxGeometry(0.68, 1.02, 0.77), []);
  // Padded ankle collar ring — flat torus lying horizontally
  const collarGeo = useMemo(() => new THREE.TorusGeometry(0.32, 0.08, 12, 32), []);
  // White inner padding visible from top
  const paddingGeo = useMemo(() => new THREE.CylinderGeometry(0.26, 0.26, 0.05, 20), []);
  const texture = usePatternTexture(pattern, color);

  const emissive = isSelected ? '#ffffff' : '#000000';
  const intensity = isSelected ? 0.15 : 0;

  return (
    <group onClick={(e) => { e.stopPropagation(); onClick(); }}>
      {/* Main heel counter — tall, extends above rest of shoe */}
      <mesh geometry={counterGeo} position={[-0.80, 0.22, 0]}>
        <meshStandardMaterial
          color={color}
          map={texture}
          emissive={emissive}
          emissiveIntensity={intensity}
          roughness={0.72}
        />
      </mesh>
      {/* Ankle collar ring at top — horizontal torus */}
      <mesh geometry={collarGeo} position={[-0.68, 0.74, 0]} scale={[1.0, 1.0, 1.2]}>
        <meshStandardMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={intensity}
          roughness={0.65}
        />
      </mesh>
      {/* Inner collar padding — lighter white interior */}
      <mesh geometry={paddingGeo} position={[-0.68, 0.76, 0]}>
        <meshStandardMaterial
          color="#e8e8e8"
          roughness={0.9}
        />
      </mesh>
    </group>
  );
}
