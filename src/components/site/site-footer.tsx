import Link from "next/link";
import { contact, navItems } from "@/lib/home-content";

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-16 max-w-6xl px-5 sm:px-8">
      <div className="glass rounded-t-3xl px-6 py-12 sm:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg bg-gold text-sm font-bold text-ink">
                D
              </span>
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-sand">
                Demustar
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
              Pusat informasi, publikasi, dan aspirasi taruna. Seluruh konten
              resmi dikelola pengurus melalui dashboard.
            </p>
          </div>

          <nav aria-labelledby="footer-nav">
            <h2
              id="footer-nav"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-sand"
            >
              Halaman
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-sand">
              Kontak
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>{contact.email}</li>
              <li>{contact.whatsapp}</li>
              <li>{contact.instagram}</li>
              <li className="leading-6">{contact.address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} DEMUSTAR. Hak cipta dilindungi.</span>
          <span className="text-muted-foreground/70">
            Data kontak ditandai placeholder sampai diisi admin.
          </span>
        </div>
      </div>
    </footer>
  );
}
