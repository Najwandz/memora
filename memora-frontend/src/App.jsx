import { useState } from "react";
import Home from "./pages/Home";
import FixedSim from "./pages/FixedSim";
import DynamicSim from "./pages/DynamicSim";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="bg-slate-900 text-white px-6 py-3 flex items-center justify-between">
        <button onClick={() => setPage("home")} className="font-bold text-lg tracking-wide">
          Memora
        </button>
        <div className="flex gap-2 text-sm">
          <button onClick={() => setPage("home")} className={`px-3 py-1 rounded ${page === "home" ? "bg-blue-600" : "hover:bg-slate-700"}`}>
            Beranda
          </button>
          <button onClick={() => setPage("fixed")} className={`px-3 py-1 rounded ${page === "fixed" ? "bg-blue-600" : "hover:bg-slate-700"}`}>
            Fixed Partition
          </button>
          <button onClick={() => setPage("dynamic")} className={`px-3 py-1 rounded ${page === "dynamic" ? "bg-blue-600" : "hover:bg-slate-700"}`}>
            Dynamic Partition
          </button>
        </div>
      </nav>

      <main className="flex-1">
        {page === "home" && <Home onNavigate={setPage} />}
        {page === "fixed" && <FixedSim />}
        {page === "dynamic" && <DynamicSim />}
      </main>
    </div>
  );
}