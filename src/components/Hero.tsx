import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, MousePointerClick, Sparkles } from 'lucide-react';
import LineSpiral from './LineSpiral/LineSpiral';
import { useLanguage } from '../i18n';

const ChromeScene = lazy(() => import('./ChromeScene'));

type HeroMode = 'fusion' | 'spiral' | 'chrome';

export function Hero({ onOrderClick }: { onOrderClick: () => void }) {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const [isMobile, setIsMobile] = useState(() => (typeof window !== 'undefined' ? window.innerWidth < 768 : false));
  const [mode, setMode] = useState<HeroMode>(() => (typeof window !== 'undefined' && window.innerWidth < 768 ? 'chrome' : 'fusion'));
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const yCopy = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const opacityCopy = useTransform(scrollYProgress, [0, 0.85], [1, reduce ? 1 : 0.25]);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    const el = sectionRef.current;
    let observer: IntersectionObserver | null = null;
    if (el) {
      observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.05 });
      observer.observe(el);
    }
    return () => {
      window.removeEventListener('resize', onResize);
      observer?.disconnect();
    };
  }, []);

  const triggerBurst = () => {
    window.dispatchEvent(
      new PointerEvent('pointerdown', {
        bubbles: true,
        button: 0,
        clientX: window.innerWidth * 0.5,
        clientY: window.innerHeight * 0.5,
      })
    );
  };

  const modes: HeroMode[] = ['fusion', 'spiral', 'chrome'];

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100dvh] items-center overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-20 lg:pt-32"
    >
      {/* Background layer: LineSpiral + soft fallback */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className={`spiral-fallback absolute inset-0 transition-opacity duration-700 ${mode === 'chrome' ? 'opacity-0' : 'opacity-60'}`} />
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            mode === 'spiral' ? 'opacity-90' : mode === 'fusion' ? 'opacity-50' : 'opacity-0'
          }`}
        >
          <LineSpiral
            colors={['#ffffff', '#cbd5e1', '#64748b']}
            mouseInteraction={true}
            clickBurst={true}
            glow={0.6}
            fade={0.35}
            speed={0.55}
            layers={2}
            dpr={1}
            paused={mode === 'chrome' || Boolean(reduce)}
            style={{ pointerEvents: 'none' }}
          />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_58%_60%_at_24%_45%,rgba(8,8,10,0.86),rgba(8,8,10,0.48)_55%,transparent_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#08080a] to-transparent" />
      </div>

      <div className="relative z-20 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6">
        <motion.div style={{ y: yCopy, opacity: opacityCopy }} className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            className="mb-7 inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-zinc-200 backdrop-blur-xl sm:text-[13px]"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
            </span>
            <span className="truncate">{t.hero.availability}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.06 }}
            className="max-w-[12ch] text-balance text-[clamp(2.9rem,8vw,6.8rem)] font-bold leading-[0.96] tracking-[-0.055em]"
          >
            <span className="block text-zinc-100">{t.hero.line1}</span>
            <span className="text-chrome block pb-2">{t.hero.line2}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.14 }}
            className="mt-6 max-w-[62ch] text-base leading-relaxed text-zinc-300 sm:text-lg"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.2 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#work"
              className="metallic-btn inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full px-7 text-sm font-bold tracking-tight sm:text-base"
            >
              {t.hero.ctaPrimary}
              <ArrowDownRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onOrderClick}
              className="glass-panel inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2.5 rounded-full px-6 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 active:scale-[0.98] sm:text-base"
            >
              <span className="text-chrome font-bold">{t.hero.ctaSecondary}</span>
              <ArrowUpRight className="h-4 w-4 text-zinc-300" aria-hidden="true" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="mt-12 grid max-w-2xl grid-cols-1 gap-4 border-t border-white/12 pt-6 sm:grid-cols-3"
          >
            {t.hero.stats.map((stat) => (
              <div key={stat.label} className="flex flex-row items-baseline justify-between gap-2 sm:block">
                <div className="text-xl font-bold tracking-tight text-white sm:text-2xl">{stat.value}</div>
                <div className="text-xs text-zinc-400 sm:mt-1 sm:text-sm">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right interactive stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.12 }}
          className="relative mx-auto w-full max-w-[560px] lg:col-span-5"
        >
          <div className="glass-panel relative aspect-[4/4.4] w-full overflow-hidden rounded-[32px] sm:aspect-square">
            {/* ambient glow inside stage */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(203,213,225,0.16),transparent_62%)]" />

            {mode === 'spiral' ? (
              <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
                <div className="relative mb-6 grid h-36 w-36 place-items-center rounded-full border border-white/15 bg-white/[0.03]">
                  <div className="absolute inset-4 animate-spin rounded-full border border-dashed border-slate-300/40" style={{ animationDuration: '18s' }} />
                  <MousePointerClick className="h-10 w-10 text-zinc-200" strokeWidth={1.3} />
                </div>
                <h2 className="text-xl font-semibold tracking-tight text-white">LineSpiral · React Bits</h2>
                <p className="mt-2 max-w-xs text-sm text-zinc-400">{t.hero.modeHint.spiral}</p>
                <button
                  type="button"
                  onClick={triggerBurst}
                  disabled={Boolean(reduce)}
                  className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Sparkles className="h-4 w-4" />
                  Burst
                </button>
              </div>
            ) : (
              <Suspense
                fallback={
                  <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
                    <div className="h-48 w-48 rounded-full bg-[radial-gradient(circle_at_30%_25%,#ffffff,#64748b_45%,#18181b_75%)] opacity-80" />
                  </div>
                }
              >
                <ChromeScene mobile={isMobile} active={inView} />
              </Suspense>
            )}

            {/* Stage HUD */}
            <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-5 text-[11px] uppercase tracking-[0.16em] text-zinc-400 font-mono-tech">
              <span>IRLEC / REALTIME</span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-300" />
                {mode === 'chrome' ? 'R3F' : mode === 'spiral' ? 'WEBGL2' : '3D + GLSL'}
              </span>
            </div>

            {/* Segmented visual switcher */}
            <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/12 bg-zinc-950/70 p-1.5 backdrop-blur-2xl sm:inset-x-4 sm:bottom-4">
              <div role="group" aria-label={t.hero.modeLabel} className="grid grid-cols-3 gap-1">
                {modes.map((m) => {
                  const active = mode === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMode(m)}
                      aria-pressed={active}
                      className={`relative min-h-[42px] cursor-pointer rounded-xl px-2 text-[11px] font-semibold transition-colors sm:text-xs ${
                        active ? 'text-zinc-950' : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="hero-mode-pill"
                          className="absolute inset-0 rounded-xl bg-gradient-to-b from-white to-slate-300"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        />
                      )}
                      <span className="relative z-10">{t.hero.modes[m]}</span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-1.5 px-2 pb-0.5 text-center text-[10px] text-zinc-400 sm:text-[11px]">{t.hero.modeHint[mode]}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
