import { Atom, Box, Code2, Cpu, Layers, Search, Wind } from 'lucide-react';
import { useLanguage } from '../i18n';

const stack = [
  { name: 'React', Icon: Atom },
  { name: 'Three.js', Icon: Box },
  { name: 'Framer Motion', Icon: Layers },
  { name: 'Motion', Icon: Code2 },
  { name: 'WebGL2', Icon: Cpu },
  { name: 'Tailwind', Icon: Wind },
  { name: 'SEO', Icon: Search },
];

export function Marquee() {
  const { t } = useLanguage();
  return (
    <section aria-label={t.marqueeLabel} className="marquee-wrap relative overflow-hidden border-y border-white/10 bg-white/[0.02] py-7">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#08080a] to-transparent sm:w-36" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#08080a] to-transparent sm:w-36" />
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {stack.map(({ name, Icon }) => (
              <div key={`${copy}-${name}`} className="flex items-center gap-10 px-6 sm:gap-14 sm:px-9">
                <div className="flex items-center gap-3.5">
                  <Icon className="h-6 w-6 text-zinc-400" strokeWidth={1.5} aria-hidden="true" />
                  <span className="whitespace-nowrap text-2xl font-bold tracking-tight text-zinc-200 sm:text-3xl">{name}</span>
                </div>
                <span className="h-1.5 w-1.5 rotate-45 bg-zinc-600" aria-hidden="true" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
