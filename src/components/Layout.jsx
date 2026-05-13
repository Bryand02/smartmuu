import { motion } from "framer-motion";
import { Download, Leaf, Wifi } from "lucide-react";
import { navItems } from "../data/mockData";

export default function Layout({ activeView, onNavigate, installReady, onInstall, children }) {
  return (
    <div className="min-h-screen bg-cream text-moss">
      <aside className="fixed left-5 top-5 z-40 hidden h-[calc(100vh-40px)] w-24 flex-col items-center rounded-[2rem] border border-white/70 bg-white/65 py-5 shadow-soft backdrop-blur-xl lg:flex">
        <button
          onClick={() => onNavigate("home")}
          className="mb-7 grid h-14 w-14 place-items-center rounded-2xl bg-meadow text-cream shadow-glow"
          aria-label="SmartMuu inicio"
        >
          <Leaf className="h-7 w-7" />
        </button>
        <nav className="flex flex-1 flex-col gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                title={item.label}
                className={`grid h-12 w-12 place-items-center rounded-2xl transition ${
                  isActive ? "bg-moss text-cream shadow-soft" : "text-moss/65 hover:bg-white hover:text-moss"
                }`}
                aria-label={item.label}
              >
                <Icon className="h-5 w-5" />
              </button>
            );
          })}
        </nav>
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-leaf/10 text-leaf" title="Online">
          <Wifi className="h-5 w-5" />
        </div>
      </aside>

      <header className="sticky top-0 z-30 border-b border-white/70 bg-cream/80 backdrop-blur-xl lg:ml-32">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <button onClick={() => onNavigate("home")} className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-meadow text-cream shadow-soft">
              <Leaf className="h-6 w-6" />
            </span>
            <span>
              <span className="block text-lg font-black leading-tight">SmartMuu</span>
              <span className="hidden text-xs font-semibold text-moss/55 sm:block">Tu finca está produciendo mientras tú trabajas</span>
            </span>
          </button>
          <div className="flex items-center gap-2">
            <span className="hidden rounded-full bg-white/70 px-4 py-2 text-sm font-bold text-leaf shadow-sm sm:inline-flex">
              PWA lista para instalar
            </span>
            <button
              onClick={onInstall}
              className="inline-flex items-center gap-2 rounded-full bg-moss px-4 py-2 text-sm font-bold text-cream shadow-soft transition hover:bg-meadow"
            >
              <Download className="h-4 w-4" />
              {installReady ? "Instalar" : "App"}
            </button>
          </div>
        </div>
      </header>

      <main className="pb-24 lg:ml-32 lg:pb-10">
        <motion.div
          key={activeView}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          {children}
        </motion.div>
      </main>

      <nav className="fixed bottom-3 left-3 right-3 z-40 grid grid-cols-7 rounded-[1.6rem] border border-white/80 bg-white/80 p-2 shadow-soft backdrop-blur-xl lg:hidden">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center gap-1 rounded-2xl px-1 py-2 text-[10px] font-bold transition ${
                isActive ? "bg-moss text-cream" : "text-moss/65"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
