import { useState } from "react";
import { allocateMemory, deallocateProcess, applyCoalescing, applyCompaction } from "../utils/memoryEngine";

const COLORS = ["#ef4444", "#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899"];
const INITIAL_DYNAMIC = [
  { id: null, size: 1000, is_free: true, process_size: 0, internal_frag: 0, color: null },
];

export default function DynamicSim() {
  const [blocks, setBlocks] = useState(INITIAL_DYNAMIC);
  const [algorithm, setAlgorithm] = useState("first_fit");
  const [lastIndex, setLastIndex] = useState(0);
  const [bookName, setBookName] = useState("P1");
  const [bookSize, setBookSize] = useState(200);
  const [count, setCount] = useState(1);
  const [autoCoalesce, setAutoCoalesce] = useState(false);
  const [status, setStatus] = useState({ type: "info", text: "Masukkan beberapa buku lalu klik buku untuk menariknya keluar." });

  const totalMemory = blocks.reduce((s, b) => s + b.size, 0);
  const usedMemory = blocks.reduce((s, b) => s + (b.is_free ? 0 : b.process_size), 0);
  const totalFree = blocks.filter((b) => b.is_free).reduce((s, b) => s + b.size, 0);

  const handleAdd = (e) => {
    e.preventDefault();
    const size = Number(bookSize);
    if (!bookName.trim() || size <= 0) return;
    const color = COLORS[(count - 1) % COLORS.length];
    const res = allocateMemory(blocks, bookName.trim(), size, algorithm, "dynamic", lastIndex, color);
    setBlocks(res.blocks);
    setLastIndex(res.last_index);
    setStatus({ type: res.success ? "success" : "error", text: res.message });
    if (res.success) {
      setCount(count + 1);
      setBookName(`P${count + 1}`);
    }
  };

  const handleRemove = (id) => {
    setBlocks(deallocateProcess(blocks, id, "dynamic", autoCoalesce));
    setStatus({ type: "info", text: `Buku ${id} ditarik keluar (Free Hole terbentuk).` });
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-1">Mode Dynamic Partition</h2>
      <p className="text-sm text-slate-600 mb-4">Klik buku di rak untuk dealokasi, lalu uji Coalescing & Compaction.</p>

      <form onSubmit={handleAdd} className="flex flex-wrap gap-2 mb-3">
        <input value={bookName} onChange={(e) => setBookName(e.target.value)} className="border rounded px-3 py-2 w-28" placeholder="ID" />
        <input type="number" min="1" value={bookSize} onChange={(e) => setBookSize(e.target.value)} className="border rounded px-3 py-2 w-28" placeholder="MB" />
        <select value={algorithm} onChange={(e) => setAlgorithm(e.target.value)} className="border rounded px-3 py-2">
          <option value="first_fit">First Fit</option>
          <option value="best_fit">Best Fit</option>
          <option value="worst_fit">Worst Fit</option>
          <option value="next_fit">Next Fit (Bonus)</option>
        </select>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">+ Masukkan Buku</button>
        <button type="button" onClick={() => { setBlocks(INITIAL_DYNAMIC); setCount(1); setBookName("P1"); setLastIndex(0); }} className="bg-slate-200 px-3 py-2 rounded hover:bg-slate-300">Reset</button>
      </form>

      <div className="flex flex-wrap items-center gap-2 mb-4">
        <button onClick={() => { setBlocks(applyCoalescing(blocks)); setStatus({ type: "info", text: "Coalescing selesai." }); }} className="bg-amber-600 text-white text-sm px-3 py-1.5 rounded hover:bg-amber-700">
          Coalescing
        </button>
        <button onClick={() => { setBlocks(applyCompaction(blocks)); setStatus({ type: "info", text: "Compaction selesai: buku dirapatkan ke kiri." }); }} className="bg-emerald-600 text-white text-sm px-3 py-1.5 rounded hover:bg-emerald-700">
          Compaction
        </button>
        <label className="text-sm flex items-center gap-1.5 ml-2">
          <input type="checkbox" checked={autoCoalesce} onChange={(e) => setAutoCoalesce(e.target.checked)} />
          Auto-Coalesce
        </label>
      </div>

      <div className={`p-3 rounded mb-4 text-sm ${status.type === "error" ? "bg-red-100 text-red-800" : status.type === "success" ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-700"}`}>
        {status.text}
      </div>

      <div className="flex w-full h-44 border-8 border-amber-900 rounded-lg bg-amber-100 overflow-hidden mb-4">
        {blocks.map((block, idx) => {
          const width = `${(block.size / totalMemory) * 100}%`;
          return block.is_free ? (
            <div key={idx} style={{ width }} className="border-r-2 border-dashed border-amber-700 last:border-r-0 flex flex-col items-center justify-center text-xs text-amber-900">
              <strong>Free</strong>
              <span>{block.size} MB</span>
            </div>
          ) : (
            <div
              key={idx}
              style={{ width, backgroundColor: block.color }}
              onClick={() => handleRemove(block.id)}
              className="border-r border-black/20 flex flex-col items-center justify-center text-white text-xs font-bold cursor-pointer hover:opacity-90"
            >
              <span>{block.id}</span>
              <span>{block.process_size} MB</span>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-3 text-sm">
        <div className="p-3 bg-white border rounded">Total RAM: <strong>{totalMemory} MB</strong></div>
        <div className="p-3 bg-white border rounded">Terpakai: <strong>{usedMemory} MB</strong></div>
        <div className="p-3 bg-white border rounded">Ruang Kosong: <strong>{totalFree} MB</strong></div>
      </div>
    </div>
  );
}