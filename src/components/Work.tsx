import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Eye, Layers3, Play } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { CASE_MEDIA, type CaseId } from '../config';
import { useLanguage } from '../i18n';

type Filter = 'all' | 'webgl' | 'motion';

interface WorkProps {
  onPreview: (id: CaseId, showInfo: boolean) => void;
}

export function Work({ onPreview }: WorkProps) {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<Filter>('all');

  const visible = t.work.cases.filter((c) => filter === 'all' || c.filter === filter);

  return (
    <section id="work" className="relative mx-auto max-w-7xl scroll-mt-28 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <h2 className="text-chrome-soft text-4xl font-bold tracking-[-0.045em] sm:text-5xl lg:text-6xl">{t.work.title}</h2>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-zinc-300 sm:text-lg">{t.work.subtitle}</p>
        </div>

        <div role="tablist" aria-label="Filter projects" className="flex max-w-full flex-nowrap gap-1 self-start overflow-x-auto rounded-full border border-white/12 bg-white/[0.04] p-1 backdrop-blur-xl">
          {(['all', 'webgl', 'motion'] as Filter[]).map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f)}
                className={`relative min-h-[42px] shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3 text-[11px] font-semibold transition-colors sm:px-4 sm:text-sm ${
                  active ? 'text-zinc-950' : 'text-zinc-300 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="work-filter-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-b from-white to-slate-300"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{t.work.filters[f]}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
        <AnimatePresence mode="popLayout">
          {visible.map((item, idx) => {
            const media = CASE_MEDIA[item.id as CaseId];
            const isWide = filter === 'all' && idx === 2;
            const colClass =
              filter !== 'all'
                ? 'lg:col-span-6'
                : idx === 0
                  ? 'lg:col-span-7'
                  : idx === 1
                    ? 'lg:col-span-5'
                    : 'lg:col-span-12';

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ type: 'spring', stiffness: 120, damping: 22 }}
                className={colClass}
              >
                <GlassCard className="group h-full">
                  <div className={`flex h-full flex-col ${isWide ? 'md:grid md:grid-cols-12 md:items-stretch' : ''}`}>
                    {/* Media */}
                    <button
                      type="button"
                      onClick={() => onPreview(item.id as CaseId, false)}
                      aria-label={`${item.title} — ${t.work.preview}`}
                      className={`relative block w-full cursor-pointer overflow-hidden text-left focus-visible:z-20 ${
                        isWide ? 'min-h-[260px] md:col-span-6 md:min-h-[380px]' : 'aspect-[16/10.5]'
                      }`}
                    >
                      <img
                        src={media.poster}
                        alt={`${item.title} interactive preview`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0e] via-transparent to-black/15 opacity-80" />
                      <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/20 bg-black/55 px-3 py-1.5 text-[11px] font-semibold text-zinc-100 backdrop-blur-xl">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                        {item.category}
                      </div>
                      <div className="absolute bottom-4 right-4 grid h-12 w-12 place-items-center rounded-full bg-white/95 text-zinc-950 opacity-0 shadow-2xl transition-all duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
                        <Play className="ml-0.5 h-5 w-5 fill-current" />
                      </div>
                    </button>

                    {/* Content */}
                    <div className={`flex flex-1 flex-col justify-between p-5 sm:p-7 ${isWide ? 'md:col-span-6' : ''}`}>
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{item.title}</h3>
                          <button
                            type="button"
                            onClick={() => onPreview(item.id as CaseId, true)}
                            aria-label={`${item.title} — ${t.work.details}`}
                            className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/5 text-zinc-200 transition hover:border-white/35 hover:bg-white/15"
                          >
                            <ArrowUpRight className="h-5 w-5" />
                          </button>
                        </div>
                        <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-zinc-300 sm:text-base">{item.summary}</p>

                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono-tech text-[11px] text-zinc-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6">
                        <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
                          {item.metrics.map((m) => (
                            <div key={m.label}>
                              <div className="text-base font-bold text-white sm:text-lg">{m.value}</div>
                              <div className="text-xs leading-snug text-zinc-400">{m.label}</div>
                            </div>
                          ))}
                        </div>

                        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                          <button
                            type="button"
                            onClick={() => onPreview(item.id as CaseId, false)}
                            className="metallic-btn inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-4 text-xs font-bold sm:text-sm"
                          >
                            <Eye className="h-4 w-4" />
                            {t.work.preview}
                          </button>
                          <button
                            type="button"
                            onClick={() => onPreview(item.id as CaseId, true)}
                            className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 text-xs font-semibold text-zinc-100 transition hover:bg-white/12 sm:text-sm"
                          >
                            <Layers3 className="h-4 w-4 text-zinc-400" />
                            {t.work.details}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
