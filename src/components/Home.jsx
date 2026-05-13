import { motion } from "framer-motion";
import { ArrowRight, Camera, CircleDollarSign, MapPinned, Radio, ShieldCheck, Sparkles } from "lucide-react";
import { assets, benefits } from "../data/mockData";
import VisualAsset from "./VisualAsset";

export default function Home({ onNavigate, onSelectAsset }) {
  const featured = assets[2];

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="grid min-h-[calc(100vh-118px)] items-center gap-8 lg:grid-cols-[1.03fr_0.97fr]">
        <div className="space-y-7">
          <motion.div
            className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm font-bold text-meadow shadow-sm"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Sparkles className="h-4 w-4" />
            Granja real gamificada con IoT, GPS y visitas
          </motion.div>
          <div className="space-y-4">
            <h1 className="max-w-4xl text-5xl font-black leading-[0.98] tracking-normal text-moss sm:text-6xl lg:text-7xl">
              SmartMuu
            </h1>
            <p className="max-w-2xl text-2xl font-extrabold text-soil sm:text-3xl">Tu granja real, desde cualquier lugar</p>
            <p className="max-w-2xl text-lg leading-8 text-moss/72">
              Compra o apadrina animales y cultivos reales, mira su progreso con cámaras simuladas,
              sensores y reportes, y reserva visitas presenciales cuando quieras tocar la tierra.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => onNavigate("explore")}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-meadow px-6 py-4 font-black text-cream shadow-glow transition hover:-translate-y-0.5"
            >
              Explorar granja <ArrowRight className="h-5 w-5" />
            </button>
            <button
              onClick={() => {
                onSelectAsset(assets[0]);
                onNavigate("explore");
              }}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-moss/10 bg-white/75 px-6 py-4 font-black text-moss shadow-soft transition hover:-translate-y-0.5"
            >
              Comprar mi primer animal
            </button>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              ["3", "activos demo"],
              ["24/7", "monitoreo"],
              ["COP", "producción"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-3xl bg-white/65 p-4 shadow-sm">
                <strong className="block text-2xl font-black text-meadow">{value}</strong>
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-moss/55">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-2 rounded-[2.2rem] bg-gradient-to-br from-leaf/25 via-sun/25 to-clay/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/55 p-4 shadow-glow backdrop-blur">
            <VisualAsset icon={featured.icon} palette={featured.palette} label="Finca colombiana conectada" large className="h-[430px]" />
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                { icon: Radio, label: "Sensores", value: "online" },
                { icon: Camera, label: "Cámara", value: "LIVE" },
                { icon: MapPinned, label: "GPS", value: "Potrero B" },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl bg-cream/80 p-4">
                  <item.icon className="mb-3 h-5 w-5 text-meadow" />
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-moss/50">{item.label}</p>
                  <p className="font-black text-moss">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 py-10 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((benefit) => {
          const Icon = benefit.icon;
          return (
            <article key={benefit.title} className="rounded-[1.5rem] border border-white/70 bg-white/62 p-5 shadow-sm backdrop-blur">
              <Icon className="mb-4 h-7 w-7 text-meadow" />
              <h3 className="text-lg font-black">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-6 text-moss/65">{benefit.copy}</p>
            </article>
          );
        })}
      </div>

      <div className="rounded-[2rem] bg-moss p-6 text-cream shadow-glow sm:p-8">
        <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-sun">Modelo SmartMuu</p>
            <h2 className="mt-2 text-2xl font-black sm:text-3xl">Una finca física convertida en experiencia digital.</h2>
            <p className="mt-3 max-w-3xl text-cream/72">
              El usuario compra o apadrina un activo agropecuario, paga su cuidado mensual, recibe trazabilidad,
              producción estimada y opciones de reinversión, reclamo o venta.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm font-black">
            <span className="rounded-2xl bg-white/10 px-4 py-3"><ShieldCheck className="mb-2 h-5 w-5" /> Trazable</span>
            <span className="rounded-2xl bg-white/10 px-4 py-3"><CircleDollarSign className="mb-2 h-5 w-5" /> Productivo</span>
          </div>
        </div>
      </div>
    </section>
  );
}
