import { createFileRoute } from "@tanstack/react-router";
import { ArrowDownToLine, BriefcaseBusiness, FileText } from "lucide-react";
import { Page, PageIntro } from "@/components/site/Page";

const businessPlans = [
  {
    number: "01",
    name: "Plano de Marketing",
    description: "O plano de marketing define as estratégias para promover e vender os produtos ou serviços da empresa. Ele identifica o público-alvo, analisa o mercado e a concorrência, e estabelece ações para atrair e fidelizar clientes. Inclui decisões sobre preço, distribuição, comunicação e posicionamento da marca. Seu objetivo é aumentar a visibilidade e as vendas. É essencial para alinhar a oferta da empresa com as necessidades do mercado.",
    href: "/Plano%20de%20Marketing.pdf",
  },
  {
    number: "02",
    name: "Plano Operacional",
    description: "O plano operacional descreve como a empresa funcionará no dia a dia. Define os processos produtivos, a localização, os recursos necessários e o fluxo de atividades. Também especifica a capacidade de produção e os prazos de entrega. Ele garante que as operações sejam eficientes e bem coordenadas. É o guia prático que transforma a estratégia em ação.",
    href: "/Plano%20Operacional.pdf",
  },
  {
    number: "04",
    name: "Plano Legal",
    description: "O plano legal trata dos aspectos jurídicos da empresa. Define o tipo de sociedade, o regime tributário e as licenças necessárias para funcionamento. Inclui registros, contratos e normas que devem ser seguidas. Garante que o negócio atue de forma regular e segura. É essencial para evitar problemas legais e fiscais.",
    href: "https://drive.google.com/drive/folders/1VT2LKTzDdyW8tRou0kDV8-aB3Rg9cKiy?usp=sharing",
  },
  {
    number: "05",
    name: "Plano Financeiro",
    description: "O plano financeiro reúne todas as informações econômicas do negócio. Apresenta investimentos iniciais, custos fixos e variáveis, receitas e projeções de lucro. Permite avaliar a viabilidade e a rentabilidade da empresa. Serve também como base para controlar o fluxo de caixa e tomar decisões estratégicas. É o coração do planejamento empresarial.",
    href: "https://docs.google.com/spreadsheets/d/1_0QanTV6tTFSyTSSDpTAzKtAhQJlmFmJ/edit?usp=sharing&ouid=112444853776375972457&rtpof=true&sd=true",
  },
] as const;

export const Route = createFileRoute("/plano-de-negocios")({ component: BusinessPlan });

function BusinessPlan() {
  return <Page>
    <PageIntro eyebrow="Planejamento empresarial" title="Plano de negócios" text="Uma visão organizada para entender o mercado, estruturar a operação e orientar as decisões da empresa." />
    <section className="py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[.82fr_1.18fr] lg:gap-16 lg:px-8">
        <article className="h-fit rounded-[2rem] bg-cocoa p-8 text-primary-foreground shadow-[var(--shadow-lift)] sm:p-10 lg:sticky lg:top-28">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-leaf text-primary-foreground"><BriefcaseBusiness className="h-5 w-5" /></span>
          <h2 className="mt-8 font-display text-3xl leading-tight sm:text-4xl">O que são os Planos de Negócio?</h2>
          <div className="mt-6 space-y-5 text-sm leading-relaxed text-primary-foreground/75 sm:text-base">
            <p>Um plano de negócio é um documento que descreve de forma clara e organizada como uma empresa será criada, estruturada e administrada para alcançar seus objetivos. Ele funciona como um guia estratégico, apresentando a ideia do empreendimento, o público-alvo, o mercado, os produtos ou serviços, as estratégias de marketing, a estrutura operacional e as projeções financeiras.</p>
            <p>Em resumo, o plano de negócio ajuda o empreendedor a planejar, avaliar riscos e tomar decisões mais seguras, além de ser essencial para atrair investidores ou conseguir financiamentos.</p>
          </div>
          <div className="mt-10 border-t border-primary-foreground/15 pt-8">
            <h3 className="font-display text-2xl text-primary-foreground">Estudo Mercadológico</h3>
            <div className="mt-5 space-y-5 text-sm leading-relaxed text-primary-foreground/75 sm:text-base">
              <p>O estudo mercadológico é uma etapa fundamental na idealização de uma empresa, pois permite compreender o ambiente em que o negócio será inserido e avaliar suas oportunidades e desafios. Ele é composto principalmente por duas partes: a análise ambiental e a pesquisa de mercado.</p>
              <p>A análise ambiental investiga fatores externos e internos que podem influenciar o desempenho da empresa, como aspectos econômicos, sociais, tecnológicos, políticos e concorrenciais.</p>
              <p>Já a pesquisa de mercado coleta e interpreta dados sobre o público-alvo, seus hábitos de consumo, preferências e necessidades, além de analisar concorrentes e tendências do setor.</p>
            </div>
          </div>
        </article>

        <div>
          <div className="flex items-end justify-between gap-4 border-b border-border pb-5">
            <div><span className="text-xs font-semibold tracking-[.16em] text-leaf uppercase">Materiais de apoio</span><h2 className="mt-2 font-display text-3xl text-cocoa sm:text-4xl">Planos da empresa</h2></div>
            <FileText className="mb-1 h-7 w-7 shrink-0 text-leaf" />
          </div>
          <div className="mt-6 space-y-4">
            {businessPlans.map((plan) => <article key={plan.name} className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] transition-all hover:-translate-y-0.5 hover:border-leaf/50 sm:p-7">
              <div className="flex items-start justify-between gap-4"><div className="flex items-start gap-4"><span className="font-display text-2xl text-leaf">{plan.number || ""}</span><div><h3 className="font-display text-2xl text-cocoa">{plan.name}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{plan.description}</p></div></div></div>
              {plan.href ? <a href={plan.href} download={plan.href.startsWith("/") ? true : undefined} target={plan.href.startsWith("/") ? undefined : "_blank"} rel={plan.href.startsWith("/") ? undefined : "noreferrer"} className="mt-6 inline-flex items-center gap-2 rounded-full bg-leaf px-5 py-3 text-sm font-medium text-primary-foreground transition-all hover:-translate-y-0.5 hover:brightness-110"><ArrowDownToLine className="h-4 w-4" />{plan.href.startsWith("/") ? "Baixar PDF" : "Baixar material"}</a> : <span className="mt-6 inline-flex cursor-not-allowed items-center gap-2 rounded-full bg-muted px-5 py-3 text-sm font-medium text-muted-foreground"><ArrowDownToLine className="h-4 w-4" />PDF em breve</span>}
            </article>)}
          </div>
        </div>
      </div>
    </section>
  </Page>;
}