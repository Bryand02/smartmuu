import { Award, BellRing, Shield, UserRoundCheck } from "lucide-react";
import { imagePrompts } from "../data/mockData";

export default function UserProfile() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-[2rem] bg-moss p-6 text-cream shadow-glow">
          <div className="grid h-24 w-24 place-items-center rounded-[2rem] bg-cream text-moss">
            <UserRoundCheck className="h-12 w-12" />
          </div>
          <h2 className="mt-5 text-3xl font-black">Granjero Nivel 1</h2>
          <p className="mt-2 text-cream/70">Perfil demo de inversionista/agro-jugador.</p>
          <div className="mt-6 space-y-3">
            <Badge icon={Award} label="3 activos conectados" />
            <Badge icon={Shield} label="Trazabilidad básica activa" />
            <Badge icon={BellRing} label="Alertas de finca habilitadas" />
          </div>
        </div>
        <div className="rounded-[2rem] border border-white/75 bg-white/70 p-6 shadow-soft">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-leaf">Prompts visuales listos</p>
          <h3 className="mt-2 text-2xl font-black">Banco de imágenes para reemplazar placeholders</h3>
          <div className="mt-5 grid gap-3">
            {imagePrompts.map((prompt) => (
              <p key={prompt} className="rounded-2xl bg-cream/85 p-4 text-sm font-semibold leading-6 text-moss/72">
                {prompt}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Badge({ icon: Icon, label }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
      <Icon className="h-5 w-5 text-sun" />
      <span className="font-bold">{label}</span>
    </div>
  );
}
