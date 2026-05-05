import { useEffect, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import type { ThreeEvent } from '@react-three/fiber';
import { useSneaker } from '../context/SneakerContext';
import type { SneakerPart } from '../types/sneaker';

// Exact GLTF node names (trailing spaces are literal from the 3D file)
const NODE_PART_MAP: Record<string, SneakerPart> = {
  'Main sole':         'sole',
  'Under feet':        'sole',
  'Under Sole Plate':  'sole',
  'Down With Holes':   'midsole',
  'Middle With Holes': 'midsole',
  'Front With Holes':  'midsole',
  'Central ':          'midsole',
  'Back Down':         'upper',
  'Back Mid':          'upper',
  'Back Little Part':  'upper',
  'Top Round ':        'upper',
  'Seams':             'upper',
  'Inserts':           'upper',
  'Label Back':        'upper',
  'Label Front':       'upper',
  'Logo':              'upper',
  'Front part ':       'toeBox',
  'Circle':            'toeBox',
  'Back Top ':         'heel',
  'Tongue':            'tongue',
  'Nike Logo':         'tongue',
  'Shoelace':          'laces',
  'Tubes':             'laces',
  'Nike ':             'laces',
};

const SNEAKER_PARTS: SneakerPart[] = ['sole', 'midsole', 'upper', 'toeBox', 'heel', 'tongue', 'laces'];

export function SneakerModel() {
  const { state, dispatch } = useSneaker();
  const { scene } = useGLTF('/sneaker/source/model.glb');

  // Clone once so we don't mutate the shared GLTF cache
  const { clonedScene, partMaterials, scale, position } = useMemo(() => {
    const clone = scene.clone(true);

    // Create one material per part
    const mats = Object.fromEntries(
      SNEAKER_PARTS.map(p => [p, new THREE.MeshStandardMaterial({ roughness: 0.65, metalness: 0.08 })])
    ) as Record<SneakerPart, THREE.MeshStandardMaterial>;

    // Assign materials; hide the second shoe (.001 nodes)
    clone.traverse(child => {
      if (child.name.endsWith('.001')) {
        child.visible = false;
        return;
      }
      if (child instanceof THREE.Mesh) {
        const part = NODE_PART_MAP[child.name];
        if (part) {
          child.material = mats[part];
          child.castShadow = true;
          child.receiveShadow = true;
        }
      }
    });

    // Auto-scale to ~2.5 units and center
    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const sc = 2.5 / Math.max(size.x, size.y, size.z);
    const pos: [number, number, number] = [
      -center.x * sc,
      -center.y * sc,
      -center.z * sc,
    ];

    return { clonedScene: clone, partMaterials: mats, scale: sc, position: pos };
  }, [scene]);

  // Update colors + selection highlight whenever state changes
  useEffect(() => {
    SNEAKER_PARTS.forEach(part => {
      const mat = partMaterials[part];
      mat.color.set(state.parts[part].color);
      const selected = state.selectedPart === part;
      mat.emissive.set(selected ? '#ffffff' : '#000000');
      mat.emissiveIntensity = selected ? 0.12 : 0;
    });
  }, [partMaterials, state.parts, state.selectedPart]);

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    const part = NODE_PART_MAP[e.object.name];
    if (part) dispatch({ type: 'SELECT_PART', payload: part });
  };

  return (
    <primitive
      object={clonedScene}
      scale={scale}
      position={position}
      onClick={handleClick}
    />
  );
}

useGLTF.preload('/sneaker/source/model.glb');
