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

export function Midsole({ color, pattern, isSelected, onClick }: Props) {
  // Thick foam midsole — sits directly on outsole
  const geometry = useMemo(() => new THREE.BoxGeometry(2.28, 0.26, 0.80), []);
  const texture = usePatternTexture(pattern, color);

  return (
    <mesh
      geometry={geometry}
      position={[0, -0.38, 0]}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
    >
      <meshStandardMaterial
        color={color}
        map={texture}
        emissive={isSelected ? '#ffffff' : '#000000'}
        emissiveIntensity={isSelected ? 0.15 : 0}
        roughness={0.75}
        metalness={0.0}
      />
    </mesh>
  );
}
