import { Leaf, Instagram, MessageCircle, Mail } from "lucide-react";

const links = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre-nos", label: "Sobre nós" },
  { href: "#planos", label: "Planos" },
  { href: "#cardapio", label: "Cardápio" },
  { href: "#sustentabilidade", label: "Sustentabilidade" },
  { href: "#contato", label: "Contato" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-sand">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-clay text-primary-foreground">
                <Leaf className="h-4.5 w-4.5" />
              </span>
              <span className="font-display text-xl font-semibold text-cocoa">TerraCota</span>
            </div>
            <p className="mt-4 max-w-xs font-display text-lg text-cocoa/80">
              “Sua alimentação saudável, do seu jeito.”
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wide text-cocoa uppercase">Navegação</h3>
            <ul className="mt-4 space-y-2.5">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-clay"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wide text-cocoa uppercase">Contato</h3>
            <div className="mt-4 flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram da TerraCota"
                className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-cocoa transition-all hover:-translate-y-0.5 hover:border-clay hover:text-clay"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/5500000000000"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp da TerraCota"
                className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-cocoa transition-all hover:-translate-y-0.5 hover:border-clay hover:text-clay"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href="mailto:contato@terracota.com.br"
                aria-label="E-mail da TerraCota"
                className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-cocoa transition-all hover:-translate-y-0.5 hover:border-clay hover:text-clay"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">contato@terracota.com.br</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>Projeto Vitrine — Escola de Formação Gerencial (EFG)</p>
          <p>TerraCota — empresa fictícia criada para fins educacionais.</p>
        </div>
      </div>
    </footer>
  );
}
