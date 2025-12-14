/**
 * ModelViewer Component
 * Interactive 3D model viewer using React Three Fiber
 */

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, PresentationControls, Html, useProgress } from '@react-three/drei';

// Loading component for the 3D model
function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 border-4 border-accent/20 border-t-accent rounded-full animate-spin" />
        <p className="text-foreground font-medium">{progress.toFixed(0)}% loaded</p>
      </div>
    </Html>
  );
}

// 3D Model component
function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={1} />;
}

interface ModelViewerProps {
  modelUrl?: string;
  className?: string;
}

const ModelViewer = ({ 
  modelUrl = '/models/apartment-model.glb',
  className = '' 
}: ModelViewerProps) => {
  return (
    <div className={`relative w-full h-[500px] lg:h-[600px] rounded-lg overflow-hidden bg-secondary/50 ${className}`}>
      <Canvas
        camera={{ position: [5, 5, 5], fov: 50 }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={<Loader />}>
          {/* Lighting */}
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          
          {/* Environment for realistic reflections */}
          <Environment preset="apartment" />
          
          {/* Model with presentation controls */}
          <PresentationControls
            global
            config={{ mass: 2, tension: 500 }}
            snap={{ mass: 4, tension: 1500 }}
            rotation={[0, 0.3, 0]}
            polar={[-Math.PI / 3, Math.PI / 3]}
            azimuth={[-Math.PI / 1.4, Math.PI / 2]}
          >
            <Model url={modelUrl} />
          </PresentationControls>
          
          {/* Orbit Controls for zoom and pan */}
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={2}
            maxDistance={15}
            autoRotate
            autoRotateSpeed={0.5}
          />
        </Suspense>
      </Canvas>
      
      {/* Instructions overlay */}
      <div className="absolute bottom-4 left-4 right-4 flex justify-center">
        <div className="bg-foreground/80 backdrop-blur-sm text-background px-4 py-2 rounded-full text-xs font-medium">
          Click and drag to rotate • Scroll to zoom • Right-click to pan
        </div>
      </div>
    </div>
  );
};

export default ModelViewer;
