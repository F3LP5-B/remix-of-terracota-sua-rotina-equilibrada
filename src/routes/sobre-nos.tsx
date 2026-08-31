import { createFileRoute } from "@tanstack/react-router";
import { Heart, Target, Recycle, Users, Sparkles, ArrowRight } from "lucide-react";
import { Page, PageIntro } from "@/components/site/Page";

const values = [
  ["Cuidado", "Escolhas saudáveis sem complicar o dia.", Heart],
  ["Do seu jeito", "Planos que acompanham seu ritmo.", Target],
  ["Consciência", "Mais sabor, menos descarte.", Recycle],
] as const;

export const Route = createFileRoute("/sobre-nos")({ component: About });

function About() {
  return <Page>
    <PageIntro eyebrow="Sobre nós" title="Cuidar de você também pode ser leve." text="A TerraCota nasceu de uma ideia simples: fazer a alimentação saudável caber na vida real." />

    <section className="py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:px-8">
        <div className="rounded-[2rem] bg-cocoa p-8 text-primary-foreground shadow-[var(--shadow-lift)] sm:p-10">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-clay text-primary-foreground"><Sparkles className="h-5 w-5" /></span>
          <p className="mt-8 font-display text-3xl leading-tight sm:text-4xl">Mais do que uma marmita: uma pausa de cuidado no seu dia.</p>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-primary-foreground/70 sm:text-base">Pensamos em refeições gostosas, práticas e feitas para a sua rotina — sem fórmulas rígidas ou complicação.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {values.map(([title, text, Icon], index) => <article key={title} className="group flex gap-4 rounded-3xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-clay/50 hover:shadow-[var(--shadow-soft)]"><span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${index === 1 ? "bg-leaf-soft text-secondary-foreground" : "bg-clay-soft text-cocoa"}`}><Icon className="h-5 w-5" /></span><div><h2 className="font-display text-xl text-cocoa">{title}</h2><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p></div></article>)}
        </div>
      </div>
    </section>

    <section className="border-y border-border bg-sand py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
          <div><span className="text-xs font-semibold tracking-[.16em] text-clay uppercase">Projeto Vitrine</span><h2 className="mt-4 text-3xl leading-tight text-cocoa sm:text-4xl">Feito por estudantes, pensado para pessoas.</h2></div>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">Somos uma equipe que acredita que uma rotina equilibrada não precisa exigir mais tempo. A TerraCota une praticidade, sabor e escolhas mais conscientes em cada entrega.</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {["Alimentação que acolhe", "Rotinas possíveis", "Embalagens que voltam"].map((item, index) => <div key={item} className="flex items-center gap-3 rounded-2xl border border-border bg-background px-5 py-4"><span className="font-display text-2xl text-clay">0{index + 1}</span><span className="text-sm font-medium text-cocoa">{item}</span></div>)}
        </div>
        <a href="/contato" className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-clay transition-colors hover:text-cocoa">Conheça a TerraCota <ArrowRight className="h-4 w-4" /></a>
      </div>
    </section>

    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><span className="inline-flex items-center gap-2 rounded-full bg-leaf-soft px-3.5 py-1.5 text-xs font-medium tracking-wide text-secondary-foreground uppercase"><Users className="h-3.5 w-3.5" />Nossa equipe</span><h2 className="mt-4 text-3xl text-cocoa sm:text-4xl">Pessoas por trás da ideia.</h2></div><p className="max-w-sm text-sm leading-relaxed text-muted-foreground">Espaço reservado para apresentar os integrantes do projeto.</p></div><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[1, 2, 3, 4].map((member) => <div key={member} className="group overflow-hidden rounded-3xl border border-border bg-card"><div className="grid aspect-[5/4] place-items-center bg-sand transition-colors group-hover:bg-clay-soft"><span className="grid h-14 w-14 place-items-center rounded-full bg-card text-cocoa shadow-[var(--shadow-soft)]"><Users className="h-6 w-6" /></span></div><div className="p-5"><p className="text-xs font-medium tracking-wide text-clay uppercase">Equipe TerraCota</p><p className="mt-1 font-display text-lg text-cocoa">Integrante {member}</p></div></div>)}</div></div>
    </section>
  </Page>;
}
