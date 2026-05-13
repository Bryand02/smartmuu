import { Radio } from "lucide-react";

export default function CameraFeed({ feed, compact = false }) {
  const now = new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

  return (
    <div className={`relative overflow-hidden rounded-[1.6rem] bg-moss shadow-soft ${compact ? "min-h-[230px]" : "min-h-[300px]"}`}>
      <div className="absolute inset-0 camera-noise" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(244,197,66,0.26),transparent_28%),linear-gradient(135deg,rgba(95,166,66,0.62),rgba(31,79,45,0.92))]" />
      <div className="absolute left-5 top-5 z-10 flex items-center gap-2 rounded-full bg-red-500 px-3 py-1 text-xs font-black text-white shadow-lg">
        <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
        LIVE
      </div>
      <div className="absolute right-5 top-5 z-10 rounded-full bg-black/30 px-3 py-1 text-xs font-bold text-white backdrop-blur">
        {now}
      </div>
      <div className="relative z-10 flex min-h-[inherit] flex-col justify-end p-5 text-cream">
        <div className="mb-6 grid grid-cols-5 gap-2 opacity-55">
          {Array.from({ length: 20 }).map((_, index) => (
            <span key={index} className="h-10 rounded-xl border border-white/15 bg-white/5" />
          ))}
        </div>
        <div className="flex items-end justify-between gap-3">
          <div>
            <h3 className="text-2xl font-black">{feed.name}</h3>
            <p className="mt-1 text-sm font-semibold text-cream/68">{feed.location}</p>
          </div>
          <div className="rounded-2xl bg-white/12 p-3 text-right backdrop-blur">
            <Radio className="ml-auto h-5 w-5 text-sun" />
            <p className="mt-1 text-xs font-black uppercase tracking-[0.14em] text-cream/55">Online {feed.signal}%</p>
          </div>
        </div>
      </div>
    </div>
  );
}
