import type { ReactNode } from "react";
import { Leaf } from "lucide-react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { cn } from "@/lib/utils";
import dish1 from "@/assets/dish-1.jpg";
import dish2 from "@/assets/dish-2.jpg";

const introImages: Record<string, { src: string; alt: string }> = {
	"Como funciona": { src: dish2, alt: "Peixe branco com purê de abóbora da TerraCota" },
	"Nossos planos": { src: dish1, alt: "Marmita saudável da TerraCota" },
};

export function Page({ children }: { children: ReactNode }) { return <div className="min-h-screen bg-background"><Header /><main>{children}</main><Footer /></div>; }
export function PageIntro({ eyebrow, title, text, image, imageAlt, children }: { eyebrow: string; title: string; text: string; image?: string; imageAlt?: string; children?: ReactNode }) { const defaultImage = introImages[eyebrow]; const introImage = image ?? defaultImage?.src; const alt = imageAlt ?? defaultImage?.alt ?? "TerraCota"; return <section className="relative overflow-hidden bg-sand pb-16 pt-20 lg:pb-20 lg:pt-28"><div aria-hidden className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-clay-soft/55 blur-3xl" /><div className="relative mx-auto max-w-7xl px-5 lg:px-8">{introImage ? <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-16"><div><span className="inline-flex items-center gap-2 rounded-full bg-leaf-soft px-3.5 py-1.5 text-xs font-medium tracking-wide text-secondary-foreground uppercase"><Leaf className="h-3.5 w-3.5" />{eyebrow}</span><h1 className="mt-5 max-w-3xl text-4xl leading-[1.08] text-cocoa sm:text-5xl lg:text-6xl">{title}</h1><p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{text}</p>{children}</div><div className="overflow-hidden rounded-[2.25rem] border border-border bg-card p-2 shadow-[var(--shadow-lift)]"><img src={introImage} alt={alt} className="aspect-[4/3] w-full rounded-[1.75rem] object-cover" /></div></div> : <><span className="inline-flex items-center gap-2 rounded-full bg-leaf-soft px-3.5 py-1.5 text-xs font-medium tracking-wide text-secondary-foreground uppercase"><Leaf className="h-3.5 w-3.5" />{eyebrow}</span><h1 className="mt-5 max-w-3xl text-4xl leading-[1.08] text-cocoa sm:text-5xl lg:text-6xl">{title}</h1><p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{text}</p>{children}</>}</div></section>; }
export function SectionTitle({ eyebrow, title, text, center = false }: { eyebrow?: string; title: string; text?: string; center?: boolean }) { return <div className={cn("max-w-2xl", center && "mx-auto text-center")}>{eyebrow && <span className="inline-flex items-center gap-2 rounded-full bg-leaf-soft px-3.5 py-1.5 text-xs font-medium tracking-wide text-secondary-foreground uppercase"><Leaf className="h-3.5 w-3.5" />{eyebrow}</span>}<h2 className="mt-4 text-3xl leading-tight text-cocoa sm:text-4xl">{title}</h2>{text && <p className="mt-4 text-base leading-relaxed text-muted-foreground">{text}</p>}</div>; }
