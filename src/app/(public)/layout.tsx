import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { ScrollProgress } from "@/components/site/scroll-progress";

/**
 * Shared shell for every public page: header, main content, footer.
 * Route group `(public)` keeps the URLs clean (`/berita`, not `/public/berita`).
 */
export default function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <div className="aurora" aria-hidden="true" />
      <ScrollProgress />
      <SiteHeader />
      <main id="main-content">{children}</main>
      <SiteFooter />
    </>
  );
}
