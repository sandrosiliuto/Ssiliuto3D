'use client';
export default function OptionsPanel({ options, setOptions }: any) {
  return (
    <div className="mt-10 p-8 bg-zinc-900 rounded-3xl border border-zinc-800">
      <h3 className="text-2xl font-semibold mb-6">Opciones de alta precisión</h3>
      <div className="grid grid-cols-2 gap-8">
        <div>
          <label className="block mb-2">Calidad</label>
          <select value={options.quality} onChange={e => setOptions({...options, quality: e.target.value})} className="w-full bg-zinc-800 p-4 rounded-xl text-white">
            <option value="high">High (máxima calidad)</option>
          </select>
        </div>
        <div>
          <label className="block mb-2">Polígonos</label>
          <input type="range" min="5000" max="80000" step="1000" value={options.faces}
            onChange={e => setOptions({...options, faces: parseInt(e.target.value)})} className="w-full" />
          <div className="text-center text-xl font-mono">{options.faces}</div>
        </div>
      </div>
    </div>
  );
}