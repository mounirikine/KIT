import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { statisticsConfig } from '../../data/statistics';
import { useLanguage } from '../../context/LanguageContext';
import { Reveal } from '../animations/Reveal';
import { formatCompactNumber } from '../../utils/formatters';

function AnimatedCounter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setDisplayValue(value);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(value * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {formatCompactNumber(displayValue)}
    </span>
  );
}

export function Statistics() {
  const { t, pick } = useLanguage();

  return (
    <section
      id="stats"
      className="py-24 sm:py-32 bg-[var(--bg-secondary)] text-[var(--text-primary)] border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <Reveal>
            <p className="font-mono-meta text-xs tracking-[0.22em] text-[var(--accent)] mb-4">
              {t.stats.sectionNumber}
            </p>
            <h2 className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.88] text-[clamp(3.2rem,7.5vw,6.8rem)]">
              {t.stats.heading}
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-1.5 lg:text-right">
              <p className="font-mono-meta text-[11px] tracking-[0.18em] text-[var(--text-secondary)]">
                {t.stats.lastUpdatedLabel}:{' '}
                <span className="text-[var(--text-primary)]">
                  {pick(statisticsConfig.lastUpdated)}
                </span>
              </p>
              <p className="font-mono-meta text-[11px] text-[var(--text-secondary)] max-w-md lg:ml-auto">
                {t.stats.configHint}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Hairline Editorial Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[var(--border-subtle)]">
          {statisticsConfig.metrics.map((metric, idx) => (
            <Reveal
              key={metric.id}
              delay={idx * 0.06}
              className="p-8 sm:p-10 border-r border-b border-[var(--border-subtle)] flex flex-col justify-between gap-8"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-meta text-[11px] tracking-[0.2em] text-[var(--accent)]">
                  {metric.platform}
                </span>
                <span className="font-mono-meta text-[10px] tracking-[0.16em] text-[var(--text-secondary)]">
                  {pick(metric.unit)}
                </span>
              </div>

              <div>
                <div className="font-display font-extrabold text-5xl sm:text-6xl leading-none tracking-tight tabular-nums">
                  {metric.value !== null ? (
                    <>
                      <AnimatedCounter value={metric.value} />
                      {metric.suffix || ''}
                    </>
                  ) : (
                    <span className="text-[var(--text-secondary)]/50">—</span>
                  )}
                </div>
                <p className="font-body text-sm font-medium text-[var(--text-primary)] mt-3">
                  {pick(metric.label)}
                </p>
                {metric.value === null && (
                  <p className="font-mono-meta text-[10px] tracking-[0.18em] text-[var(--text-secondary)] mt-1">
                    {t.stats.notConfiguredLabel}
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
