import { useEffect, useRef, useState } from "react";

export function StatCard({
  value,
  suffix = "",
  label,
  icon,
}: {
  value: number;
  suffix?: string;
  label: string;
  icon?: React.ReactNode;
}) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const duration = 1400;
          const start = performance.now();
          const tick = (t: number) => {
            const p = Math.min(1, (t - start) / duration);
            setN(Math.floor(value * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  return (
    <div
      ref={ref}
      className="glass rounded-2xl p-6 tb-shadow border border-[color:var(--tb-beige)]/60 hover:-translate-y-1 transition-transform"
    >
      {icon && <div className="text-[color:var(--tb-gold)] mb-3">{icon}</div>}
      <div className="font-display text-4xl md:text-5xl text-[color:var(--tb-forest)] font-semibold">
        {n.toLocaleString()}
        {suffix}
      </div>
      <div className="mt-2 text-sm uppercase tracking-widest text-[color:var(--tb-charcoal)]/70">{label}</div>
    </div>
  );
}
