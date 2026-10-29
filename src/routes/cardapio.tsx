import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Beef, Flame, Leaf, Wheat, type LucideIcon } from "lucide-react";
import { Page, PageIntro } from "@/components/site/Page";
import dish1 from "@/assets/dish-1.jpg"; import dish2 from "@/assets/dish-2.jpg"; import dish3 from "@/assets/dish-3.jpg"; import dish4 from "@/assets/dish-4.jpg"; import dish5 from "@/assets/dish-5.jpg"; import dish6 from "@/assets/dish-6.jpg";

const dishes = [
  { name: "Frango grelhado com arroz integral", category: "Almoço", image: dish1, description: "Composição da marmita – 400 g", calories: 501, protein: 50, carbs: 47, nutritionNote: "" },
  { name: "Peixe branco com purê de abóbora", category: "Jantar", image: dish2, description: "Composição da marmita – 400 g", calories: 319, protein: 46, carbs: 16, nutritionNote: "" },
  { name: "Bowl de grão-de-bico e abóbora", category: "Vegetarianas", image: dish3, description: "Composição da marmita – 400 g", calories: 464, protein: 21, carbs: 65, nutritionNote: "" },
  { name: "Carne magra com lentilha", category: "Proteicas", image: dish4, description: "Composição da marmita – 400 g", calories: 557, protein: 53, carbs: 36, nutritionNote: "" },
  { name: "Peixe com cuscuz marroquino", category: "Equilibradas", image: dish5, description: "Composição da marmita – 400 g", calories: 438, protein: 46, carbs: 43, nutritionNote: "Informação nutricional estimada" },
  { name: "Almôndegas de peru com abobrinha", category: "Jantar", image: dish6, description: "Composição da marmita – 400 g", calories: 371, protein: 46, carbs: 10, nutritionNote: "" },
] as const;

const categories = ["Todos", "Almoço", "Jantar", "Vegetarianas", "Proteicas", "Equilibradas"];
export const Route = createFileRoute("/cardapio")({ component: Menu });

function Menu() {
  const [category, setCategory] = useState("Todos");
  const filtered = category === "Todos" ? dishes : dishes.filter((dish) => dish.category === category);

  return <Page>
    <PageIntro eyebrow="Cardápio" title="Opções pensadas para apoiar o seu plano alimentar." text="Refeições equilibradas com informações claras para facilitar escolhas alinhadas aos seus objetivos." />
    <section className="pb-16 pt-6 lg:pb-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="rounded-[2rem] border border-leaf/30 bg-leaf-soft/65 p-5 sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="flex items-center gap-2 text-xs font-bold tracking-[.16em] text-secondary-foreground uppercase"><Leaf className="h-4 w-4" />Escolha sua refeição</p><p className="mt-2 text-sm text-secondary-foreground/80">Pensado para facilitar o acompanhamento nutricional no dia a dia.</p></div><span className="w-fit rounded-full bg-card px-4 py-2 text-sm font-medium text-secondary-foreground shadow-[var(--shadow-soft)]">{filtered.length} opções no cardápio</span></div>
          <div className="mt-6 flex flex-wrap gap-2.5">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} aria-pressed={category === item} className={`rounded-full border px-4 py-2.5 text-sm font-medium transition-all ${category === item ? "border-leaf bg-leaf text-primary-foreground shadow-[var(--shadow-soft)]" : "border-leaf/30 bg-card text-secondary-foreground hover:-translate-y-0.5 hover:border-leaf hover:bg-background"}`}>{item}</button>)}</div>
        </div>
        <div className="menu-board mt-10 rounded-[2.5rem] p-4 sm:p-6 lg:p-8"><div className="mb-7 flex flex-col gap-3 border-b border-clay/20 pb-6 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-bold tracking-[.18em] text-clay uppercase">TerraCota seleciona</p><h2 className="mt-2 text-2xl text-cocoa sm:text-3xl">Refeições pensadas para o seu plano</h2></div><p className="max-w-sm text-sm leading-relaxed text-muted-foreground">Escolha a combinação que mais combina com sua orientação nutricional.</p></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((dish) => <article key={dish.name} className="menu-dish-card group overflow-hidden rounded-3xl bg-card"><div className="relative aspect-4/3 overflow-hidden"><img src={dish.image} alt={dish.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /><span className="absolute left-4 top-4 rounded-full bg-card/95 px-3 py-1.5 text-xs font-bold tracking-wide text-clay shadow-[var(--shadow-soft)]">{dish.category}</span></div><div className="p-6"><h3 className="text-xl leading-snug text-cocoa">{dish.name}</h3><p className="mt-2 min-h-11 text-sm leading-relaxed text-muted-foreground">{dish.description}</p>{dish.nutritionNote ? <p className="mt-3 text-[0.65rem] font-bold tracking-[.14em] text-secondary-foreground uppercase">{dish.nutritionNote}</p> : null}<div className="mt-4 rounded-2xl bg-leaf-soft/55 px-4 py-3.5"><p className="text-[0.68rem] font-bold tracking-[.14em] text-secondary-foreground uppercase">Informação nutricional</p><dl className="mt-3 grid grid-cols-3 gap-2"><Nutrition icon={Flame} label="Calorias" value={`${dish.calories} kcal`} /><Nutrition icon={Beef} label="Proteínas" value={`${dish.protein} g`} /><Nutrition icon={Wheat} label="Carboidratos" value={`${dish.carbs} g`} /></dl></div><p className="mt-4 text-xs font-medium text-clay">Alinhado ao acompanhamento nutricional</p></div></article>)}</div></div>
      </div>
    </section>
  </Page>;
}

function Nutrition({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) { return <div><dt className="flex items-center gap-1 text-[0.68rem] text-muted-foreground"><Icon className="h-3.5 w-3.5 text-leaf" />{label}</dt><dd className="mt-1 text-sm font-bold text-cocoa">{value}</dd></div>; }
