import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'ru';

const en = {
  nav: {
    work: 'Work',
    services: 'Services',
    pricing: 'Pricing',
    contact: 'Contact',
    order: 'Order for 50,000 ₸',
    openMenu: 'Open navigation',
    closeMenu: 'Close navigation',
  },
  hero: {
    availability: 'Nazar · Booking Q1 projects · Kazakhstan & worldwide',
    line1: 'Websites forged in',
    line2: 'liquid chrome.',
    subtitle:
      'Independent digital studio building conversion-focused websites with real-time 3D, tactile motion and sharp visual systems. Turnkey landing or portfolio from 50,000 ₸ — live in 7–14 days.',
    ctaPrimary: 'View Case Studies',
    ctaSecondary: '50,000 ₸ Package',
    modeLabel: 'Hero visual mode',
    modes: {
      fusion: 'Fusion',
      spiral: 'LineSpiral',
      chrome: 'Liquid Chrome',
    },
    modeHint: {
      fusion: 'WebGL2 spiral tunnel + live chrome sculpture',
      spiral: 'Full-bleed React Bits LineSpiral — click to burst',
      chrome: 'Three.js liquid-metal centerpiece — pure reflections',
    },
    stats: [
      { value: '50,000 ₸', label: 'Fixed flagship price' },
      { value: '7–14 days', label: 'Brief to launch' },
      { value: 'WebGL2', label: 'Real-time 3D, not video' },
    ],
    scroll: 'Scroll to explore',
  },
  work: {
    title: 'Selected work.',
    subtitle: 'Interactive builds you can actually touch. Open any case and explore the live 3D scene, motion system and purchase flow right here.',
    filters: { all: 'All projects', webgl: '3D / WebGL', motion: 'Motion commerce' },
    preview: 'Live preview',
    details: 'Case study',
    openNew: 'New tab',
    caseInfo: 'Case info',
    hideInfo: 'Hide info',
    orderSimilar: 'Order a similar build',
    stackLabel: 'Stack & techniques',
    metricsLabel: 'Conversion architecture',
    challengeLabel: 'Goal',
    solutionLabel: 'Solution',
    liveBadge: 'Live interactive demo',
    loadingDemo: 'Starting interactive scene…',
    auvaneNote: 'First 3D shader compile can take 5–25 seconds.',
    close: 'Close preview',
    cases: [
      {
        id: 'wishing-tree',
        filter: 'webgl',
        title: 'The Wishing Tree',
        category: '3D Holiday E-commerce',
        summary: 'A glass Christmas tree turning in real snow, dissolving into three refractive glass ornaments with a tactile fly-to-cart ritual.',
        tags: ['Three.js', 'Custom GLSL', 'WebGL2', 'Procedural geometry'],
        metrics: [
          { value: '3 SKUs', label: 'Individual 3D product scenes' },
          { value: 'Fly-to-cart', label: 'Animated purchase feedback' },
        ],
        challenge: 'Make a seasonal micro-store feel like a collectible glass atelier rather than a template catalogue.',
        solution: 'Custom dispersion shaders, snow particles, scroll-coupled camera transitions and an order drawer with product variants.',
      },
      {
        id: 'auvane',
        filter: 'webgl',
        title: 'Auvane',
        category: 'Product Storytelling · Industrial Design',
        summary: 'Pearl-ceramic hearing aids unpacked from their case in a cinematic, scroll-driven 3D story with exploded anatomy and sound controls.',
        tags: ['Three.js', 'PBR materials', 'Scroll choreography', 'Web Audio'],
        metrics: [
          { value: '4 chapters', label: 'Guided product narrative' },
          { value: '360°', label: 'Inspectable product detail' },
        ],
        challenge: 'Turn a medical-grade device into a desirable, high-craft consumer object without hiding how it works.',
        solution: 'Ceramic micro-roughness shaders, interactive teardown, hotspot annotations, audio feedback and specs assistant.',
      },
      {
        id: 'nocturne',
        filter: 'motion',
        title: 'Nocturne',
        category: 'Beverage E-commerce · Motion',
        summary: 'A late-night cold brew storefront pairing liquid cinema, parallax stills and kinetic typography with an animated cart flow.',
        tags: ['Motion UI', 'Video slides', 'Cart physics', 'Responsive'],
        metrics: [
          { value: '3 flavours', label: 'Cinematic hero slides' },
          { value: 'Arc → cart', label: 'Animated add-to-cart path' },
        ],
        challenge: 'Sell three close flavours with distinct moods while keeping ordering immediate and playful.',
        solution: 'Predecoded video clips, cross-fading slides, staggered headline choreography and curved fly-to-cart physics.',
      },
    ],
  },
  services: {
    title: 'Built for attention. Tuned for action.',
    subtitle: 'Strategy, visual craft and engineering in one hands-on pipeline — no hand-off gaps between design and code.',
    items: [
      {
        title: '3D & WebGL experiences',
        text: 'Interactive chrome, glass dispersion, product configurators and scroll-driven scenes that run at a smooth frame budget.',
        deliverables: 'Three.js · React Three Fiber · GLSL',
      },
      {
        title: 'Conversion landing pages',
        text: 'Clear offer hierarchy, fixed-price packages, persuasive case storytelling and frictionless order flows built around one action.',
        deliverables: 'UX architecture · Copy direction · CRO',
      },
      {
        title: 'Motion & liquid glass UI',
        text: 'Spring-based micro-interactions, React Bits components and tactile glass surfaces with disciplined, accessible motion.',
        deliverables: 'Framer Motion · React Bits · Tailwind',
      },
    ],
  },
  process: {
    title: 'From brief to live link in three moves.',
    steps: [
      { title: 'Brief & direction', time: 'Day 1–2', text: 'Lock the offer, references and conversion goal. You approve a visual direction before deep build starts.' },
      { title: 'Design & 3D build', time: 'Day 3–8', text: 'Custom layout, 3D scenes, motion and responsive UI assembled together — with a live preview link from day one.' },
      { title: 'Polish & launch', time: 'Day 9–14', text: 'Cross-device QA, speed tuning, SEO essentials and deployment. Two revision rounds included.' },
    ],
  },
  pricing: {
    title: 'One honest anchor. Zero surprises.',
    subtitle: 'Start with a complete 50,000 ₸ website or shape the exact scope with modular add-ons below.',
    flagshipBadge: 'Flagship package',
    flagshipTitle: 'Turnkey Landing / Portfolio',
    flagshipDesc: 'Everything a modern brand or specialist needs to look premium and convert visitors into inquiries.',
    priceNote: 'Fixed base price · 7–10 business days',
    features: [
      'Custom responsive design up to 6 sections',
      'Signature 3D or interactive motion accent',
      'Liquid glass UI & custom typography',
      'Lead form with validation & contact links',
      'Technical SEO & Open Graph setup',
      'Performance pass & 2 revision rounds',
    ],
    cta: 'Order for 50,000 ₸',
    scopeTitle: 'Configure your scope',
    scopeSubtitle: 'Optional upgrades. Toggle what you need — your estimate updates live.',
    baseLabel: 'Core 50,000 ₸ package',
    addons: {
      scene: { title: 'Extra interactive 3D scene', desc: 'Product viewer or custom WebGL centerpiece' },
      page: { title: 'Additional page / catalogue', desc: 'Extra route with shared design system' },
      seo: { title: 'Copywriting & SEO pack', desc: 'Offer copywriting and semantic structure' },
      express: { title: 'Priority 5-day sprint', desc: 'Front-of-queue production slot' },
    },
    estimatedTotal: 'Estimated total',
    estimateCta: 'Start with this scope',
    estimateNote: 'Final scope confirmed in a short brief before payment.',
  },
  marqueeLabel: 'Technologies used in production',
  contact: {
    title: 'Let’s build your next site.',
    subtitle: 'Tell me what you are launching. I will reply with a clear plan, timeline and fixed scope — usually within one business day.',
    telegramLabel: 'Telegram',
    telegramHint: '@irlec · Fastest reply',
    whatsappLabel: 'WhatsApp',
    whatsappHint: '+7 747 189 7066',    formTitle: 'Project inquiry',
    name: 'Name',
    namePlaceholder: 'Your name',
    contact: 'Telegram or WhatsApp',
    contactPlaceholder: '@username or +7 700 000 00 00',
    type: 'Project Type',
    types: {
      landing: 'Turnkey Landing / Portfolio · 50,000 ₸',
      webgl: '3D / WebGL Experience',
      commerce: 'E-commerce / Interactive Store',
      other: 'Custom Scope',
    },
    message: 'Message',
    messagePlaceholder: 'What are you building, when do you need it, and do you have references?',
    scopeSummary: 'Selected scope',
    sendLabel: 'Send inquiry',
    pendingLabel: 'Folding',
    successLabel: 'Sent',
    retryLabel: 'Retry',
    successTitle: 'Your brief is ready.',
    successDemo: 'Demo mode: saved in this browser. Send it to Nazar through a direct channel below.',
    successServer: 'Your inquiry was delivered. You can also reach me directly below.',
    viaTelegram: 'Send via Telegram',
    viaWhatsapp: 'Send via WhatsApp',
    copy: 'Copy brief',
    copied: 'Copied',
    errorValidation: 'Please fix the highlighted fields and press Send again.',
    errorNetwork: 'Could not deliver the brief. Press Retry or use a direct link below.',
    localNote: 'Demo form: submissions are stored locally in your browser until a production endpoint is connected.',
  },
  footer: {
    tagline: 'Nazar · IRLEC Digital Studio · Almaty / Remote',
    rights: 'All rights reserved.',
    backTop: 'Back to top',
  },
};


const ru: typeof en = {
  nav: {
    work: 'Работы',
    services: 'Услуги',
    pricing: 'Цены',
    contact: 'Контакты',
    order: 'Заказать за 50 000 ₸',
    openMenu: 'Открыть меню',
    closeMenu: 'Закрыть меню',
  },
  hero: {
    availability: 'Назар · Свободные слоты на I квартал · Казахстан и мир',
    line1: 'Сайты, отлитые из',
    line2: 'жидкого хрома.',
    subtitle:
      'Независимая digital-студия: делаю продающие сайты с настоящим 3D, тактильным моушном и чистой типографикой. Лендинг или портфолио под ключ от 50 000 ₸ — запуск за 7–14 дней.',
    ctaPrimary: 'Смотреть кейсы',
    ctaSecondary: 'Пакет 50 000 ₸',
    modeLabel: 'Режим фоновой графики',
    modes: {
      fusion: 'Fusion',
      spiral: 'LineSpiral',
      chrome: 'Жидкий хром',
    },
    modeHint: {
      fusion: 'Спиральный тоннель WebGL2 + 3D-сфера из хрома',
      spiral: 'React Bits LineSpiral на весь экран — кликните для вспышки',
      chrome: 'Жидкий металл на Three.js — чистые отражения',
    },
    stats: [
      { value: '50 000 ₸', label: 'Фиксированная база' },
      { value: '7–14 дней', label: 'От брифа до запуска' },
      { value: 'WebGL2', label: 'Настоящее 3D, не видео' },
    ],
    scroll: 'Листайте вниз',
  },
  work: {
    title: 'Избранные работы.',
    subtitle: 'Интерактивные сайты, которые можно потрогать. Откройте любой кейс и изучите живую 3D-сцену, анимации и покупку прямо на странице.',
    filters: { all: 'Все проекты', webgl: '3D / WebGL', motion: 'Моушн-коммерция' },
    preview: 'Открыть демо',
    details: 'Разбор кейса',
    openNew: 'В новой вкладке',
    caseInfo: 'О кейсе',
    hideInfo: 'Скрыть описание',
    orderSimilar: 'Заказать похожий сайт',
    stackLabel: 'Стек и технологии',
    metricsLabel: 'Конверсионная механика',
    challengeLabel: 'Задача',
    solutionLabel: 'Решение',
    liveBadge: 'Живое интерактивное демо',
    loadingDemo: 'Запускаю интерактивную сцену…',
    auvaneNote: 'Первый прогрев 3D-шейдеров может занять 5–25 секунд.',
    close: 'Закрыть превью',
    cases: [
      {
        id: 'wishing-tree',
        filter: 'webgl',
        title: 'The Wishing Tree',
        category: '3D новогодний магазин',
        summary: 'Стеклянная ёлка вращается в настоящем снегу и превращается в три хроматические игрушки с анимацией перелёта в корзину.',
        tags: ['Three.js', 'Custom GLSL', 'WebGL2', 'Процедурная геометрия'],
        metrics: [
          { value: '3 SKU', label: 'Отдельные 3D-сцены товаров' },
          { value: 'В корзину', label: 'Дуговая анимация покупки' },
        ],
        challenge: 'Превратить сезонный магазин в коллекционный ателье-стенд стеклянных игрушек.',
        solution: 'Шейдеры дисперсии, частицы снега, камера на скролле и корзина с выбором товара.',
      },
      {
        id: 'auvane',
        filter: 'webgl',
        title: 'Auvane',
        category: 'Продуктовый сторителлинг',
        summary: 'Керамические слуховые аппараты вынимаются из футляра в кинематографичной 3D-истории со скроллом, анатомией и управлением звуком.',
        tags: ['Three.js', 'PBR-материалы', 'Скролл-сцена', 'Web Audio'],
        metrics: [
          { value: '4 главы', label: 'Сценарий знакомства с продуктом' },
          { value: '360°', label: 'Детальный осмотр изделия' },
        ],
        challenge: 'Показать медицинское устройство как объект желания и высокой инженерной культуры.',
        solution: 'Микрорельеф керамики, разборка конструкции, аннотации узлов, звук и блок характеристик.',
      },
      {
        id: 'nocturne',
        filter: 'motion',
        title: 'Nocturne',
        category: 'Магазин напитков · Моушн',
        summary: 'Ночной магазин колд-брю с живой видеосъёмкой, параллаксом и кинетической типографикой вокруг удобной корзины.',
        tags: ['Motion UI', 'Видео-слайды', 'Физика корзины', 'Responsive'],
        metrics: [
          { value: '3 вкуса', label: 'Видео-слайды первого экрана' },
          { value: 'По дуге', label: 'Перелёт товара в корзину' },
        ],
        challenge: 'Развести настроение трёх близких вкусов и оставить покупку простой и быстрой.',
        solution: 'Предзагруженные видеоклипы, плавные смены слайдов и кривая перелёта банки в корзину.',
      },
    ],
  },
  services: {
    title: 'Цепляют внимание. Ведут к заявке.',
    subtitle: 'Стратегия, визуальный дизайн и код в одних руках — без потерь на стыке макета и разработки.',
    items: [
      {
        title: '3D и WebGL-опыт',
        text: 'Интерактивный хром, дисперсия стекла, 3D-обзоры продуктов и сцены на скролле с продуманным бюджетом кадров.',
        deliverables: 'Three.js · React Three Fiber · GLSL',
      },
      {
        title: 'Продающие лендинги',
        text: 'Понятная структура оффера, фиксированная цена, сильные кейсы и форма заявки без лишнего трения.',
        deliverables: 'UX-архитектура · Оффер · Конверсия',
      },
      {
        title: 'Моушн и жидкое стекло',
        text: 'Пружинные микроанимации, компоненты React Bits и тактильные стеклянные поверхности — с уважением к доступности.',
        deliverables: 'Framer Motion · React Bits · Tailwind',
      },
    ],
  },
  process: {
    title: 'От брифа до живой ссылки за три шага.',
    steps: [
      { title: 'Бриф и направление', time: 'День 1–2', text: 'Фиксируем оффер, референсы и цель. Вы утверждаете визуальный вектор до основной разработки.' },
      { title: 'Дизайн и 3D-сборка', time: 'День 3–8', text: 'Макет, 3D-сцены, анимации и адаптив собираются вместе — с живой превью-ссылкой с первого дня.' },
      { title: 'Полировка и запуск', time: 'День 9–14', text: 'Проверка на устройствах, скорость, базовое SEO и публикация. Два раунда правок включены.' },
    ],
  },
  pricing: {
    title: 'Честный флагман без скрытых доплат.',
    subtitle: 'Начните с полного пакета за 50 000 ₸ или соберите нужный объём из опций ниже.',
    flagshipBadge: 'Флагманский пакет',
    flagshipTitle: 'Лендинг или портфолио под ключ',
    flagshipDesc: 'Всё, чтобы бренд или специалист выглядел дорого и превращал посетителей в заявки.',
    priceNote: 'Фиксированная база · 7–10 рабочих дней',
    features: [
      'Уникальный адаптивный дизайн до 6 блоков',
      'Фирменный 3D- или моушн-акцент',
      'Liquid Glass UI и крупная типографика',
      'Форма заявки с валидацией и связью в Telegram',
      'Техническое SEO и Open Graph',
      'Оптимизация скорости и 2 раунда правок',
    ],
    cta: 'Заказать за 50 000 ₸',
    scopeTitle: 'Соберите свой объём',
    scopeSubtitle: 'Опциональные модули — включайте нужное, итог пересчитается сразу.',
    baseLabel: 'Базовый пакет за 50 000 ₸',
    addons: {
      scene: { title: 'Дополнительная 3D-сцена', desc: '3D-просмотр товара или свой WebGL-объект' },
      page: { title: 'Дополнительная страница / каталог', desc: 'Новый раздел в той же дизайн-системе' },
      seo: { title: 'Копирайтинг и SEO-пакет', desc: 'Тексты оффера и смысловая структура' },
      express: { title: 'Приоритетный спринт 5 дней', desc: 'Передвижение проекта в начало очереди' },
    },
    estimatedTotal: 'Предварительный итог',
    estimateCta: 'Продолжить с этим объёмом',
    estimateNote: 'Точный объём фиксируем в коротком брифе до оплаты.',
  },
  marqueeLabel: 'Стек технологий',
  contact: {
    title: 'Обсудим ваш следующий сайт?',
    subtitle: 'Расскажите, что запускаете. Отвечу с понятным планом, сроками и фиксированной сметой — обычно в течение рабочего дня.',
    telegramLabel: 'Telegram',
    telegramHint: '@irlec · Быстрее всего',
    whatsappLabel: 'WhatsApp',
    whatsappHint: '+7 747 189 7066',    formTitle: 'Заявка на проект',
    name: 'Имя',
    namePlaceholder: 'Как к вам обращаться',
    contact: 'Telegram или WhatsApp',
    contactPlaceholder: '@username или +7 700 000 00 00',
    type: 'Тип проекта',
    types: {
      landing: 'Лендинг / портфолио под ключ · 50 000 ₸',
      webgl: '3D / WebGL-опыт',
      commerce: 'Интернет-магазин / интерактивный магазин',
      other: 'Другой объём',
    },
    message: 'О проекте',
    messagePlaceholder: 'Что нужно запустить, к какому сроку и есть ли референсы?',
    scopeSummary: 'Выбранный объём',
    sendLabel: 'Отправить заявку',
    pendingLabel: 'Отправляю',
    successLabel: 'Готово',
    retryLabel: 'Ещё раз',
    successTitle: 'Заявка подготовлена.',
    successDemo: 'Демо-режим: бриф сохранён в этом браузере. Отправьте его Назару через удобный канал ниже.',
    successServer: 'Заявка отправлена. Вы также можете написать мне напрямую ниже.',
    viaTelegram: 'Отправить в Telegram',
    viaWhatsapp: 'Написать в WhatsApp',
    copy: 'Скопировать бриф',
    copied: 'Скопировано',
    errorValidation: 'Проверьте выделенные поля и нажмите отправку ещё раз.',
    errorNetwork: 'Не удалось отправить бриф. Нажмите «Ещё раз» или используйте прямую ссылку ниже.',
    localNote: 'Демо-форма: заявки сохраняются локально в браузере, пока не подключён рабочий сервер заявок.',
  },
  footer: {
    tagline: 'Назар · IRLEC Digital Studio · Алматы / Удалённо',
    rights: 'Все права защищены.',
    backTop: 'Наверх',
  },
};

const dictionary = { en, ru };
export type Copy = typeof en;

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Copy;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('irlec-lang');
      if (saved === 'ru' || saved === 'en') return saved;
    } catch {
      // ignore storage restrictions
    }
    return 'en';
  });

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem('irlec-lang', next);
    } catch {
      // ignore storage restrictions
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: dictionary[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}
