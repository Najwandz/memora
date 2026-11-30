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
  const [status, setStatus] = useState({
    type: "info",
    text: "Sekat rak bersifat tetap (100, 200, 300, 400 MB).",
  });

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
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <div className="mb-5">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
          Mode Fixed Partition
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
          Klik buku di rak untuk mengeluarkannya.
        </p>
      </div>

      {/* Panel Kontrol Responsif */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-sm mb-5">
        <form
          onSubmit={handleAdd}
          className="grid grid-cols-2 sm:flex sm:flex-wrap items-end gap-3"
        >
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-500">ID Buku</label>
            <input
              value={bookName}
              onChange={(e) => setBookName(e.target.value)}
              className="border border-slate-300 rounded-xl px-3 py-2 text-sm min-h-[42px] w-full sm:w-28 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="ID"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-500">Ukuran (MB)</label>
            <input
              type="number"
              min="1"
              value={bookSize}
              onChange={(e) => setBookSize(e.target.value)}
              className="border border-slate-300 rounded-xl px-3 py-2 text-sm min-h-[42px] w-full sm:w-32 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="MB"
            />
          </div>

          <div className="col-span-2 sm:col-span-1 flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-500">Algoritma</label>
            <select
              value={algorithm}
              onChange={(e) => setAlgorithm(e.target.value)}
              className="border border-slate-300 rounded-xl px-3 py-2 text-sm min-h-[42px] w-full sm:w-44 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="first_fit">First Fit</option>
              <option value="best_fit">Best Fit</option>
              <option value="worst_fit">Worst Fit</option>
              <option value="next_fit">Next Fit (Bonus)</option>
            </select>
          </div>

          <div className="col-span-2 sm:col-span-1 flex items-center gap-2 sm:ml-auto">
            <button
              type="submit"
              className="flex-1 sm:flex-none bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-xl min-h-[42px] hover:bg-blue-700 active:scale-[0.99] transition touch-manipulation"
            >
              + Masukkan Buku
            </button>
            <button
              type="button"
              onClick={() => {
                setBlocks(INITIAL_FIXED);
                setCount(1);
                setBookName("P1");
                setLastIndex(0);
              }}
              className="bg-slate-100 text-slate-700 text-sm font-medium px-4 py-2 rounded-xl min-h-[42px] hover:bg-slate-200 active:scale-[0.99] transition touch-manipulation"
            >
              Reset
            </button>
          </div>
        </form>
      </div>

      {/* Status Bar */}
      <div
        className={`px-4 py-3 rounded-xl mb-5 text-xs sm:text-sm font-medium border ${
          status.type === "error"
            ? "bg-red-50 border-red-200 text-red-800"
            : status.type === "success"
            ? "bg-emerald-50 border-emerald-200 text-emerald-800"
            : "bg-slate-100 border-slate-200 text-slate-700"
        }`}
      >
        {status.text}
      </div>

      {/* Rak Buku */}
      <div className="shelf-wood flex w-full h-40 sm:h-52 lg:h-60 border-[6px] sm:border-8 border-amber-900 rounded-2xl bg-amber-100/90 overflow-hidden mb-5">
        {blocks.map((block, idx) => {
          const width = `${(block.size / totalMemory) * 100}%`;
          const usedRatio = block.is_free ? 0 : (block.process_size / block.size) * 100;
          const isPointer = algorithm === "next_fit" && idx === lastIndex;

          return (
            <div
              key={idx}
              style={{ width }}
              onClick={() => !block.is_free && handleRemove(block.id)}
              title={
                block.is_free
                  ? `Sekat Kosong (${block.size} MB)`
                  : `${block.id}: ${block.process_size} MB (Sisa internal: ${block.internal_frag} MB) — Klik untuk keluarkan`
              }
              className={`flex border-r-2 sm:border-r-4 border-amber-900 last:border-r-0 relative select-none ${
                !block.is_free ? "cursor-pointer active:opacity-80" : ""
              }`}
            >
              {isPointer && (
                <span className="absolute top-1 left-1/2 -translate-x-1/2 z-10 text-[10px] sm:text-xs font-bold bg-slate-900/80 text-white px-1 rounded">
                  ▼
                </span>
              )}

              {block.is_free ? (
                <div className="w-full flex flex-col items-center justify-center px-1 text-center text-[10px] sm:text-xs text-amber-900/90">
                  <strong className="truncate max-w-full">Sekat Kosong</strong>
                  <span className="tabular-nums">{block.size} MB</span>
                </div>
              ) : (
                <>
                  <div
                    style={{ width: `${usedRatio}%`, backgroundColor: block.color }}
                    className="book-spine flex flex-col items-center justify-center px-0.5 text-center text-white text-[10px] sm:text-xs font-bold overflow-hidden transition-all"
                  >
                    <span className="truncate max-w-full">{block.id}</span>
                    <span className="tabular-nums opacity-95">{block.process_size} MB</span>
                  </div>
                  {block.internal_frag > 0 && (
                    <div
                      style={{
                        width: `${100 - usedRatio}%`,
                        background:
                          "repeating-linear-gradient(45deg, #cbd5e1, #cbd5e1 6px, #94a3b8 6px, #94a3b8 12px)",
                      }}
                      className="flex items-center justify-center text-[9px] sm:text-[11px] font-semibold text-slate-900 overflow-hidden"
                    >
                      <span className="tabular-nums">{block.internal_frag}</span>
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Kartu Metrik */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <div className="p-4 bg-white border border-slate-200/90 rounded-xl shadow-sm flex sm:block items-center justify-between">
          <div className="text-xs font-medium text-slate-500">Total RAM</div>
          <div className="text-base sm:text-lg font-bold text-slate-900 tabular-nums mt-0.5">
            {totalMemory} MB
          </div>
        </div>
        <div className="p-4 bg-white border border-slate-200/90 rounded-xl shadow-sm flex sm:block items-center justify-between">
          <div className="text-xs font-medium text-slate-500">Terpakai</div>
          <div className="text-base sm:text-lg font-bold text-blue-600 tabular-nums mt-0.5">
            {usedMemory} MB
          </div>
        </div>
        <div className="p-4 bg-white border border-slate-200/90 rounded-xl shadow-sm flex sm:block items-center justify-between">
          <div className="text-xs font-medium text-slate-500">Fragmentasi Internal</div>
          <div className="text-base sm:text-lg font-bold text-red-600 tabular-nums mt-0.5">
            {internalFrag} MB
          </div>
        </div>
      </div>
    </div>
  );
}