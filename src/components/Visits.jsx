import { CalendarDays, MapPinned } from "lucide-react";
import { visitExperiences } from "../data/mockData";

export default function Visits() {
  const days = Array.from({ length: 14 }, (_, index) => index + 14);

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-7">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-leaf">Visitas a la granja</p>
        <h2 className="mt-2 text-3xl font-black sm:text-4xl">Reserva una experiencia presencial.</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-moss/65">
          Conecta la app con la finca física: alimenta tu animal, recoge producción y vive el proceso con tu familia.
        </p>
      </div>

      <div className="grid gap-5 xl:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-[2rem] border border-white/75 bg-white/70 p-5 shadow-soft">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-moss/45">Mayo 2026</p>
              <h3 className="text-2xl font-black">Calendario</h3>
            </div>
            <CalendarDays className="h-7 w-7 text-meadow" />
          </div>
          <div className="grid grid-cols-7 gap-2 text-center text-xs font-black uppercase text-moss/45">
            {["L", "M", "M", "J", "V", "S", "D"].map((day, index) => (
              <span key={`${day}-${index}`}>{day}</span>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-7 gap-2">
            {days.map((day) => {
              const active = [16, 19, 23, 24].includes(day);
              return (
                <button
                  key={day}
                  className={`aspect-square rounded-2xl text-sm font-black transition ${
                    active ? "bg-meadow text-cream shadow-soft" : "bg-cream/85 text-moss hover:bg-sun/30"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
          <div className="mt-5 rounded-2xl bg-moss p-5 text-cream">
            <MapPinned className="mb-3 h-6 w-6 text-sun" />
            <p className="font-black">Próxima visita disponible: sábado 23 de mayo</p>
            <p className="mt-2 text-sm text-cream/68">Finca demo SmartMuu, zona rural conectada.</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {visitExperiences.map((experience) => {
            const Icon = experience.icon;
            return (
              <article key={experience.title} className="rounded-[1.6rem] border border-white/75 bg-white/70 p-5 shadow-soft">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-leaf/12 text-meadow">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="mt-5 text-xl font-black">{experience.title}</h3>
                <p className="mt-2 text-sm font-semibold text-moss/58">{experience.duration} · {experience.spots}</p>
                <button className="mt-5 rounded-2xl bg-moss px-4 py-3 font-black text-cream transition hover:bg-meadow">
                  Reservar visita
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
