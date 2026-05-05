import { useMemo } from 'react';
import * as THREE from 'three';
import type { PatternType } from '../../types/sneaker';

interface Props {
  color: string;
  pattern: PatternType;
  isSelected: boolean;
  onClick: () => void;
}

// X positions of lace rows — from toe toward heel
const LACE_X = [0.52, 0.35, 0.18, 0.01, -0.16];

export function Laces({ color, isSelected, onClick }: Props) {
  const laceGeo = useMemo(() => new THREE.CylinderGeometry(0.016, 0.016, 0.70, 6), []);
  const eyeletGeo = useMemo(() => new THREE.TorusGeometry(0.032, 0.011, 6, 14), []);
  const agletGeo = useMemo(() => new THREE.CylinderGeometry(0.02, 0.02, 0.06, 8), []);

  const emissive = isSelected ? '#ffffff' : '#000000';
  const intensity = isSelected ? 0.2 : 0;

  return (
    <group onClick={(e) => { e.stopPropagation(); onClick(); }}>
      {LACE_X.map((x, i) => (
        <group key={i}>
          {/* Lace going across in Z direction */}
          <mesh geometry={laceGeo} position={[x, 0.28, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <meshStandardMaterial
              color={color}
              emissive={emissive}
              emissiveIntensity={intensity}
              roughness={0.9}
            />
          </mesh>
          {/* Eyelet rings on both sides */}
          <mesh geometry={eyeletGeo} position={[x, 0.28, 0.33]} rotation={[Math.PI / 2, 0, 0]}>
            <meshStandardMaterial color="#aaaaaa" metalness={0.85} roughness={0.15} />
          </mesh>
          <mesh geometry={eyeletGeo} position={[x, 0.28, -0.33]} rotation={[Math.PI / 2, 0, 0]}>
            <meshStandardMaterial color="#aaaaaa" metalness={0.85} roughness={0.15} />
          </mesh>
        </group>
      ))}
      {/* Aglet tips on the last lace end */}
      <mesh geometry={agletGeo} position={[LACE_X[0], 0.28, 0.37]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#cccccc" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh geometry={agletGeo} position={[LACE_X[0], 0.28, -0.37]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#cccccc" metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  );
}
