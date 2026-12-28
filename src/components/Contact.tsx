import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, MessageCircle, Send, ShieldCheck } from 'lucide-react';
import FoldSend from './FoldSend/FoldSend';
import { GlassCard } from './GlassCard';
import { SITE_CONFIG, buildTelegramUrl, buildWhatsappUrl, formatPrice } from '../config';
import { useLanguage } from '../i18n';

export type ProjectType = 'landing' | 'webgl' | 'commerce' | 'other';

export interface OrderDraft {
  projectType: ProjectType;
  scopeText: string;
  nonce: number;
}

interface ContactProps {
  draft: OrderDraft;
}

interface FormFields {
  name: string;
  contact: string;
  type: ProjectType;
  message: string;
}

interface SubmittedBrief {
  text: string;
  serverMode: boolean;
}

export function Contact({ draft }: ContactProps) {
  const { t, lang } = useLanguage();
  const [fields, setFields] = useState<FormFields>({ name: '', contact: '', type: draft.projectType, message: '' });
  const [scopeText, setScopeText] = useState(draft.scopeText);
  const [errors, setErrors] = useState<{ name?: string; contact?: string }>({});
  const [errorBanner, setErrorBanner] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedBrief | null>(null);
  const [copied, setCopied] = useState(false);
  const foldWrapRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!draft.nonce) return;
    setFields((prev) => ({ ...prev, type: draft.projectType }));
    setScopeText(draft.scopeText);
    setSubmitted(null);
    setErrorBanner('');
    const timer = window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 650);
    return () => window.clearTimeout(timer);
  }, [draft]);

  const validate = () => {
    const next: { name?: string; contact?: string } = {};
    if (fields.name.trim().length < 2) {
      next.name = lang === 'ru' ? 'Укажите имя (минимум 2 символа)' : 'Please enter your name (2+ characters)';
    }
    const c = fields.contact.trim();
    const isTelegram = /^@[A-Za-z0-9_]{4,}$/.test(c);
    const isPhone = /^\+?[\d\s()-]{10,}$/.test(c);
    if (!isTelegram && !isPhone) {
      next.contact = lang === 'ru' ? 'Введите @username в Telegram или номер WhatsApp' : 'Enter your Telegram @username or WhatsApp phone number';
    }
    return next;
  };

  const buildBriefText = () => {
    const typeLabel = t.contact.types[fields.type];
    return [
      `IRLEC — ${t.contact.formTitle}`,
      `${t.contact.name}: ${fields.name.trim()}`,
      `${t.contact.contact}: ${fields.contact.trim()}`,
      `${t.contact.type}: ${typeLabel}`,
      scopeText ? `${t.contact.scopeSummary}: ${scopeText}` : '',
      fields.message.trim() ? `${t.contact.message}: ${fields.message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSend = async () => {
    const foundErrors = validate();
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) {
      throw new Error('validation');
    }

    const payload = {
      name: fields.name.trim(),
      contact: fields.contact.trim(),
      type: fields.type,
      scope: scopeText,
      message: fields.message.trim(),
      estimatedTotal: formatPrice(SITE_CONFIG.priceAnchor),
    };

    if (SITE_CONFIG.orderEndpoint) {
      const response = await fetch(SITE_CONFIG.orderEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(`Request failed (${response.status})`);
      setSubmitted({ text: buildBriefText(), serverMode: true });
      return;
    }

    // Local demo mode: persist locally and resolve so FoldSend completes its flight choreography.
    await new Promise((resolve) => window.setTimeout(resolve, 1050));
    try {
      const key = 'irlec_inquiries';
      const existing = JSON.parse(localStorage.getItem(key) || '[]');
      const list = Array.isArray(existing) ? existing : [];
      list.push({ ...payload, id: `${Date.now()}`, createdAt: new Date().toISOString() });
      localStorage.setItem(key, JSON.stringify(list.slice(-20)));
    } catch {
      // Storage may be unavailable in strict private mode; still allow copy/Telegram handoff.
    }
    setSubmitted({ text: buildBriefText(), serverMode: false });
  };

  const onFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    foldWrapRef.current?.querySelector('button')?.click();
  };

  const copyBrief = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = submitted.text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const quickGreeting =
    lang === 'ru'
      ? 'Здравствуйте! Хочу обсудить сайт за 50 000 ₸.'
      : 'Hi IRLEC! I would like to discuss a 50,000 ₸ website.';

  return (
    <footer id="contact" className="relative scroll-mt-24 overflow-hidden pt-24 lg:pt-32">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 top-20 bg-[radial-gradient(ellipse_60%_50%_at_75%_55%,rgba(160,165,177,0.12),transparent_70%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left intro & direct links */}
          <div className="lg:col-span-5">
            <h2 className="text-chrome text-4xl font-bold leading-[1.05] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
              {t.contact.title}
            </h2>
            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-zinc-300 sm:text-lg">{t.contact.subtitle}</p>

            <div className="mt-9 space-y-3">
              <a
                href={buildTelegramUrl(quickGreeting)}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel group flex min-h-[76px] items-center justify-between rounded-3xl px-5 py-4 transition-transform hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-zinc-950">
                    <Send className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-base font-bold text-white">{t.contact.telegramLabel}</span>
                    <span className="block text-xs text-zinc-400">{t.contact.telegramHint}</span>
                  </span>
                </div>
                <ArrowUpRight className="h-5 w-5 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
              </a>

              <a
                href={buildWhatsappUrl(quickGreeting)}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel group flex min-h-[76px] items-center justify-between rounded-3xl px-5 py-4 transition-transform hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/15 bg-white/8 text-white">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-base font-bold text-white">{t.contact.whatsappLabel}</span>
                    <span className="block text-xs text-zinc-400">{t.contact.whatsappHint}</span>
                  </span>
                </div>
                <ArrowUpRight className="h-5 w-5 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
              </a>
            </div>

            <div className="mt-8 flex items-center gap-3 text-xs text-zinc-400">
              <ShieldCheck className="h-4 w-4 shrink-0 text-zinc-300" />
              <span>{lang === 'ru' ? 'Фиксация цены и сроков до старта · 2 раунда правок' : 'Scope & deadline locked before start · 2 revision rounds'}</span>
            </div>
          </div>

          {/* Glass order form */}
          <div className="lg:col-span-7">
            <GlassCard tilt={false}>
              <form onSubmit={onFormSubmit} noValidate className="p-5 sm:p-8 lg:p-10">
                <div className="mb-6 flex items-center justify-between gap-3">
                  <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">{t.contact.formTitle}</h3>
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono-tech text-xs text-zinc-300">50 000 ₸</span>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="order-name" className="mb-2 block text-sm font-medium text-zinc-200">
                      {t.contact.name}
                    </label>
                    <input
                      ref={nameRef}
                      id="order-name"
                      type="text"
                      autoComplete="name"
                      value={fields.name}
                      onChange={(e) => {
                        setFields((p) => ({ ...p, name: e.target.value }));
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      placeholder={t.contact.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'order-name-error' : undefined}
                      className="field-input"
                    />
                    {errors.name && (
                      <p id="order-name-error" className="mt-1.5 text-xs text-[#f29b91]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="order-contact" className="mb-2 block text-sm font-medium text-zinc-200">
                      {t.contact.contact}
                    </label>
                    <input
                      id="order-contact"
                      type="text"
                      autoComplete="tel"
                      value={fields.contact}
                      onChange={(e) => {
                        setFields((p) => ({ ...p, contact: e.target.value }));
                        if (errors.contact) setErrors((p) => ({ ...p, contact: undefined }));
                      }}
                      placeholder={t.contact.contactPlaceholder}
                      aria-invalid={Boolean(errors.contact)}
                      aria-describedby={errors.contact ? 'order-contact-error' : undefined}
                      className="field-input"
                    />
                    {errors.contact && (
                      <p id="order-contact-error" className="mt-1.5 text-xs text-[#f29b91]">
                        {errors.contact}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="order-type" className="mb-2 block text-sm font-medium text-zinc-200">
                    {t.contact.type}
                  </label>
                  <select
                    id="order-type"
                    value={fields.type}
                    onChange={(e) => setFields((p) => ({ ...p, type: e.target.value as ProjectType }))}
                    className="field-input cursor-pointer"
                  >
                    <option value="landing">{t.contact.types.landing}</option>
                    <option value="webgl">{t.contact.types.webgl}</option>
                    <option value="commerce">{t.contact.types.commerce}</option>
                    <option value="other">{t.contact.types.other}</option>
                  </select>
                </div>

                {scopeText && (
                  <div className="mt-5 flex items-start justify-between gap-3 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3">
                    <div className="text-xs text-zinc-300">
                      <span className="font-semibold text-white">{t.contact.scopeSummary}: </span>
                      {scopeText}
                    </div>
                    <button
                      type="button"
                      onClick={() => setScopeText('')}
                      aria-label="Clear selected scope"
                      className="min-h-[44px] min-w-[44px] shrink-0 cursor-pointer rounded-full text-base text-zinc-300 hover:bg-white/10 hover:text-white"
                    >
                      ×
                    </button>
                  </div>
                )}

                <div className="mt-5">
                  <label htmlFor="order-message" className="mb-2 block text-sm font-medium text-zinc-200">
                    {t.contact.message}
                  </label>
                  <textarea
                    id="order-message"
                    rows={4}
                    value={fields.message}
                    onChange={(e) => setFields((p) => ({ ...p, message: e.target.value }))}
                    placeholder={t.contact.messagePlaceholder}
                    className="field-input resize-y"
                  />
                </div>

                {errorBanner && (
                  <div role="alert" className="mt-5 rounded-2xl border border-[#f29b91]/40 bg-[#f29b91]/10 px-4 py-3 text-sm text-[#f6c0ba]">
                    {errorBanner}
                  </div>
                )}

                <div className="mt-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <div ref={foldWrapRef} className="inline-flex rounded-full border border-white/20 bg-white/[0.05] p-1 shadow-[0_0_40px_-12px_rgba(226,232,240,0.35)]">
                    <FoldSend
                      onSend={handleSend}
                      onSuccess={() => setErrorBanner('')}
                      onError={(reason) => {
                        const isValidation = reason instanceof Error && reason.message === 'validation';
                        setErrorBanner(isValidation ? t.contact.errorValidation : t.contact.errorNetwork);
                      }}
                      label={t.contact.sendLabel}
                      pendingLabel={t.contact.pendingLabel}
                      successLabel={t.contact.successLabel}
                      retryLabel={t.contact.retryLabel}
                      background="#18181b"
                      color="#f4f4f5"
                      successColor="#8cd8b6"
                      errorColor="#f29b91"
                      width={196}
                      height={54}
                      radius={22}
                    />
                  </div>
                  <p className="max-w-xs text-xs leading-relaxed text-zinc-400 sm:text-right">{t.contact.localNote}</p>
                </div>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 180, damping: 22 }}
                    role="status"
                    className="mt-7 rounded-3xl border border-[#8cd8b6]/30 bg-[#8cd8b6]/[0.07] p-5"
                  >
                    <div className="flex items-center gap-2 text-base font-bold text-white">
                      <Check className="h-5 w-5 text-[#8cd8b6]" />
                      {t.contact.successTitle}
                    </div>
                    <p className="mt-1.5 text-sm text-zinc-300">{submitted.serverMode ? t.contact.successServer : t.contact.successDemo}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <a
                        href={buildWhatsappUrl(submitted.text)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#8cd8b6] px-4 text-xs font-bold text-zinc-950 transition hover:brightness-105"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        {t.contact.viaWhatsapp}
                      </a>
                      <a
                        href={buildTelegramUrl(submitted.text)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 text-xs font-semibold text-white hover:bg-white/20"
                      >
                        <Send className="h-3.5 w-3.5" />
                        {t.contact.viaTelegram}
                      </a>
                      <button
                        type="button"
                        onClick={copyBrief}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 text-xs font-semibold text-white hover:bg-white/20"
                      >
                        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        {copied ? t.contact.copied : t.contact.copy}
                      </button>
                    </div>
                  </motion.div>
                )}
              </form>
            </GlassCard>
          </div>
        </div>

        {/* Bottom footer bar */}
        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/10 py-8 text-xs text-zinc-400 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="font-extrabold tracking-[0.2em] text-white">IRLEC®</span>
            <span>{t.footer.tagline}</span>
          </div>
          <div className="flex items-center gap-5">
            <span>© {new Date().getFullYear()} IRLEC. {t.footer.rights}</span>
            <a href="#top" className="inline-flex min-h-[36px] items-center font-semibold text-zinc-200 hover:text-white">
              {t.footer.backTop} ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
