import logo from "../assets/memora-logo.svg";

export default function Home({ onNavigate }) {
  return (
    <div className="max-w-4xl mx-auto py-10 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
        <div className="inline-flex items-center justify-center p-3 bg-amber-50 border border-amber-200/80 rounded-2xl shadow-sm mb-5">
          <img
            src={logo}
            alt="Logo Memora"
            className="w-16 h-16 sm:w-20 sm:h-20"
          />
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
          Memora: Simulasi Rak Buku Memori
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Visualisasi interaktif manajemen memori sistem operasi untuk
          membandingkan algoritma First Fit, Best Fit, Worst Fit, dan Next Fit.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <button
          onClick={() => onNavigate("fixed")}
          className="group p-6 sm:p-7 bg-white border border-slate-200/90 rounded-2xl text-left shadow-sm hover:border-blue-500 hover:shadow-md active:scale-[0.99] transition-all touch-manipulation"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-100 text-amber-900">
              Sekat Permanen
            </span>
            <span className="text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-transform text-sm font-semibold">
              Mulai →
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
            Mode Fixed Partition
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Rak memiliki sekat permanen. Fokus memvisualisasikan terjadinya{" "}
            <strong className="text-slate-800">Fragmentasi Internal</strong>.
          </p>
        </button>

        <button
          onClick={() => onNavigate("dynamic")}
          className="group p-6 sm:p-7 bg-white border border-slate-200/90 rounded-2xl text-left shadow-sm hover:border-blue-500 hover:shadow-md active:scale-[0.99] transition-all touch-manipulation"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-100 text-blue-900">
              Sekat Fleksibel
            </span>
            <span className="text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-transform text-sm font-semibold">
              Mulai →
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
            Mode Dynamic Partition
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Rak tanpa sekat. Dilengkapi dealokasi,{" "}
            <strong className="text-slate-800">Coalescing</strong>, dan{" "}
            <strong className="text-slate-800">Compaction</strong> untuk
            mengatasi Fragmentasi Eksternal.
          </p>
        </button>
      </div>
    </div>
  );
}