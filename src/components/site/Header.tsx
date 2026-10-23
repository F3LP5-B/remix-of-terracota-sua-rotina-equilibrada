import { useEffect, useState } from "react";
import { Menu, X, Leaf } from "lucide-react";
import { useRouterState } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

const links = [{ href: "/", label: "Início" }, { href: "/como-funciona", label: "Como funciona" }, { href: "/planos", label: "Planos" }, { href: "/cardapio", label: "Cardápio" }, { href: "/sustentabilidade", label: "Sustentabilidade" }, { href: "/sobre-nos", label: "Sobre nós" }, { href: "/plano-de-negocios", label: "Plano de negócios" }];

export function Header() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY <= 8) setVisible(true);
      if (currentScrollY > lastScrollY) setVisible(false);
      lastScrollY = currentScrollY;
    };
    const handleMouseMove = (event: MouseEvent) => {
      if (event.clientY <= 32) setVisible(true);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return <header className={cn("sticky top-0 z-50 border-b border-leaf/40 bg-cocoa text-primary-foreground shadow-[var(--shadow-soft)] transition-transform duration-300", visible ? "translate-y-0" : "-translate-y-full")}>
    <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3 lg:px-8"><a href="/" className="flex min-w-0 items-center gap-2.5"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-leaf text-primary-foreground ring-4 ring-leaf-soft/20"><Leaf className="h-4.5 w-4.5" /></span><span className="truncate font-display text-xl font-semibold tracking-tight">TerraCota</span></a><nav className="hidden items-center gap-4 xl:gap-5 xl:flex">{links.map((link) => <a key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} className={cn("border-b-2 py-1 text-xs transition-colors xl:text-sm", pathname === link.href ? "border-leaf text-leaf-soft" : "border-transparent text-primary-foreground/75 hover:text-leaf-soft")}>{link.label}</a>)}<a href="/contato" className="rounded-full bg-leaf px-4 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:-translate-y-0.5 hover:brightness-110">Fale com a TerraCota</a></nav><button type="button" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} onClick={() => setOpen((value) => !value)} className="grid h-10 w-10 place-items-center rounded-full border border-leaf/70 text-leaf-soft xl:hidden">{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button></div>
    <div className={cn("overflow-hidden border-t border-leaf/30 bg-cocoa transition-[max-height,opacity] duration-300 xl:hidden", open ? "max-h-[36rem] opacity-100" : "max-h-0 opacity-0")}><nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">{[...links, { href: "/contato", label: "Fale com a TerraCota" }].map((link) => <a key={`${link.href}-${link.label}`} href={link.href} aria-current={pathname === link.href ? "page" : undefined} onClick={() => setOpen(false)} className={cn("rounded-xl px-3 py-3 text-base transition-colors", pathname === link.href ? "bg-leaf text-primary-foreground" : "text-primary-foreground/85 hover:bg-leaf/20 hover:text-primary-foreground")}>{link.label}</a>)}</nav></div>
  </header>;
}
