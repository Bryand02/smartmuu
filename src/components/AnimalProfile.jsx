import { BatteryCharging, CalendarClock, Headphones, HeartPulse, MapPin, ThermometerSun, Wheat } from "lucide-react";
import { cameraFeeds } from "../data/mockData";
import CameraFeed from "./CameraFeed";

const sensorIcons = [ThermometerSun, Wheat, HeartPulse, MapPin, BatteryCharging];

export default function AnimalProfile({ asset }) {
  const feed = cameraFeeds.find((item) => item.name === asset.camera) || cameraFeeds[0];

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-5 xl:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-[2rem] border border-white/75 bg-white/70 p-5 shadow-soft">
          <div className="relative overflow-hidden rounded-[1.7rem] bg-gradient-to-br from-leaf/25 via-sun/20 to-clay/20 p-8">
            <div className="absolute inset-0 farm-pattern opacity-70" />
            <div className="relative grid min-h-[250px] place-items-center">
              <span className="grid h-40 w-40 place-items-center rounded-full bg-white/70 shadow-soft">
                <asset.icon className="h-20 w-20 text-moss" />
              </span>
            </div>
          </div>
          <div className="mt-5">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-leaf">{asset.category}</p>
            <h2 className="mt-1 text-3xl font-black">{asset.name}</h2>
            <p className="mt-3 rounded-2xl bg-cream/85 p-4 font-bold text-soil">{asset.status}</p>
          </div>
          <dl className="mt-5 grid grid-cols-2 gap-3">
            <Fact label="Edad" value={asset.age} />
            <Fact label="Peso / etapa" value={asset.weight} />
            <Fact label="Salud" value={asset.health} />
            <Fact label="Producción" value={asset.production} />
          </dl>
          <div className="mt-5 grid gap-3">
            <div className="flex items-center gap-3 rounded-2xl bg-white p-4">
              <Wheat className="h-5 w-5 text-leaf" />
              <div>
                <p className="text-xs font-black uppercase tracking-[0.14em] text-moss/45">Última alimentación</p>
                <p className="font-extrabold">{asset.feeding}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-white p-4">
              <CalendarClock className="h-5 w-5 text-leaf" />
              <div>
                <p className="text-xs font-black uppercase tracking-[0.14em] text-moss/45">Próxima revisión</p>
                <p className="font-extrabold">{asset.vet}</p>
              </div>
            </div>
          </div>
          <button className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-moss px-5 py-4 font-black text-cream shadow-soft">
            <Headphones className="h-5 w-5" />
            Escuchar audio simulado
          </button>
        </div>

        <div className="space-y-5">
          <CameraFeed feed={feed} compact />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {asset.sensors.map((sensor, index) => {
              const Icon = sensorIcons[index] || HeartPulse;
              return (
                <article key={sensor.label} className="rounded-[1.5rem] border border-white/75 bg-white/70 p-5 shadow-sm">
                  <Icon className="mb-4 h-6 w-6 text-meadow" />
                  <p className="text-xs font-black uppercase tracking-[0.14em] text-moss/45">{sensor.label}</p>
                  <p className="mt-1 text-2xl font-black">{sensor.value}</p>
                  <p className="mt-2 text-sm font-bold text-leaf">{sensor.trend}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Fact({ label, value }) {
  return (
    <div className="rounded-2xl bg-cream/80 p-4">
      <dt className="text-xs font-black uppercase tracking-[0.14em] text-moss/45">{label}</dt>
      <dd className="mt-1 font-extrabold">{value}</dd>
    </div>
  );
}
