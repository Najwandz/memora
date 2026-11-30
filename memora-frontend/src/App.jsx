import { useEffect, useState } from "react";
import Home from "./pages/Home";
import FixedSim from "./pages/FixedSim";
import DynamicSim from "./pages/DynamicSim";
import logo from "./assets/memora-logo.svg";

export default function App() {
  const [page, setPage] = useState("home");
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === "accepted") setInstallPrompt(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 bg-slate-900/95 backdrop-blur-md text-white border-b border-slate-800 pt-[env(safe-area-inset-top)]">
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => setPage("home")}
              className="flex items-center gap-2.5 font-bold text-base sm:text-lg tracking-tight hover:opacity-90 transition"
            >
              <img src={logo} alt="Memora" className="w-7 h-7 sm:w-8 sm:h-8" />
              <span>Memora</span>
            </button>

            {installPrompt && (
              <button
                onClick={handleInstall}
                className="ml-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition touch-manipulation"
              >
                + Install App
              </button>
            )}
          </div>

          <div className="flex items-center gap-1 sm:gap-2 bg-slate-800/80 p-1 rounded-xl">
            <button
              onClick={() => setPage("home")}
              className={`px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition touch-manipulation ${
                page === "home"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-300 hover:text-white hover:bg-slate-700/60"
              }`}
            >
              Beranda
            </button>
            <button
              onClick={() => setPage("fixed")}
              className={`px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition touch-manipulation ${
                page === "fixed"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-300 hover:text-white hover:bg-slate-700/60"
              }`}
            >
              Fixed<span className="hidden sm:inline"> Partition</span>
            </button>
            <button
              onClick={() => setPage("dynamic")}
              className={`px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition touch-manipulation ${
                page === "dynamic"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-300 hover:text-white hover:bg-slate-700/60"
              }`}
            >
              Dynamic<span className="hidden sm:inline"> Partition</span>
            </button>
          </div>
        </nav>
      </header>

      <main className="flex-1 w-full">
        {page === "home" && <Home onNavigate={setPage} />}
        {page === "fixed" && <FixedSim />}
        {page === "dynamic" && <DynamicSim />}
      </main>
    </div>
  );
}