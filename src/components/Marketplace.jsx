import { ArrowRightLeft, Banknote, PackagePlus, Repeat2, ShoppingBasket } from "lucide-react";
import { marketProducts } from "../data/mockData";

export default function Marketplace() {
  const actions = [
    { label: "Vender huevos", icon: Banknote },
    { label: "Reclamar huevos", icon: PackagePlus },
    { label: "Reinvertir ganancias", icon: Repeat2 },
    { label: "Vender cosecha", icon: ArrowRightLeft },
    { label: "Comprar alimento", icon: ShoppingBasket },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-7 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-leaf">Marketplace</p>
          <h2 className="mt-2 text-3xl font-black sm:text-4xl">Producción que se mueve.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-moss/65">
            Convierte huevos, leche, cosecha y valorización futura en decisiones simples: vender, reclamar, reinvertir o cuidar mejor tus activos.
          </p>
        </div>
        <div className="rounded-[1.5rem] bg-moss p-5 text-cream shadow-soft">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-cream/55">Saldo demo</p>
          <p className="mt-1 text-3xl font-black">$148.000</p>
        </div>
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button key={action.label} className="flex items-center gap-3 rounded-2xl bg-white/70 p-4 text-left font-black shadow-sm transition hover:-translate-y-0.5 hover:bg-white">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-leaf/12 text-meadow">
                <Icon className="h-5 w-5" />
              </span>
              {action.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {marketProducts.map((product) => {
          const Icon = product.icon;
          return (
            <article key={product.name} className="rounded-[1.6rem] border border-white/75 bg-white/70 p-5 shadow-soft">
              <div className="flex items-center justify-between gap-4">
                <span className="grid h-16 w-16 place-items-center rounded-3xl bg-sun/20 text-soil">
                  <Icon className="h-8 w-8" />
                </span>
                <span className="rounded-full bg-leaf/12 px-3 py-1 text-xs font-black uppercase tracking-[0.14em] text-leaf">Disponible</span>
              </div>
              <h3 className="mt-5 text-xl font-black">{product.name}</h3>
              <p className="mt-2 text-2xl font-black text-meadow">{product.price}</p>
              <button className="mt-5 w-full rounded-2xl bg-moss px-4 py-3 font-black text-cream transition hover:bg-meadow">
                {product.action}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
