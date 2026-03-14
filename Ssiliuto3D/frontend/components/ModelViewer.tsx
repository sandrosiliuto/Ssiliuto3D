'use client';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, Environment } from '@react-three/drei';
import { useGLTF } from '@react-three/drei';

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={2.2} />;
}

export default function ModelViewer({ url }: { url: string }) {
  return (
    <div className="w-full h-[720px] bg-black rounded-3xl overflow-hidden">
      <Canvas camera={{ position: [0, 4, 10] }} shadows>
        <Stage intensity={1} environment="warehouse">
          <Model url={url} />
        </Stage>
        <OrbitControls autoRotate enableZoom enablePan />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}