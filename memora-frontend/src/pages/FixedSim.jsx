import { useState } from "react";
import { allocateMemory, deallocateProcess } from "../utils/memoryEngine";

const COLORS = ["#ef4444", "#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899"];
const INITIAL_FIXED = [
  { id: null, size: 100, is_free: true, process_size: 0, internal_frag: 0, color: null },
  { id: null, size: 200, is_free: true, process_size: 0, internal_frag: 0, color: null },
  { id: null, size: 300, is_free: true, process_size: 0, internal_frag: 0, color: null },
  { id: null, size: 400, is_free: true, process_size: 0, internal_frag: 0, color: null },
];

export default function FixedSim() {
  const [blocks, setBlocks] = useState(INITIAL_FIXED);
  const [algorithm, setAlgorithm] = useState("first_fit");
  const [lastIndex, setLastIndex] = useState(0);
  const [bookName, setBookName] = useState("P1");
  const [bookSize, setBookSize] = useState(120);
  const [count, setCount] = useState(1);
  const [status, setStatus] = useState({ type: "info", text: "Sekat rak bersifat tetap (100, 200, 300, 400 MB)." });

  const totalMemory = blocks.reduce((s, b) => s + b.size, 0);
  const usedMemory = blocks.reduce((s, b) => s + (b.is_free ? 0 : b.process_size), 0);
  const internalFrag = blocks.reduce((s, b) => s + b.internal_frag, 0);

  const handleAdd = (e) => {
    e.preventDefault();
    const size = Number(bookSize);
    if (!bookName.trim() || size <= 0) return;
    const color = COLORS[(count - 1) % COLORS.length];
    const res = allocateMemory(blocks, bookName.trim(), size, algorithm, "fixed", lastIndex, color);
    setBlocks(res.blocks);
    setLastIndex(res.last_index);
    setStatus({ type: res.success ? "success" : "error", text: res.message });
    if (res.success) {
      setCount(count + 1);
      setBookName(`P${count + 1}`);
    }
  };

  const handleRemove = (id) => {
    setBlocks(deallocateProcess(blocks, id, "fixed", false));
    setStatus({ type: "info", text: `Buku ${id} dikeluarkan dari sekat.` });
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-1">Mode Fixed Partition</h2>
      <p className="text-sm text-slate-600 mb-4">Klik buku di rak untuk mengeluarkannya.</p>

      <form onSubmit={handleAdd} className="flex flex-wrap gap-2 mb-4">
        <input value={bookName} onChange={(e) => setBookName(e.target.value)} className="border rounded px-3 py-2 w-28" placeholder="ID" />
        <input type="number" min="1" value={bookSize} onChange={(e) => setBookSize(e.target.value)} className="border rounded px-3 py-2 w-28" placeholder="MB" />
        <select value={algorithm} onChange={(e) => setAlgorithm(e.target.value)} className="border rounded px-3 py-2">
          <option value="first_fit">First Fit</option>
          <option value="best_fit">Best Fit</option>
          <option value="worst_fit">Worst Fit</option>
          <option value="next_fit">Next Fit (Bonus)</option>
        </select>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">+ Masukkan Buku</button>
        <button type="button" onClick={() => { setBlocks(INITIAL_FIXED); setCount(1); setBookName("P1"); setLastIndex(0); }} className="bg-slate-200 px-3 py-2 rounded hover:bg-slate-300">Reset</button>
      </form>

      <div className={`p-3 rounded mb-4 text-sm ${status.type === "error" ? "bg-red-100 text-red-800" : status.type === "success" ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-700"}`}>
        {status.text}
      </div>

      <div className="flex w-full h-44 border-8 border-amber-900 rounded-lg bg-amber-100 overflow-hidden mb-4">
        {blocks.map((block, idx) => {
          const width = `${(block.size / totalMemory) * 100}%`;
          const usedRatio = block.is_free ? 0 : (block.process_size / block.size) * 100;
          return (
            <div
              key={idx}
              style={{ width }}
              onClick={() => !block.is_free && handleRemove(block.id)}
              className={`flex border-r-4 border-amber-900 last:border-r-0 relative ${!block.is_free ? "cursor-pointer" : ""}`}
            >
              {block.is_free ? (
                <div className="w-full flex flex-col items-center justify-center text-xs text-amber-900">
                  <strong>Sekat Kosong</strong>
                  <span>{block.size} MB</span>
                </div>
              ) : (
                <>
                  <div style={{ width: `${usedRatio}%`, backgroundColor: block.color }} className="flex flex-col items-center justify-center text-white text-xs font-bold">
                    <span>{block.id}</span>
                    <span>{block.process_size} MB</span>
                  </div>
                  {block.internal_frag > 0 && (
                    <div
                      style={{
                        width: `${100 - usedRatio}%`,
                        background: "repeating-linear-gradient(45deg, #cbd5e1, #cbd5e1 6px, #94a3b8 6px, #94a3b8 12px)",
                      }}
                      className="flex items-center justify-center text-[11px] font-semibold text-slate-900"
                    >
                      {block.internal_frag}
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-3 text-sm">
        <div className="p-3 bg-white border rounded">Total RAM: <strong>{totalMemory} MB</strong></div>
        <div className="p-3 bg-white border rounded">Terpakai: <strong>{usedMemory} MB</strong></div>
        <div className="p-3 bg-white border rounded">Fragmentasi Internal: <strong className="text-red-600">{internalFrag} MB</strong></div>
      </div>
    </div>
  );
}