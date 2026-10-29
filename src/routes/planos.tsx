import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, ArrowRight } from "lucide-react";
import { Page, PageIntro } from "@/components/site/Page";

const plans = [
  {
    name: "Padrão Terra-Cota",
    tagline: "Para quem quer constância com um acompanhamento bem estruturado.",
    price: "R$ 829,90",
    detail: "20 marmitas com almoço",
    cadence: "Consulta com nutricionista a cada 30 dias",
    features: ["20 marmitas prontas para o almoço", "Consulta inicial com nutricionista", "Consulta com nutricionista a cada 30 dias", "Foco em praticidade e rotina equilibrada"],
  },
  {
    name: "Premium Terra-Cota",
    tagline: "A experiência mais completa para quem quer um cuidado mais próximo, mais presença nutricional e uma rotina realmente premium.",
    price: "R$ 1.529,90",
    detail: "40 marmitas com almoço e janta",
    cadence: "Consulta com nutricionista a cada 15 dias",
    features: ["40 marmitas com almoço e jantar", "Consulta inicial com nutricionista", "Acompanhamento mais próximo a cada 15 dias", "Mais variedade, mais suporte e um padrão superior de atendimento"],
  },
] as const;

export const Route = createFileRoute("/planos")({ component: Plans });

function Plans() {
  const [selectedPlan, setSelectedPlan] = useState(1);

  return <Page>
    <PageIntro eyebrow="Nossos planos" title="Escolha o plano que combina com a sua rotina e com o nível de acompanhamento que você quer." text="Os dois planos incluem consulta com nutricionista e foram pensados para oferecer praticidade, constância e um suporte real no dia a dia." />
    <section className="py-16 lg:py-24"><div className="mx-auto grid max-w-7xl gap-6 px-5 lg:grid-cols-2 lg:px-8">{plans.map((plan, index) => {
      const isSelected = selectedPlan === index;
      const isPremium = index === 1;
      return <article key={plan.name} className={`surface-card relative flex flex-col rounded-3xl p-8 ${isSelected ? "border-leaf bg-leaf-soft ring-2 ring-leaf/30 shadow-[var(--shadow-lift)]" : ""} ${isPremium ? "border-leaf/50 bg-[linear-gradient(180deg,rgba(255,255,255,.9),rgba(237,246,235,.92))]" : ""}`}>
        {isPremium && <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-leaf px-4 py-1.5 text-xs font-bold text-primary-foreground shadow-[var(--shadow-soft)]">Experiência premium completa</span>}
        <div className="flex items-start justify-between gap-3"><div><h2 className="text-2xl text-cocoa">{plan.name}</h2><p className="mt-2 text-sm text-muted-foreground">{plan.tagline}</p></div>{isSelected && <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-leaf text-primary-foreground"><Check className="h-4 w-4" /></span>}</div>
        <div className={`mt-6 rounded-3xl px-5 py-5 text-center ${isPremium ? "border border-leaf/30 bg-leaf text-primary-foreground shadow-[var(--shadow-soft)]" : "border border-dashed border-leaf/40 bg-background/60"}`}><p className={`font-display text-3xl ${isPremium ? "text-primary-foreground" : "text-cocoa"}`}>{plan.price}</p><p className={`mt-2 text-sm ${isPremium ? "text-primary-foreground/85" : "text-muted-foreground"}`}>{plan.detail}</p><p className={`mt-1 text-xs ${isPremium ? "text-primary-foreground/75" : "text-muted-foreground"}`}>{plan.cadence}</p></div>
        <ul className="mt-6 flex-1 space-y-3">{plan.features.map((feature) => <li key={feature} className="flex gap-2.5 text-sm"><Check className="h-4 w-4 shrink-0 text-leaf" />{feature}</li>)}</ul>
        <button type="button" onClick={() => setSelectedPlan(index)} aria-pressed={isSelected} className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-all hover:-translate-y-0.5 ${isSelected ? "bg-leaf text-primary-foreground" : "border border-leaf bg-card text-secondary-foreground hover:bg-leaf-soft"}`}>{isSelected ? "Plano selecionado" : "Selecionar plano"} <ArrowRight className="h-4 w-4" /></button>
      </article>;
    })}</div></section>
  </Page>;
}
