import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Target, Users, BarChart3, MessageSquareQuote } from "lucide-react";
import { Page } from "@/components/site/Page";
import { Reveal } from "@/components/site/Reveal";
import heroMeal from "@/assets/hero-meal.jpg";
import dish1 from "@/assets/dish-1.jpg";
import dish2 from "@/assets/dish-2.jpg";

export const Route = createFileRoute("/")({ component: Home });

const highlights = [
  ["Nutrição integrada", "Plano alimentar e nutricionista no mesmo lugar, com acompanhamento contínuo.", Users],
  ["Objetivos reais", "Estrutura para perda de peso, reeducação alimentar e rotina equilibrada.", Target],
  ["Praticidade", "Uma solução simples, acessível e eficiente para o dia a dia.", BarChart3],
] as const;

function Home() {
  return <Page>
    <section className="relative overflow-hidden bg-sand pb-20 pt-16 lg:pb-28 lg:pt-24">
      <div aria-hidden className="absolute -right-32 -top-24 h-96 w-96 rounded-full bg-clay-soft/60 blur-3xl" />
      <div aria-hidden className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-leaf-soft/70 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-leaf-soft px-3.5 py-1.5 text-xs font-semibold tracking-[.14em] text-secondary-foreground uppercase"><Sparkles className="h-3.5 w-3.5" />Alimentação personalizada</span>
          <h1 className="mt-6 max-w-xl text-4xl leading-[1.08] text-cocoa sm:text-5xl lg:text-6xl">Plano alimentar, nutrição e praticidade em um só lugar.</h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">Alimentação saudável personalizada e acompanhamento nutricional para trazer mais equilíbrio e constância à sua rotina.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row"><a href="/planos" className="inline-flex items-center justify-center gap-2 rounded-full bg-clay px-7 py-4 text-sm font-medium text-primary-foreground shadow-[var(--shadow-lift)] transition-all hover:-translate-y-0.5 hover:brightness-110">Ver planos alimentares <ArrowRight className="h-4 w-4" /></a><a href="/como-funciona" className="inline-flex items-center justify-center gap-2 rounded-full border border-clay/40 bg-card px-7 py-4 text-sm font-medium text-cocoa transition-all hover:-translate-y-0.5 hover:border-clay">Entender o acompanhamento</a></div>
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">{[["1 lugar", "Plano + nutricionista"], ["3 frentes", "Peso, rotina e saúde"], ["100%", "Personalizado"]].map(([number, label]) => <div key={label}><dt className="font-display text-2xl text-clay">{number}</dt><dd className="mt-1 text-xs text-muted-foreground">{label}</dd></div>)}</dl>
        </div>
        <div className="relative lg:pl-5"><div className="overflow-hidden rounded-[2.5rem] border border-border bg-card p-2 shadow-[var(--shadow-lift)]"><img src={heroMeal} alt="Alimentação saudável personalizada da TerraCota" className="aspect-[4/4.5] w-full rounded-[2rem] object-cover" /></div><div className="absolute -bottom-6 left-0 flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 shadow-[var(--shadow-soft)] sm:left-8"><span className="grid h-10 w-10 place-items-center rounded-full bg-leaf-soft text-secondary-foreground"><Users className="h-5 w-5" /></span><div><p className="text-sm font-medium text-cocoa">Nutricionista e plano juntos</p><p className="text-xs text-muted-foreground">Acompanhamento contínuo em um só fluxo</p></div></div></div>
      </div>
    </section>

    <Reveal as="section" className="py-16 lg:py-24"><div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><span className="text-xs font-semibold tracking-[.16em] text-clay uppercase">O diferencial TerraCota</span><h2 className="mt-4 max-w-xl text-3xl leading-tight text-cocoa sm:text-4xl">Acompanhamento nutricional que acompanha a sua rotina.</h2></div><a href="/sobre-nos" className="inline-flex items-center gap-2 text-sm font-medium text-clay">Conheça nossa proposta <ArrowRight className="h-4 w-4" /></a></div><div className="mt-10 grid items-stretch gap-5 sm:grid-cols-3">{highlights.map(([title, text, Icon]) => <article key={title} className="surface-card h-full rounded-3xl p-7"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-clay-soft text-cocoa"><Icon className="h-5 w-5" /></span><h3 className="mt-6 text-xl text-cocoa">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p></article>)}</div></div></Reveal>

    <Reveal as="section" className="border-y border-border bg-cocoa py-16 text-primary-foreground lg:py-20"><div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:px-8"><div><span className="text-xs font-semibold tracking-[.16em] text-leaf-soft uppercase">Do cardápio para a sua rotina</span><h2 className="mt-4 max-w-md text-3xl leading-tight sm:text-4xl">Refeições bonitas, equilibradas e pensadas para você.</h2><p className="mt-5 max-w-md text-sm leading-relaxed text-primary-foreground/80">Conheça algumas combinações do nosso cardápio e descubra como a praticidade pode caminhar junto com seus objetivos.</p><a href="/cardapio" className="mt-7 inline-flex items-center gap-2 rounded-full bg-leaf px-5 py-3 text-sm font-medium text-primary-foreground transition-all hover:-translate-y-0.5 hover:brightness-110">Explorar cardápio <ArrowRight className="h-4 w-4" /></a></div><div className="grid gap-4 sm:grid-cols-2"><div className="group overflow-hidden rounded-[1.75rem] bg-card p-2 text-cocoa"><img src={dish1} alt="Frango grelhado com arroz integral" className="aspect-[4/3] w-full rounded-[1.35rem] object-cover transition-transform duration-500 group-hover:scale-[1.03]" /><p className="px-3 pb-2 pt-4 font-display text-xl">Frango grelhado</p></div><div className="group overflow-hidden rounded-[1.75rem] bg-card p-2 text-cocoa sm:translate-y-8"><img src={dish2} alt="Peixe branco com purê de abóbora" className="aspect-[4/3] w-full rounded-[1.35rem] object-cover transition-transform duration-500 group-hover:scale-[1.03]" /><p className="px-3 pb-2 pt-4 font-display text-xl">Peixe com purê</p></div></div></div></Reveal>

    <section className="border-y border-border bg-sand py-12"><div className="mx-auto grid max-w-7xl gap-6 px-5 sm:grid-cols-3 lg:px-8"><p className="font-display text-xl text-cocoa">Mais clareza para decidir o que faz sentido para você.</p><p className="text-sm leading-relaxed text-muted-foreground">Você define seus objetivos. A TerraCota integra cardápio, plano e orientação nutricional para facilitar o caminho.</p><a href="/contato" className="inline-flex items-center gap-2 self-center text-sm font-medium text-clay">Falar com a TerraCota <ArrowRight className="h-4 w-4" /></a></div></section>

    <section className="bg-leaf-soft py-16 lg:py-20"><div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[.75fr_1.25fr] lg:items-center lg:px-8"><div><span className="grid h-12 w-12 place-items-center rounded-2xl bg-clay text-primary-foreground"><MessageSquareQuote className="h-5 w-5" /></span><p className="mt-5 font-display text-2xl leading-snug text-cocoa">Quando o nutricionista, o plano e a prática caminham juntos, manter constância fica mais simples.</p></div><div className="rounded-3xl border border-secondary-foreground/10 bg-card/70 p-7"><p className="font-display text-xl leading-relaxed text-cocoa">“A TerraCota organiza alimentação personalizada com acompanhamento contínuo em um único lugar.”</p><p className="mt-5 text-xs font-medium tracking-wide text-secondary-foreground uppercase">Proposta TerraCota</p></div></div></section>
  </Page>;
}
