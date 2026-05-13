import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { CalendarCheck2, Coins, Egg, Leaf, ShieldCheck, Sparkles } from "lucide-react";
import { farmAssets, productionData } from "../data/mockData";

export default function FarmDashboard({ onOpenProfile }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-[2rem] bg-moss p-6 text-cream shadow-glow sm:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-sun">Mi granja</p>
              <h2 className="mt-2 text-3xl font-black sm:text-4xl">Granjero Nivel 1</h2>
              <p className="mt-3 text-cream/72">Tu finca está produciendo mientras tú trabajas.</p>
            </div>
            <div className="rounded-3xl bg-white/10 p-4">
              <p className="text-sm font-bold text-cream/65">Experiencia</p>
              <div className="mt-3 h-4 w-56 overflow-hidden rounded-full bg-white/15">
                <div className="h-full w-[68%] rounded-full bg-sun" />
              </div>
              <p className="mt-2 text-sm font-black">680 / 1000 XP</p>
            </div>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Metric icon={Egg} label="Producción acumulada" value="84 huevos" />
            <Metric icon={Coins} label="Ganancias estimadas" value="$148.000" />
            <Metric icon={CalendarCheck2} label="Próxima visita" value="Sáb 23 mayo" />
            <Metric icon={ShieldCheck} label="Estado finca" value="Saludable" />
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/75 bg-white/65 p-5 shadow-soft">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-leaf">Producción semanal</p>
              <h3 className="text-xl font-black">Huevos, leche y cultivo</h3>
            </div>
            <Sparkles className="h-6 w-6 text-sun" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={productionData}>
                <defs>
                  <linearGradient id="smartmuuChart" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="#5fa642" stopOpacity={0.55} />
                    <stop offset="95%" stopColor="#5fa642" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#dfd4b9" strokeDasharray="3 3" />
                <XAxis dataKey="day" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: 16, border: "0", background: "#fff6df" }} />
                <Area type="monotone" dataKey="huevos" stroke="#2f7d32" fill="url(#smartmuuChart)" strokeWidth={3} />
                <Area type="monotone" dataKey="leche" stroke="#8b5e34" fill="transparent" strokeWidth={3} />
                <Area type="monotone" dataKey="maiz" stroke="#f4c542" fill="transparent" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {farmAssets.map((asset) => {
          const Icon = asset.icon;
          return (
            <button
              key={asset.id}
              onClick={() => onOpenProfile(asset)}
              className="rounded-[1.7rem] border border-white/75 bg-white/70 p-5 text-left shadow-soft transition hover:-translate-y-1 hover:border-leaf"
            >
              <div className="flex items-center gap-4">
                <span className="grid h-16 w-16 place-items-center rounded-3xl bg-leaf/12 text-meadow">
                  <Icon className="h-8 w-8" />
                </span>
                <div>
                  <h3 className="text-xl font-black">{asset.name}</h3>
                  <p className="text-sm font-semibold text-moss/55">{asset.category}</p>
                </div>
              </div>
              <p className="mt-5 text-sm leading-6 text-moss/65">{asset.status}</p>
              <div className="mt-5 h-3 overflow-hidden rounded-full bg-cream">
                <div className="h-full rounded-full bg-gradient-to-r from-leaf to-sun" style={{ width: `${asset.progress}%` }} />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs font-black uppercase tracking-[0.14em] text-moss/45">
                <span>{asset.mood}</span>
                <span>{asset.progress}%</span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function Metric({ icon: Icon, label, value }) {
  return (
    <div className="rounded-3xl bg-white/10 p-4">
      <Icon className="mb-3 h-6 w-6 text-sun" />
      <p className="text-xs font-black uppercase tracking-[0.14em] text-cream/50">{label}</p>
      <p className="mt-1 text-lg font-black">{value}</p>
    </div>
  );
}
