import { useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Boxes, Check, Gauge, MousePointerClick, Plus } from 'lucide-react';
import { useRef } from 'react';
import { GlassCard } from './GlassCard';
import { ADDONS, SITE_CONFIG, formatPrice, type AddonId } from '../config';
import { useLanguage } from '../i18n';

interface ServicesProps {
  onSelectScope: (addonIds: AddonId[], total: number) => void;
  onOrderBase: () => void;
}

const serviceIcons = [Boxes, MousePointerClick, Gauge];

export function Services({ onSelectScope, onOrderBase }: ServicesProps) {
  const { t, lang } = useLanguage();
  const [selected, setSelected] = useState<AddonId[]>([]);
  const processRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: processRef, offset: ['start 85%', 'end 45%'] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  const toggleAddon = (id: AddonId) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const total = SITE_CONFIG.priceAnchor + selected.reduce((sum, id) => {
    const found = ADDONS.find((a) => a.id === id);
    return sum + (found ? found.price : 0);
  }, 0);

  return (
    <>
      <section id="services" className="relative mx-auto max-w-7xl scroll-mt-28 px-5 py-20 sm:px-8 lg:py-28">
        <div className="max-w-3xl">
          <h2 className="text-chrome-soft text-3xl font-bold tracking-[-0.04em] sm:text-5xl">{t.services.title}</h2>
          <p className="mt-4 max-w-[64ch] text-base text-zinc-300 sm:text-lg">{t.services.subtitle}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 border-y border-white/12 md:grid-cols-3 md:divide-x md:divide-white/12">
          {t.services.items.map((item, i) => {
            const Icon = serviceIcons[i];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ type: 'spring', stiffness: 100, damping: 20, delay: i * 0.06 }}
                className="border-b border-white/10 py-8 last:border-b-0 md:border-b-0 md:px-8 md:first:pl-0 md:last:pr-0"
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-7 w-7 text-zinc-200" strokeWidth={1.4} aria-hidden="true" />
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-500">IRLEC / CAPABILITY</span>
                </div>
                <h3 className="mt-6 text-xl font-bold tracking-tight text-white sm:text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">{item.text}</p>
                <p className="mt-5 font-mono-tech text-xs text-zinc-400">{item.deliverables}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Process strip */}
        <div ref={processRef} className="relative mt-16 overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.025] p-6 sm:p-9">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{t.process.title}</h3>
            <span className="font-mono-tech text-xs uppercase tracking-wider text-zinc-400">
              {lang === 'ru' ? '50 000 ₸ / 7–14 дней' : '50 000 ₸ / 7–14 days'}
            </span>
          </div>
          <div className="relative mt-7 h-px w-full bg-white/10">
            <motion.div
              style={reduce ? { scaleX: 1 } : { scaleX }}
              className="h-px origin-left bg-gradient-to-r from-zinc-400 via-white to-zinc-300"
            />
          </div>
          <div className="mt-7 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {t.process.steps.map((step, i) => (
              <div key={step.title}>
                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-white/25 bg-white/5 font-mono-tech text-xs text-white">
                    {i + 1}
                  </span>
                  <span className="text-xs font-medium text-zinc-400">{step.time}</span>
                </div>
                <h4 className="mt-4 text-lg font-semibold text-white">{step.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="relative mx-auto max-w-7xl scroll-mt-28 px-5 py-20 sm:px-8 lg:py-28">
        <div className="mb-12 max-w-3xl">
          <h2 className="text-chrome-soft text-3xl font-bold tracking-[-0.04em] sm:text-5xl lg:text-6xl">{t.pricing.title}</h2>
          <p className="mt-4 max-w-[62ch] text-base text-zinc-300 sm:text-lg">{t.pricing.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Flagship 50,000 ₸ */}
          <GlassCard tilt={false} className="metallic-border lg:col-span-7">
            <div className="relative flex h-full flex-col justify-between overflow-hidden p-6 sm:p-10">
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(226,228,232,0.16),transparent_68%)]"
                aria-hidden="true"
              />
              <div className="relative">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white">
                    {t.pricing.flagshipBadge}
                  </span>
                  <span className="font-mono-tech text-xs text-zinc-400">KZT · {lang === 'ru' ? 'Фикс цена' : 'Fixed price'}</span>
                </div>

                <div className="mt-7 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="text-chrome text-5xl font-extrabold tracking-[-0.05em] sm:text-7xl">50 000 ₸</span>
                  <span className="text-sm text-zinc-400">{t.pricing.priceNote}</span>
                </div>

                <h3 className="mt-6 text-2xl font-bold tracking-tight text-white sm:text-3xl">{t.pricing.flagshipTitle}</h3>
                <p className="mt-2 max-w-[54ch] text-sm text-zinc-300 sm:text-base">{t.pricing.flagshipDesc}</p>

                <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {t.pricing.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/12 text-white">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 flex flex-col gap-3 border-t border-white/12 pt-7 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={onOrderBase}
                  className="metallic-btn inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-full px-7 text-sm font-bold sm:text-base"
                >
                  {t.pricing.cta}
                  <ArrowUpRight className="h-5 w-5" />
                </button>
                <span className="text-xs text-zinc-400">{lang === 'ru' ? '50 000 ₸ · фиксированная смета' : '50,000 ₸ ≈ fixed scope · no hourly surprises'}</span>
              </div>
            </div>
          </GlassCard>

          {/* Scope configurator */}
          <GlassCard tilt={false} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">{t.pricing.scopeTitle}</h3>
                <p className="mt-2 text-sm text-zinc-400">{t.pricing.scopeSubtitle}</p>

                <div className="mt-5 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm">
                  <span className="text-zinc-200">{t.pricing.baseLabel}</span>
                  <span className="font-semibold text-white">{formatPrice(50000)}</span>
                </div>

                <div className="mt-3 space-y-2">
                  {ADDONS.map((addon) => {
                    const copy = t.pricing.addons[addon.id];
                    const checked = selected.includes(addon.id);
                    return (
                      <label
                        key={addon.id}
                        className={`flex min-h-[64px] cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3 transition-colors ${
                          checked
                            ? 'border-white/35 bg-white/[0.09]'
                            : 'border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddon(addon.id)}
                            className="addon-checkbox sr-only"
                          />
                          <span
                            aria-hidden="true"
                            className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border transition peer-focus-visible:ring-2 peer-focus-visible:ring-white peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-zinc-950 ${
                              checked ? 'border-white bg-white text-zinc-950' : 'border-white/25 bg-transparent text-transparent'
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" strokeWidth={3} />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-white">{copy.title}</span>
                            <span className="block text-xs text-zinc-400">{copy.desc}</span>
                          </span>
                        </div>
                        <span className="shrink-0 font-mono-tech text-xs font-medium text-zinc-200">+{formatPrice(addon.price)}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 border-t border-white/12 pt-5">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-sm text-zinc-300">{t.pricing.estimatedTotal}</span>
                  <motion.span
                    key={total}
                    initial={{ opacity: 0.5, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18 }}
                    className="text-3xl font-extrabold tracking-tight text-white"
                  >
                    {formatPrice(total)}
                  </motion.span>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectScope(selected, total)}
                  className="mt-4 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  <Plus className="h-4 w-4" />
                  {t.pricing.estimateCta}
                </button>
                <p className="mt-3 text-center text-xs text-zinc-400">{t.pricing.estimateNote}</p>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>
    </>
  );
}
