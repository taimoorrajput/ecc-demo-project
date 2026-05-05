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

export function Tongue({ color, pattern, isSelected, onClick }: Props) {
  // Wide tongue flap — visible sticking up from the lace opening
  const geometry = useMemo(() => new THREE.BoxGeometry(0.68, 0.55, 0.08), []);
  // Small logo branding area on tongue
  const logoGeo = useMemo(() => new THREE.BoxGeometry(0.22, 0.14, 0.02), []);
  const texture = usePatternTexture(pattern, color);

  return (
    <group
      position={[0.05, 0.28, 0.36]}
      rotation={[-0.22, 0, 0]}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
    >
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color={color}
          map={texture}
          emissive={isSelected ? '#ffffff' : '#000000'}
          emissiveIntensity={isSelected ? 0.15 : 0}
          roughness={0.85}
        />
      </mesh>
      {/* Branding tag on tongue face */}
      <mesh geometry={logoGeo} position={[0, 0.1, 0.05]}>
        <meshStandardMaterial color="#cc0000" roughness={0.6} />
      </mesh>
    </group>
  );
}
