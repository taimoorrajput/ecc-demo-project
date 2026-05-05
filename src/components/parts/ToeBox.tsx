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

export function ToeBox({ color, pattern, isSelected, onClick }: Props) {
  // Rounded toe cap — large sphere scaled to egg shape, overlaps vamp and upper
  const geometry = useMemo(() => {
    const g = new THREE.SphereGeometry(0.44, 28, 18);
    g.scale(1.06, 0.82, 0.96);
    return g;
  }, []);
  const texture = usePatternTexture(pattern, color);

  return (
    <mesh
      geometry={geometry}
      position={[0.70, 0.00, 0]}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
    >
      <meshStandardMaterial
        color={color}
        map={texture}
        emissive={isSelected ? '#ffffff' : '#000000'}
        emissiveIntensity={isSelected ? 0.15 : 0}
        roughness={0.65}
        metalness={0.0}
      />
    </mesh>
  );
}
