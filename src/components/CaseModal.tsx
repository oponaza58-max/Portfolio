import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Info, Layers, Loader2, X } from 'lucide-react';
import { CASE_MEDIA, CASE_ORDER, type CaseId } from '../config';
import { useLanguage } from '../i18n';

interface CaseModalProps {
  caseId: CaseId;
  initialShowInfo: boolean;
  onSwitch: (id: CaseId) => void;
  onClose: () => void;
  onOrderSimilar: (title: string) => void;
}

export function CaseModal({ caseId, initialShowInfo, onSwitch, onClose, onOrderSimilar }: CaseModalProps) {
  const { t } = useLanguage();
  const [showInfo, setShowInfo] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 && initialShowInfo : false
  );
  const [loaded, setLoaded] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const frameCleanupRef = useRef<(() => void) | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const wireIframeEscape = () => {
    frameCleanupRef.current?.();
    frameCleanupRef.current = null;
    try {
      const doc = frameRef.current?.contentDocument;
      const win = frameRef.current?.contentWindow;
      if (!doc || !win) return;
      const handler = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          onCloseRef.current();
        }
      };
      doc.addEventListener('keydown', handler, true);
      win.addEventListener('keydown', handler as EventListener, true);
      frameCleanupRef.current = () => {
        doc.removeEventListener('keydown', handler, true);
        win.removeEventListener('keydown', handler as EventListener, true);
      };
    } catch {
      // Cross-origin guard: close button remains available regardless.
    }
  };

  useEffect(() => {
    setLoaded(false);
  }, [caseId]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const prevActive = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey, true);
      frameCleanupRef.current?.();
      prevActive?.focus?.();
    };
  }, [onClose]);

  const media = CASE_MEDIA[caseId];
  const caseCopy = t.work.cases.find((c) => c.id === caseId) ?? t.work.cases[0];

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-2 backdrop-blur-md sm:p-4 lg:p-6"
      role="presentation"
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={caseCopy.title}
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 10 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="glass-panel flex h-[96dvh] w-full max-w-[1560px] flex-col overflow-hidden rounded-[22px] sm:h-[93dvh] sm:rounded-[28px]"
      >
        {/* Modal header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/12 bg-zinc-950/70 px-3 py-2.5 sm:px-4">
          <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto">
            <div role="tablist" aria-label="Case studies" className="flex shrink-0 items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1">
              {CASE_ORDER.map((id) => {
                const item = t.work.cases.find((c) => c.id === id)!;
                const active = id === caseId;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onSwitch(id)}
                    className={`relative min-h-[38px] cursor-pointer rounded-full px-3 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                      active ? 'text-zinc-950' : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="case-modal-tab"
                        className="absolute inset-0 rounded-full bg-gradient-to-b from-white to-slate-300"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{item.title}</span>
                  </button>
                );
              })}
            </div>
            <span className="hidden items-center gap-1.5 pl-2 text-xs text-emerald-200 xl:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              {t.work.liveBadge}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowInfo((v) => !v)}
              aria-pressed={showInfo}
              className={`inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition ${
                showInfo ? 'border-white/40 bg-white/15 text-white' : 'border-white/12 bg-white/5 text-zinc-300 hover:text-white'
              }`}
            >
              <Info className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{showInfo ? t.work.hideInfo : t.work.caseInfo}</span>
            </button>
            <a
              href={media.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-3 text-xs font-medium text-zinc-200 transition hover:bg-white/12"
            >
              <span className="hidden sm:inline">{t.work.openNew}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={t.work.close}
              className="grid h-[42px] w-[42px] cursor-pointer place-items-center rounded-full bg-white text-zinc-950 transition hover:bg-zinc-200"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="relative flex min-h-0 flex-1 flex-col lg:flex-row">
          <AnimatePresence initial={false}>
            {showInfo && (
              <motion.aside
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="z-10 max-h-[38dvh] w-full shrink-0 overflow-y-auto border-b border-white/12 bg-[#0d0d11]/95 lg:max-h-none lg:w-[360px] lg:border-b-0 lg:border-r"
              >
                <div className="w-full space-y-5 p-5 lg:p-6">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-400">{caseCopy.category}</p>
                    <h3 className="text-chrome mt-1.5 text-3xl font-bold tracking-tight">{caseCopy.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">{caseCopy.summary}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 border-y border-white/10 py-4">
                    {caseCopy.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="text-lg font-bold text-white">{m.value}</div>
                        <div className="mt-0.5 text-xs leading-snug text-zinc-400">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-400">{t.work.challengeLabel}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">{caseCopy.challenge}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-400">{t.work.solutionLabel}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">{caseCopy.solution}</p>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-400">
                      <Layers className="h-3.5 w-3.5" />
                      {t.work.stackLabel}
                    </h4>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {caseCopy.tags.map((tag) => (
                        <span key={tag} className="rounded-full border border-white/12 bg-white/5 px-2.5 py-1 text-xs text-zinc-200">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOrderSimilar(caseCopy.title)}
                    className="metallic-btn flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full px-4 text-sm font-bold"
                  >
                    {t.work.orderSimilar}
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          <div className="relative min-h-0 flex-1 bg-black">
            <iframe
              ref={frameRef}
              key={caseId}
              src={media.demoUrl}
              title={`${caseCopy.title} — live interactive demo`}
              onLoad={() => {
                wireIframeEscape();
                window.setTimeout(() => setLoaded(true), 500);
              }}
              allow="autoplay"
              allowFullScreen
              className="h-full w-full border-0 bg-[#0b0b0e]"
            />
            <AnimatePresence>
              {!loaded && (
                <motion.div
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-[#0b0b0e]/95 px-6 text-center"
                >
                  <Loader2 className="h-8 w-8 animate-spin text-zinc-200" />
                  <p className="mt-4 text-sm font-medium text-zinc-200">{t.work.loadingDemo}</p>
                  {caseId === 'auvane' && <p className="mt-2 max-w-sm text-xs text-zinc-400">{t.work.auvaneNote}</p>}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}
