/**
 * Halaman /flowmead punya tampilan penuh sendiri (nav + hero + footer),
 * jadi tidak memakai header/footer layout publik. Route group `(standalone)`
 * tetap menghasilkan URL yang sama: /flowmead.
 */
export default function StandaloneLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <main id="main-content">{children}</main>;
}
