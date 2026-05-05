import { Suspense, type MutableRefObject } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { SneakerModel } from './SneakerModel';

function CameraRig() {
  return (
    <OrbitControls
      makeDefault
      target={[0, 0.1, 0]}
      enablePan={false}
      minDistance={2.5}
      maxDistance={7}
      autoRotate
      autoRotateSpeed={0.6}
      maxPolarAngle={Math.PI / 1.7}
      minPolarAngle={0.1}
    />
  );
}

function ScreenshotBridge({ registerFn }: { registerFn: (fn: () => void) => void }) {
  const { gl } = useThree();
  registerFn(() => {
    requestAnimationFrame(() => {
      const link = document.createElement('a');
      link.href = gl.domElement.toDataURL('image/png');
      link.download = 'sneakerforge.png';
      link.click();
    });
  });
  return null;
}

interface CanvasHandle {
  takeScreenshot: () => void;
}

export function SneakerCanvas({ screenshotRef }: { screenshotRef: MutableRefObject<CanvasHandle | null> }) {
  const registerFn = (fn: () => void) => {
    if (screenshotRef) {
      screenshotRef.current = { takeScreenshot: fn };
    }
  };

  return (
    <Canvas
      // Camera positioned for classic Jordan 1 product shot angle
      camera={{ position: [2.0, 1.4, 3.2], fov: 42 }}
      shadows
      gl={{ preserveDrawingBuffer: true }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 8, 4]} intensity={1.3} castShadow shadow-mapSize={1024} />
      <directionalLight position={[-4, 4, -2]} intensity={0.35} />
      <directionalLight position={[0, 2, -5]} intensity={0.25} />
      <Environment preset="studio" />
      <Suspense fallback={null}>
        <SneakerModel />
      </Suspense>
      <CameraRig />
      <ScreenshotBridge registerFn={registerFn} />
    </Canvas>
  );
}
