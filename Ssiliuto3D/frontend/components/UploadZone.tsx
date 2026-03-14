'use client';
import { useDropzone } from 'react-dropzone';
import { useState } from 'react';
import axios from 'axios';
import OptionsPanel from './OptionsPanel';

export default function UploadZone({ onModelReady }: any) {
  const [files, setFiles] = useState<any[]>([]);
  const [options, setOptions] = useState({ quality: 'high', faces: 15000, format: 'glb' });
  const [loading, setLoading] = useState(false);

  const onDrop = (acceptedFiles: any) => setFiles(acceptedFiles);

  const generate = async () => {
    setLoading(true);
    const form = new FormData();
    files.forEach(f => form.append('images', f));
    const res = await axios.post('http://localhost:8000/generate', form, { params: options });
    const taskId = res.data.task_id;
    const interval = setInterval(async () => {
      const status = await axios.get(`http://localhost:8000/status/${taskId}`);
      if (status.data.status === 'completed') {
        clearInterval(interval);
        onModelReady(status.data.glb_url);
        setLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="border-4 border-dashed border-violet-500 rounded-3xl p-12 text-center bg-zinc-900">
      <div {...useDropzone({ onDrop, accept: {'image/*': ['.png','.jpg','.webp']} }).getRootProps()}>
        <p className="text-3xl mb-6">Arrastra imágenes aquí o haz clic</p>
      </div>
      <div className="flex flex-wrap gap-4 justify-center mt-8">
        {files.map((f,i) => <img key={i} src={URL.createObjectURL(f)} className="w-32 h-32 object-cover rounded-2xl border border-zinc-700" />)}
      </div>
      <OptionsPanel options={options} setOptions={setOptions} />
      <button onClick={generate} disabled={loading || files.length === 0}
        className="mt-10 bg-violet-600 hover:bg-violet-700 px-20 py-7 rounded-2xl text-2xl font-bold">
        {loading ? "Generando con TripoSG..." : "GENERAR MODELO 3D"}
      </button>
    </div>
  );
}