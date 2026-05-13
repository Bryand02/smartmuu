import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { assets } from "../data/mockData";
import VisualAsset from "./VisualAsset";

const riskStyles = {
  bajo: "bg-leaf/15 text-leaf",
  medio: "bg-sun/25 text-soil",
  alto: "bg-clay/15 text-clay",
};

export default function Explore({ onSelectAsset, selectedAsset }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-leaf">Catálogo de activos</p>
          <h2 className="mt-2 text-3xl font-black sm:text-4xl">Compra, apadrina y mira crecer.</h2>
        </div>
        <p className="max-w-xl text-sm leading-6 text-moss/65">
          Activos simulados para demo con precios, mensualidades, producción y nivel de riesgo listos para reemplazar por datos reales.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {assets.map((asset) => {
          const Icon = asset.icon;
          const isSelected = selectedAsset?.id === asset.id;
          return (
            <article
              key={asset.id}
              className={`group rounded-[1.7rem] border bg-white/68 p-3 shadow-soft backdrop-blur transition hover:-translate-y-1 ${
                isSelected ? "border-meadow ring-4 ring-leaf/15" : "border-white/75"
              }`}
            >
              <VisualAsset icon={Icon} palette={asset.palette} label={asset.type} />
              <div className="p-3">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-black">{asset.name}</h3>
                    <p className="mt-1 text-sm text-moss/62">{asset.microcopy}</p>
                  </div>
                  <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-black uppercase ${riskStyles[asset.risk]}`}>
                    {asset.risk}
                  </span>
                </div>
                <dl className="grid grid-cols-2 gap-3 text-sm">
                  <Info label="Precio inicial" value={asset.price} />
                  <Info label="Mensualidad" value={asset.monthly} />
                  <Info label="Retorno" value={asset.returnTime} />
                  <Info label="Producción" value={asset.production} />
                </dl>
                <button
                  onClick={() => onSelectAsset(asset)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-moss px-4 py-3 font-black text-cream transition group-hover:bg-meadow"
                >
                  {isSelected ? <CheckCircle2 className="h-5 w-5" /> : <ArrowUpRight className="h-5 w-5" />}
                  Comprar / Apadrinar
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-2xl bg-cream/80 p-3">
      <dt className="text-[11px] font-black uppercase tracking-[0.14em] text-moss/45">{label}</dt>
      <dd className="mt-1 font-extrabold text-moss">{value}</dd>
    </div>
  );
}
