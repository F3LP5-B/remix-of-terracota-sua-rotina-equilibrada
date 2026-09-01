import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, ArrowRight } from "lucide-react";
import { Page, PageIntro } from "@/components/site/Page";

const plans = [
  ["Começo Leve", "Para iniciar no seu ritmo", ["5 refeições", "Opções variadas", "Entrega programada"]],
  ["Rotina Equilibrada", "A escolha ideal para a semana", ["10 refeições", "Refeições personalizadas", "Entrega programada", "Maior variedade"]],
  ["Semana Completa", "Para deixar o mês mais prático", ["20 refeições", "Personalização completa", "Entrega programada", "Melhor custo-benefício"]],
] as const;

export const Route = createFileRoute("/planos")({ component: Plans });

function Plans() {
  const [selectedPlan, setSelectedPlan] = useState(1);

  return <Page>
    <PageIntro eyebrow="Nossos planos" title="Escolha o ritmo que combina com a sua semana." text="Todos os planos podem ser ajustados de acordo com suas preferências, restrições e objetivos." />
    <section className="py-16 lg:py-24"><div className="mx-auto grid max-w-7xl gap-6 px-5 lg:grid-cols-3 lg:px-8">{plans.map(([name, tagline, features], index) => {
      const isSelected = selectedPlan === index;
      const isRecommended = index === 1;
      return <article key={name} className={`surface-card relative flex flex-col rounded-3xl p-8 ${isSelected ? "border-leaf bg-leaf-soft ring-2 ring-leaf/30 shadow-[var(--shadow-lift)]" : ""} ${isRecommended ? "lg:-translate-y-4" : ""}`}>
        {isRecommended && <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-leaf px-4 py-1.5 text-xs font-bold text-primary-foreground shadow-[var(--shadow-soft)]">Mais escolhido</span>}
        <div className="flex items-start justify-between gap-3"><div><h2 className="text-2xl text-cocoa">{name}</h2><p className="mt-2 text-sm text-muted-foreground">{tagline}</p></div>{isSelected && <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-leaf text-primary-foreground"><Check className="h-4 w-4" /></span>}</div>
        <div className="mt-6 rounded-2xl border border-dashed border-leaf/40 bg-background/60 px-4 py-4 text-center"><p className="font-display text-lg text-cocoa">Valor sob consulta</p><p className="mt-1 text-xs text-muted-foreground">Plano personalizado para sua rotina</p></div>
        <ul className="mt-6 flex-1 space-y-3">{features.map((feature) => <li key={feature} className="flex gap-2.5 text-sm"><Check className="h-4 w-4 shrink-0 text-leaf" />{feature}</li>)}</ul>
        <button type="button" onClick={() => setSelectedPlan(index)} aria-pressed={isSelected} className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-all hover:-translate-y-0.5 ${isSelected ? "bg-leaf text-primary-foreground" : "border border-leaf bg-card text-secondary-foreground hover:bg-leaf-soft"}`}>{isSelected ? "Plano selecionado" : "Selecionar plano"} <ArrowRight className="h-4 w-4" /></button>
      </article>;
    })}</div></section>
  </Page>;
}
