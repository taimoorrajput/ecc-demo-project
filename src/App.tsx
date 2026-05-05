import { useRef } from 'react';
import { SneakerProvider } from './context/SneakerContext';
import { SneakerCanvas } from './components/SneakerCanvas';
import { PartSelector } from './components/ui/PartSelector';
import { ColorPicker } from './components/ui/ColorPicker';
import { PatternPicker } from './components/ui/PatternPicker';
import { Toolbar } from './components/ui/Toolbar';

interface CanvasRef {
  takeScreenshot: () => void;
}

function AppInner() {
  const canvasRef = useRef<CanvasRef | null>(null);

  return (
    <div className="flex h-screen bg-gray-950 text-white overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 flex-shrink-0 flex flex-col gap-5 p-4 bg-gray-900 border-r border-gray-800 overflow-y-auto">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white">SneakerForge</h1>
          <p className="text-xs text-gray-500 mt-0.5">3D Sneaker Customizer</p>
        </div>

        <Toolbar onScreenshot={() => canvasRef.current?.takeScreenshot()} />

        <hr className="border-gray-800" />

        <PartSelector />

        <hr className="border-gray-800" />

        <ColorPicker />

        <PatternPicker />
      </aside>

      {/* 3D Canvas */}
      <main className="flex-1 relative">
        <SneakerCanvas screenshotRef={canvasRef} />
        <div className="absolute bottom-3 right-3 text-xs text-gray-600 select-none">
          Drag to rotate · Scroll to zoom
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <SneakerProvider>
      <AppInner />
    </SneakerProvider>
  );
}
