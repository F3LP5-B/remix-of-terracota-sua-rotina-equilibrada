import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Leaf,
  Target,
  ClipboardList,
  Truck,
  Recycle,
  Salad,
  Sparkles,
  Check,
  ArrowRight,
  Quote,
  Instagram,
  MessageCircle,
  Mail,
  Utensils,
  Droplets,
  PackageCheck,
  Users,
} from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Reveal } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

import heroMeal from "@/assets/hero-meal.jpg";
import sustainability from "@/assets/sustainability.jpg";
import dish1 from "@/assets/dish-1.jpg";
import dish2 from "@/assets/dish-2.jpg";
import dish3 from "@/assets/dish-3.jpg";
import dish4 from "@/assets/dish-4.jpg";
import dish5 from "@/assets/dish-5.jpg";
import dish6 from "@/assets/dish-6.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TerraCota — Alimentação saudável e personalizada" },
      {
        name: "description",
        content:
          "TerraCota: refeições prontas e planos alimentares personalizados, com embalagens reutilizáveis. Projeto Vitrine — EFG.",
      },
      { property: "og:title", content: "TerraCota — Sua alimentação saudável, do seu jeito" },
      {
        property: "og:description",
        content:
          "Refeições personalizadas para transformar uma alimentação equilibrada em uma rotina simples, prática e possível.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const steps = [
  {
    n: "01",
    title: "Conheça seu objetivo",
    text: "O cliente informa suas preferências, necessidades e objetivos.",
    Icon: Target,
  },
  {
    n: "02",
    title: "Monte seu plano",
    text: "A TerraCota oferece opções de planos alimentares personalizados.",
    Icon: ClipboardList,
  },
  {
    n: "03",
    title: "Receba suas refeições",
    text: "As marmitas são preparadas e entregues de forma prática.",
    Icon: Truck,
  },
  {
    n: "04",
    title: "Devolva e reutilize",
    text: "Após o consumo, as embalagens podem ser devolvidas para higienização e reutilização.",
    Icon: Recycle,
  },
];

const plans = [
  {
    name: "Plano Essencial",
    tagline: "Para começar com leveza",
    features: ["5 refeições", "Opções variadas", "Entrega programada"],
    highlight: false,
  },
  {
    name: "Plano Equilíbrio",
    tagline: "O favorito da rotina",
    features: [
      "10 refeições",
      "Refeições personalizadas",
      "Entrega programada",
      "Maior variedade",
    ],
    highlight: true,
  },
  {
    name: "Plano Completo",
    tagline: "Para o mês inteiro",
    features: [
      "20 refeições",
      "Personalização completa",
      "Entrega programada",
      "Melhor custo-benefício",
    ],
    highlight: false,
  },
];

const categories = ["Todos", "Almoço", "Jantar", "Vegetarianas", "Proteicas", "Equilibradas"];

const dishes = [
  {
    name: "Frango grelhado com arroz integral",
    category: "Almoço",
    image: dish1,
    description: "Peito de frango grelhado, arroz integral e legumes no vapor.",
    nutrition: { kcal: "480 kcal", prot: "38 g proteína", carb: "44 g carboidrato" },
  },
  {
    name: "Peixe branco com purê de abóbora",
    category: "Jantar",
    image: dish2,
    description: "Filé de peixe assado, purê rústico de abóbora e aspargos.",
    nutrition: { kcal: "410 kcal", prot: "34 g proteína", carb: "28 g carboidrato" },
  },
  {
    name: "Bowl de grão-de-bico e abóbora",
    category: "Vegetarianas",
    image: dish3,
    description: "Grão-de-bico, abóbora assada, folhas verdes e molho de tahine.",
    nutrition: { kcal: "455 kcal", prot: "19 g proteína", carb: "56 g carboidrato" },
  },
  {
    name: "Carne magra com lentilha",
    category: "Proteicas",
    image: dish4,
    description: "Tiras de carne grelhada, lentilha temperada e vagem crocante.",
    nutrition: { kcal: "520 kcal", prot: "44 g proteína", carb: "38 g carboidrato" },
  },
  {
    name: "Peixe com cuscuz marroquino",
    category: "Equilibradas",
    image: dish5,
    description: "Peixe grelhado com cuscuz, tomate, pepino e hortelã.",
    nutrition: { kcal: "440 kcal", prot: "31 g proteína", carb: "47 g carboidrato" },
  },
  {
    name: "Almôndegas de peru com abobrinha",
    category: "Jantar",
    image: dish6,
    description: "Almôndegas de peru ao molho leve com espaguete de abobrinha.",
    nutrition: { kcal: "395 kcal", prot: "33 g proteína", carb: "22 g carboidrato" },
  },
];

const cycle = [
  { title: "Entrega", text: "Sua refeição chega na embalagem TerraCota.", Icon: Truck },
  { title: "Consumo", text: "Você aproveita a refeição na sua rotina.", Icon: Utensils },
  { title: "Devolução", text: "A embalagem volta para a TerraCota.", Icon: PackageCheck },
  { title: "Higienização", text: "Fazemos a limpeza e a inspeção de cada peça.", Icon: Droplets },
  { title: "Reutilização", text: "A embalagem entra novamente em circulação.", Icon: Recycle },
];

const differentials = [
  {
    title: "Alimentação equilibrada",
    text: "Refeições pensadas para facilitar uma rotina alimentar saudável.",
    Icon: Salad,
  },
  {
    title: "Personalização",
    text: "Opções adaptadas aos objetivos e preferências do cliente.",
    Icon: Target,
  },
  {
    title: "Praticidade",
    text: "Receba suas refeições sem precisar preparar tudo em casa.",
    Icon: Truck,
  },
  {
    title: "Sustentabilidade",
    text: "Sistema de embalagens reutilizáveis que reduz o desperdício.",
    Icon: Recycle,
  },
];

const testimonials = [
  {
    quote: "A TerraCota deixou minha rotina muito mais prática!",
    author: "Cliente TerraCota",
    role: "Assina o Plano Equilíbrio",
  },
  {
    quote:
      "Finalmente consegui manter uma alimentação equilibrada sem passar horas na cozinha.",
    author: "Cliente TerraCota",
    role: "Assina o Plano Completo",
  },
  {
    quote: "Devolver as embalagens virou hábito aqui em casa. Comida boa e menos lixo.",
    author: "Cliente TerraCota",
    role: "Assina o Plano Essencial",
  },
];

function SectionTitle({
  eyebrow,
  title,
  text,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  center?: boolean;
}) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full bg-leaf-soft px-3.5 py-1.5 text-xs font-medium tracking-wide text-secondary-foreground uppercase">
          <Leaf className="h-3.5 w-3.5" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-3xl leading-tight text-cocoa sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {text && <p className="mt-4 text-base leading-relaxed text-muted-foreground">{text}</p>}
    </div>
  );
}

function Index() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [openDish, setOpenDish] = useState<string | null>(null);
  const [objetivo, setObjetivo] = useState("");
  const [sent, setSent] = useState(false);

  const filtered =
    activeCategory === "Todos" ? dishes : dishes.filter((d) => d.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* HERO */}
        <section id="inicio" className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24">
          <div
            aria-hidden
            className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-clay-soft/60 blur-3xl"
          />
          <div
            aria-hidden
            className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-leaf-soft/70 blur-3xl"
          />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium tracking-wide text-cocoa uppercase">
                <Sparkles className="h-3.5 w-3.5 text-clay" />
                Refeições prontas e planos personalizados
              </span>
              <h1 className="mt-6 text-4xl leading-[1.08] text-cocoa sm:text-5xl lg:text-6xl">
                Sua alimentação saudável, do seu jeito.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Refeições personalizadas para transformar uma alimentação equilibrada em uma rotina
                simples, prática e possível.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#planos"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-clay px-7 py-4 text-sm font-medium text-primary-foreground shadow-[var(--shadow-soft)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
                >
                  Conheça nossos planos
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#como-funciona"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-clay/40 bg-card px-7 py-4 text-sm font-medium text-cocoa transition-all hover:-translate-y-0.5 hover:border-clay hover:bg-muted"
                >
                  Como funciona?
                </a>
              </div>
              <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
                {[
                  ["100%", "Personalizável"],
                  ["Zero", "Descarte à toa"],
                  ["5 a 20", "Refeições/plano"],
                ].map(([k, v]) => (
                  <div key={v}>
                    <dt className="font-display text-2xl text-clay">{k}</dt>
                    <dd className="mt-1 text-xs text-muted-foreground">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={120}>
              <div className="relative">
                <div className="overflow-hidden rounded-[2.5rem] border border-border shadow-[var(--shadow-lift)]">
                  <img
                    src={heroMeal}
                    alt="Refeição saudável da TerraCota servida em uma tigela de cerâmica terracota"
                    width={1600}
                    height={1200}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 shadow-[var(--shadow-soft)] sm:left-8">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-leaf-soft text-secondary-foreground">
                    <Recycle className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-cocoa">Embalagens reutilizáveis</p>
                    <p className="text-xs text-muted-foreground">Devolva, higienizamos, reutilizamos</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SOBRE A TERRACOTA */}
        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal>
              <SectionTitle
                eyebrow="Sobre a TerraCota"
                title="Mais do que uma marmita. Uma experiência pensada para você."
                center
              />
            </Reveal>
            <Reveal delay={100}>
              <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
                <p className="rounded-3xl bg-sand p-8 text-base leading-relaxed text-muted-foreground">
                  A TerraCota nasceu para mostrar que uma alimentação saudável não precisa ser
                  difícil ou cansativa. Nosso objetivo é transformar a alimentação em uma jornada
                  mais simples, prática e adaptada à realidade de cada pessoa.
                </p>
                <p className="rounded-3xl bg-leaf-soft p-8 text-base leading-relaxed text-secondary-foreground">
                  Oferecemos refeições preparadas de acordo com diferentes objetivos e necessidades,
                  unindo sabor, qualidade e praticidade.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* COMO FUNCIONA */}
        <section id="como-funciona" className="bg-sand py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal>
              <SectionTitle
                eyebrow="Como funciona"
                title="Quatro etapas simples até a sua rotina mais leve."
              />
            </Reveal>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <Reveal key={s.n} delay={i * 90}>
                  <article className="surface-card h-full rounded-3xl p-7">
                    <div className="flex items-center justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-leaf-soft text-secondary-foreground">
                        <s.Icon className="h-5.5 w-5.5" />
                      </span>
                      <span className="font-display text-2xl text-clay-soft">{s.n}</span>
                    </div>
                    <h3 className="mt-6 text-lg text-cocoa">{s.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* PLANOS */}
        <section id="planos" className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal>
              <SectionTitle
                eyebrow="Nossos planos"
                title="Escolha o ritmo que combina com a sua semana."
                text="Todos os planos podem ser ajustados de acordo com preferências, restrições e objetivos."
                center
              />
            </Reveal>
            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              {plans.map((p, i) => (
                <Reveal key={p.name} delay={i * 90}>
                  <article
                    className={cn(
                      "surface-card flex h-full flex-col rounded-3xl p-8",
                      p.highlight && "border-clay/60 bg-sand",
                    )}
                  >
                    {p.highlight && (
                      <span className="mb-4 w-fit rounded-full bg-clay px-3 py-1 text-xs font-medium text-primary-foreground">
                        Mais escolhido
                      </span>
                    )}
                    <h3 className="text-2xl text-cocoa">{p.name}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{p.tagline}</p>

                    <div className="mt-6 rounded-2xl border border-dashed border-clay/40 bg-background/60 px-4 py-4 text-center">
                      <p className="font-display text-lg text-cocoa">Valor sob consulta</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Espaço reservado para o preço do plano
                      </p>
                    </div>

                    <ul className="mt-6 flex-1 space-y-3">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-sm text-foreground">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    <a
                      href="#contato"
                      onClick={() => setObjetivo(p.name)}
                      className={cn(
                        "mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-all hover:-translate-y-0.5",
                        p.highlight
                          ? "bg-clay text-primary-foreground hover:opacity-90"
                          : "border border-clay/40 bg-card text-cocoa hover:border-clay hover:bg-muted",
                      )}
                    >
                      Escolher plano
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CARDÁPIO */}
        <section id="cardapio" className="bg-sand py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal>
              <SectionTitle
                eyebrow="Cardápio"
                title="Refeições preparadas para diferentes momentos do dia."
                text="O cardápio é apenas um exemplo: ele pode ser adaptado às necessidades e preferências de cada cliente."
              />
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-10 flex flex-wrap gap-2.5">
                {categories.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setActiveCategory(c)}
                    className={cn(
                      "rounded-full border px-4.5 py-2.5 text-sm transition-all",
                      activeCategory === c
                        ? "border-clay bg-clay text-primary-foreground"
                        : "border-border bg-card text-muted-foreground hover:border-clay/50 hover:text-cocoa",
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </Reveal>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((d, i) => (
                <Reveal key={d.name} delay={i * 70}>
                  <article className="surface-card h-full overflow-hidden rounded-3xl">
                    <div className="aspect-4/3 overflow-hidden">
                      <img
                        src={d.image}
                        alt={d.name}
                        loading="lazy"
                        width={900}
                        height={900}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <span className="text-xs font-medium tracking-wide text-clay uppercase">
                        {d.category}
                      </span>
                      <h3 className="mt-2 text-lg leading-snug text-cocoa">{d.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {d.description}
                      </p>

                      <div
                        className={cn(
                          "grid overflow-hidden transition-[grid-template-rows,opacity] duration-400",
                          openDish === d.name
                            ? "mt-4 grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0",
                        )}
                      >
                        <div className="min-h-0">
                          <ul className="space-y-2 rounded-2xl bg-leaf-soft px-4 py-4 text-sm text-secondary-foreground">
                            <li>{d.nutrition.kcal}</li>
                            <li>{d.nutrition.prot}</li>
                            <li>{d.nutrition.carb}</li>
                          </ul>
                          <p className="mt-3 text-xs text-muted-foreground">
                            Informações nutricionais fictícias, usadas apenas como exemplo visual.
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setOpenDish(openDish === d.name ? null : d.name)}
                        aria-expanded={openDish === d.name}
                        className="mt-5 inline-flex items-center gap-2 rounded-full border border-clay/40 px-5 py-2.5 text-sm font-medium text-cocoa transition-all hover:border-clay hover:bg-muted"
                      >
                        {openDish === d.name ? "Ocultar detalhes" : "Ver detalhes"}
                        <ArrowRight
                          className={cn(
                            "h-4 w-4 transition-transform",
                            openDish === d.name && "rotate-90",
                          )}
                        />
                      </button>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* PERSONALIZAÇÃO */}
        <section className="py-20 lg:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
            <Reveal>
              <SectionTitle
                eyebrow="Personalização"
                title="Sua alimentação não precisa caber em um padrão."
                text="Cada pessoa possui uma rotina, preferências e objetivos diferentes. Por isso, a TerraCota busca oferecer opções que se adaptem ao cliente, tornando a alimentação saudável mais realista e acessível."
              />
            </Reveal>
            <Reveal delay={100}>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  ["Objetivos", "Mais energia, equilíbrio ou rotina organizada."],
                  ["Preferências", "Você indica o que gosta e o que prefere evitar."],
                  ["Restrições", "Adaptações para necessidades alimentares específicas."],
                  ["Frequência", "De 5 a 20 refeições, no ritmo da sua semana."],
                ].map(([t, s], i) => (
                  <div
                    key={t}
                    className={cn(
                      "surface-card rounded-3xl p-6",
                      i % 2 === 0 ? "bg-sand" : "bg-card",
                    )}
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-2xl bg-clay-soft text-cocoa">
                      <Sparkles className="h-4.5 w-4.5" />
                    </span>
                    <h3 className="mt-4 text-base text-cocoa">{t}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{s}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* SUSTENTABILIDADE */}
        <section id="sustentabilidade" className="bg-leaf-soft py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <Reveal>
                <SectionTitle
                  eyebrow="Sustentabilidade"
                  title="Alimente seu corpo. Cuide do planeta."
                  text="As refeições da TerraCota são entregues em embalagens reutilizáveis. Depois de consumir sua refeição, o cliente devolve a embalagem para que ela seja higienizada e utilizada novamente."
                />
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
                  Assim, reduzimos o descarte de embalagens e buscamos tornar nosso modelo de
                  negócio mais sustentável.
                </p>
              </Reveal>
              <Reveal delay={100}>
                <div className="overflow-hidden rounded-[2.5rem] border border-border shadow-[var(--shadow-lift)]">
                  <img
                    src={sustainability}
                    alt="Embalagem reutilizável da TerraCota ao lado de folhas verdes"
                    loading="lazy"
                    width={1200}
                    height={900}
                    className="h-full w-full object-cover"
                  />
                </div>
              </Reveal>
            </div>

            <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {cycle.map((c, i) => (
                <Reveal key={c.title} delay={i * 80}>
                  <div className="relative h-full rounded-3xl border border-border bg-card p-6 text-center">
                    <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-clay text-primary-foreground">
                      <c.Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-base text-cocoa">{c.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
                    {i < cycle.length - 1 && (
                      <ArrowRight
                        aria-hidden
                        className="absolute top-1/2 -right-3 hidden h-5 w-5 -translate-y-1/2 text-clay/50 lg:block"
                      />
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* DIFERENCIAIS */}
        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal>
              <SectionTitle eyebrow="Diferenciais" title="Por que escolher a TerraCota?" center />
            </Reveal>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {differentials.map((d, i) => (
                <Reveal key={d.title} delay={i * 80}>
                  <article className="surface-card h-full rounded-3xl p-7">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-clay-soft text-cocoa">
                      <d.Icon className="h-5.5 w-5.5" />
                    </span>
                    <h3 className="mt-5 text-lg text-cocoa">{d.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* DEPOIMENTOS */}
        <section className="bg-sand py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal>
              <SectionTitle
                eyebrow="Depoimentos"
                title="O que dizem sobre a experiência TerraCota."
                text="Depoimentos fictícios, criados apenas para fins demonstrativos do projeto."
                center
              />
            </Reveal>
            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              {testimonials.map((t, i) => (
                <Reveal key={t.quote} delay={i * 90}>
                  <figure className="surface-card flex h-full flex-col rounded-3xl p-8">
                    <Quote className="h-7 w-7 text-clay-soft" />
                    <blockquote className="mt-5 flex-1 font-display text-lg leading-relaxed text-cocoa">
                      “{t.quote}”
                    </blockquote>
                    <figcaption className="mt-6 border-t border-border pt-5">
                      <p className="text-sm font-medium text-cocoa">— {t.author}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SOBRE NÓS */}
        <section id="sobre-nos" className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal>
              <SectionTitle
                eyebrow="Sobre nós"
                title="Por trás da TerraCota"
                text="Somos uma equipe que acredita que cuidar da alimentação pode ser mais simples, prático e sustentável. A TerraCota nasceu como um projeto de empreendedorismo e foi desenvolvida pensando nas necessidades reais de quem busca uma rotina mais equilibrada."
              />
            </Reveal>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {["Equipe TerraCota", "Equipe TerraCota", "Equipe TerraCota", "Equipe TerraCota"].map(
                (name, i) => (
                  <Reveal key={i} delay={i * 80}>
                    <div className="surface-card h-full overflow-hidden rounded-3xl">
                      <div className="grid aspect-4/5 place-items-center bg-sand">
                        <div className="text-center">
                          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-clay-soft text-cocoa">
                            <Users className="h-6 w-6" />
                          </span>
                          <p className="mt-3 px-4 text-xs text-muted-foreground">
                            Espaço para a foto do integrante
                          </p>
                        </div>
                      </div>
                      <div className="p-5">
                        <h3 className="text-base text-cocoa">{name}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          Integrante do projeto Vitrine
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ),
              )}
            </div>
          </div>
        </section>

        {/* CONTATO */}
        <section id="contato" className="bg-sand py-20 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.15fr] lg:px-8">
            <Reveal>
              <SectionTitle
                eyebrow="Contato"
                title="Vamos conversar sobre a sua rotina alimentar?"
                text="Preencha o formulário e conte um pouco sobre seus objetivos. Este é um projeto escolar, então os contatos abaixo são exemplos."
              />
              <div className="mt-8 flex gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram da TerraCota"
                  className="grid h-12 w-12 place-items-center rounded-full border border-border bg-card text-cocoa transition-all hover:-translate-y-0.5 hover:border-clay hover:text-clay"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="https://wa.me/5500000000000"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp da TerraCota"
                  className="grid h-12 w-12 place-items-center rounded-full border border-border bg-card text-cocoa transition-all hover:-translate-y-0.5 hover:border-clay hover:text-clay"
                >
                  <MessageCircle className="h-5 w-5" />
                </a>
                <a
                  href="mailto:contato@terracota.com.br"
                  aria-label="E-mail da TerraCota"
                  className="grid h-12 w-12 place-items-center rounded-full border border-border bg-card text-cocoa transition-all hover:-translate-y-0.5 hover:border-clay hover:text-clay"
                >
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="rounded-[2rem] border border-border bg-card p-7 shadow-[var(--shadow-soft)] sm:p-9"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Nome" id="nome">
                    <input
                      id="nome"
                      name="nome"
                      required
                      placeholder="Seu nome completo"
                      className="input-base"
                    />
                  </Field>
                  <Field label="E-mail" id="email">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="voce@email.com"
                      className="input-base"
                    />
                  </Field>
                  <Field label="Telefone" id="telefone">
                    <input
                      id="telefone"
                      name="telefone"
                      placeholder="(00) 00000-0000"
                      className="input-base"
                    />
                  </Field>
                  <Field label="Objetivo" id="objetivo">
                    <select
                      id="objetivo"
                      name="objetivo"
                      value={objetivo}
                      onChange={(e) => setObjetivo(e.target.value)}
                      className="input-base"
                    >
                      <option value="">Selecione uma opção</option>
                      <option>Plano Essencial</option>
                      <option>Plano Equilíbrio</option>
                      <option>Plano Completo</option>
                      <option>Rotina mais prática</option>
                      <option>Alimentação equilibrada</option>
                      <option>Ainda estou avaliando</option>
                    </select>
                  </Field>
                </div>

                <div className="mt-5">
                  <Field label="Mensagem" id="mensagem">
                    <textarea
                      id="mensagem"
                      name="mensagem"
                      rows={4}
                      placeholder="Conte um pouco sobre sua rotina e suas preferências."
                      className="input-base resize-none"
                    />
                  </Field>
                </div>

                <button
                  type="submit"
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-clay px-7 py-4 text-sm font-medium text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
                >
                  Quero conhecer a TerraCota
                  <ArrowRight className="h-4 w-4" />
                </button>

                {sent && (
                  <p className="mt-4 rounded-2xl bg-leaf-soft px-4 py-3 text-center text-sm text-secondary-foreground">
                    Mensagem registrada! Este formulário é demonstrativo do projeto Vitrine.
                  </p>
                )}
              </form>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function Field({
  label,
  id,
  children,
}: {
  label: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="text-sm font-medium text-cocoa">
        {label}
      </label>
      <div className="mt-2">{children}</div>
    </div>
  );
}
