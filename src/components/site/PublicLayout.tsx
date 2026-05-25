import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[color:var(--tb-ivory)]">
      <Navbar />
      <main className="flex-1 pt-20">{children}</main>
      <Footer />
    </div>
  );
}

export function Section({
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`max-w-7xl mx-auto px-5 lg:px-8 py-20 ${className}`}>
      {(eyebrow || title || subtitle) && (
        <div className="max-w-3xl mb-12">
          {eyebrow && (
            <div className="text-xs tracking-[0.3em] uppercase text-[color:var(--tb-gold)] font-semibold mb-3">
              {eyebrow}
            </div>
          )}
          {title && (
            <h2 className="font-display text-4xl md:text-5xl text-[color:var(--tb-forest)] leading-tight mb-4">
              {title}
            </h2>
          )}
          <div className="gold-divider mb-5" />
          {subtitle && <p className="text-lg text-[color:var(--tb-charcoal)]/75 leading-relaxed">{subtitle}</p>}
        </div>
      )}
      {children}
    </section>
  );
}
