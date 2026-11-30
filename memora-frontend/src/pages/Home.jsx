import logo from "../assets/memora-logo.svg";

export default function Home({ onNavigate }) {
  return (
    <div className="max-w-3xl mx-auto py-12 px-6 text-center">
      <img src={logo} alt="Logo Memora" className="w-20 h-20 mx-auto mb-4" />
      <h1 className="text-3xl font-bold text-slate-900 mb-2">
        Memora: Simulasi Rak Buku Memori
      </h1>
      <p className="text-slate-600 mb-8">
        Visualisasi interaktif manajemen memori sistem operasi untuk membandingkan
        algoritma First Fit, Best Fit, Worst Fit, dan Next Fit.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 text-left">
        <button
          onClick={() => onNavigate("fixed")}
          className="p-6 bg-white border border-slate-200 rounded-xl hover:border-blue-500 hover:shadow-md transition"
        >
          <h2 className="text-lg font-semibold text-slate-900 mb-1">
            Mode Fixed Partition
          </h2>
          <p className="text-sm text-slate-600">
            Rak memiliki sekat permanen. Fokus memvisualisasikan terjadinya{" "}
            <strong>Fragmentasi Internal</strong>.
          </p>
        </button>

        <button
          onClick={() => onNavigate("dynamic")}
          className="p-6 bg-white border border-slate-200 rounded-xl hover:border-blue-500 hover:shadow-md transition"
        >
          <h2 className="text-lg font-semibold text-slate-900 mb-1">
            Mode Dynamic Partition
          </h2>
          <p className="text-sm text-slate-600">
            Rak tanpa sekat. Dilengkapi dealokasi, <strong>Coalescing</strong>, dan{" "}
            <strong>Compaction</strong> untuk mengatasi Fragmentasi Eksternal.
          </p>
        </button>
      </div>
    </div>
  );
}