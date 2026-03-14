'use client';
import UploadZone from '../components/UploadZone';
import { useState } from 'react';

export default function Home() {
  const [modelUrl, setModelUrl] = useState<string | null>(null);
  return (
    <div className="min-h-screen bg-zinc-950">
      <div className="pt-32 pb-20 text-center px-6">
        <h1 className="text-7xl font-bold tracking-tighter">Ssiliuto3D</h1>
        <p className="text-4xl mt-4 text-zinc-400">Imágenes → Modelos 3D de alta precisión en segundos</p>
      </div>
      <div className="max-w-6xl mx-auto px-6">
        <UploadZone onModelReady={setModelUrl} />
        {modelUrl && (
          <div className="mt-16">
            <h2 className="text-3xl mb-6 text-center">Tu modelo 3D listo</h2>
            <ModelViewer url={modelUrl} />
          </div>
        )}
      </div>
    </div>
  );
}