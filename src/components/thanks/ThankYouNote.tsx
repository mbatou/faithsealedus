'use client';

import { useLanguage } from '@/context/LanguageContext';
import { Reveal } from '@/components/Reveal';
import { MarkDivider } from '@/components/Mark';

/** The couple's letter to their guests. */
export function ThankYouNote() {
  const { t } = useLanguage();
  const h = t.thanks;
  return (
    <section id="note" className="section-pad relative overflow-hidden bg-noir">
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.04] blur-[120px]"
      />
      <Reveal className="container-page relative">
        <div className="mx-auto max-w-2xl">
          <p className="eyebrow text-center">{h.noteKicker}</p>
          <MarkDivider className="mt-6" />
          <p className="mt-10 font-serif text-2xl italic text-gold sm:text-3xl">{h.greeting}</p>
          <div className="mt-6 space-y-6 text-lg font-light leading-relaxed text-ivory/90 sm:text-xl">
            {h.paragraphs.map((para, i) => (
              <p key={i} className={i === 0 ? 'font-serif text-2xl leading-snug text-ivory sm:text-[1.7rem]' : ''}>
                {para}
              </p>
            ))}
          </div>
          <p className="mt-10 font-light text-ivory-dim">{h.closing}</p>
          <p className="mt-2 font-serif text-3xl italic text-ivory sm:text-4xl">{h.signature}</p>
        </div>
      </Reveal>
    </section>
  );
}
