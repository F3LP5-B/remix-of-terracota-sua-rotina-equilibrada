import { useState } from "react";
import { Menu, X, Leaf } from "lucide-react";
import { useRouterState } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Início" }, { href: "/como-funciona", label: "Como funciona" },
  { href: "/planos", label: "Planos" }, { href: "/cardapio", label: "Cardápio" },
  { href: "/sustentabilidade", label: "Sustentabilidade" }, { href: "/sobre-nos", label: "Sobre nós" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  return <header className="sticky top-0 z-50 border-b border-cocoa/20 bg-cocoa text-primary-foreground shadow-[var(--shadow-soft)]">
    <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3 lg:px-8">
      <a href="/" className="flex min-w-0 items-center gap-2.5"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-clay text-primary-foreground ring-4 ring-primary-foreground/10"><Leaf className="h-4.5 w-4.5" /></span><span className="truncate font-display text-xl font-semibold tracking-tight">TerraCota</span></a>
      <nav className="hidden items-center gap-4 xl:gap-5 lg:flex">{links.map((link) => <a key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} className={cn("border-b-2 py-1 text-xs transition-colors xl:text-sm", pathname === link.href ? "border-clay-soft text-primary-foreground" : "border-transparent text-primary-foreground/75 hover:text-primary-foreground")}>{link.label}</a>)}<a href="/contato" className="rounded-full bg-clay px-4 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:-translate-y-0.5 hover:brightness-110">Fale conosco</a></nav>
      <button type="button" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} onClick={() => setOpen((value) => !value)} className="grid h-10 w-10 place-items-center rounded-full border border-primary-foreground/25 text-primary-foreground lg:hidden">{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
    </div>
    <div className={cn("overflow-hidden border-t border-primary-foreground/15 bg-cocoa transition-[max-height,opacity] duration-300 lg:hidden", open ? "max-h-[36rem] opacity-100" : "max-h-0 opacity-0")}><nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">{[...links, { href: "/contato", label: "Fale conosco" }].map((link) => <a key={`${link.href}-${link.label}`} href={link.href} aria-current={pathname === link.href ? "page" : undefined} onClick={() => setOpen(false)} className={cn("rounded-xl px-3 py-3 text-base transition-colors", pathname === link.href ? "bg-primary-foreground/15 text-primary-foreground" : "text-primary-foreground/85 hover:bg-primary-foreground/10 hover:text-primary-foreground")}>{link.label}</a>)}</nav></div>
  </header>;
}
