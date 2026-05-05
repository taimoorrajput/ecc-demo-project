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

export function Sole({ color, pattern, isSelected, onClick }: Props) {
  // Rubber outsole — flat, full length, slightly curved front
  const geometry = useMemo(() => new THREE.BoxGeometry(2.35, 0.15, 0.82), []);
  const texture = usePatternTexture(pattern, color);

  return (
    <mesh
      geometry={geometry}
      position={[0, -0.585, 0]}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
    >
      <meshStandardMaterial
        color={color}
        map={texture}
        emissive={isSelected ? '#ffffff' : '#000000'}
        emissiveIntensity={isSelected ? 0.2 : 0}
        roughness={0.95}
        metalness={0.0}
      />
    </mesh>
  );
}
