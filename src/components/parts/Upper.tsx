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

export function Upper({ color, pattern, isSelected, onClick }: Props) {
  // Main side panel body — runs from heel area to where toe cap begins
  const mainGeo = useMemo(() => new THREE.BoxGeometry(1.52, 0.54, 0.76), []);
  // Vamp — bridges the main upper to the toe cap
  const vampGeo = useMemo(() => new THREE.BoxGeometry(0.80, 0.38, 0.74), []);
  const texture = usePatternTexture(pattern, color);

  const emissive = isSelected ? '#ffffff' : '#000000';
  const intensity = isSelected ? 0.15 : 0;

  return (
    <group onClick={(e) => { e.stopPropagation(); onClick(); }}>
      <mesh geometry={mainGeo} position={[-0.24, 0.02, 0]}>
        <meshStandardMaterial color={color} map={texture} emissive={emissive} emissiveIntensity={intensity} roughness={0.72} />
      </mesh>
      <mesh geometry={vampGeo} position={[0.44, -0.08, 0]}>
        <meshStandardMaterial color={color} map={texture} emissive={emissive} emissiveIntensity={intensity} roughness={0.72} />
      </mesh>
    </group>
  );
}
