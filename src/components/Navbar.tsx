import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n';
import { SITE_CONFIG } from '../config';

export function Navbar({ onOrderClick }: { onOrderClick: () => void }) {
  const { lang, setLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('#work');
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { href: '#work', label: t.nav.work },
    { href: '#services', label: t.nav.services },
    { href: '#pricing', label: t.nav.pricing },
    { href: '#contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const y = window.scrollY + 180;
      let current = '#work';
      for (const link of links) {
        const el = document.querySelector(link.href);
        if (el && (el as HTMLElement).offsetTop <= y) current = link.href;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [lang]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const goOrder = () => {
    setMenuOpen(false);
    onOrderClick();
  };

  return (
    <header className="fixed inset-x-0 top-3 z-30 px-3 sm:top-4 sm:px-6">
      <nav
        aria-label="Primary"
        className={`glass-panel mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full py-2 pl-4 pr-2 transition-all duration-300 sm:pl-5 ${
          scrolled ? 'shadow-2xl shadow-black/60' : ''
        }`}
      >
        <a
          href="#top"
          className="flex min-h-[44px] items-center gap-2.5 rounded-full pr-2 text-sm font-extrabold tracking-[0.18em] text-white"
          aria-label={`${SITE_CONFIG.brand} home`}
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-white via-slate-300 to-slate-600 text-xs font-black text-zinc-950 shadow-inner">
            I
          </span>
          <span>IRLEC<span className="text-zinc-500">®</span></span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const isActive = active === link.href;
            return (
              <li key={link.href} className="relative">
                <a
                  href={link.href}
                  className={`relative flex min-h-[40px] items-center rounded-full px-4 text-sm font-medium transition-colors ${
                    isActive ? 'text-zinc-950' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-b from-white to-slate-300"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Language"
            className="flex items-center rounded-full border border-white/10 bg-white/[0.04] p-0.5 text-xs font-semibold"
          >
            {(['en', 'ru'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={`min-h-[36px] min-w-[38px] cursor-pointer rounded-full px-2 transition-colors ${
                  lang === code ? 'bg-white/90 text-zinc-950' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={goOrder}
            className="metallic-btn hidden min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-bold tracking-tight sm:flex lg:px-5 lg:text-sm"
          >
            <span className="hidden md:inline">{t.nav.order}</span>
            <span className="md:hidden">50,000 ₸</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/5 text-white lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="glass-panel mx-auto mt-2 max-w-6xl rounded-3xl p-4 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[48px] items-center justify-between rounded-2xl px-4 text-base font-medium text-zinc-100 hover:bg-white/8"
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4 text-zinc-400" />
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={goOrder}
              className="metallic-btn mt-3 flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl text-sm font-bold"
            >
              {t.nav.order}
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
