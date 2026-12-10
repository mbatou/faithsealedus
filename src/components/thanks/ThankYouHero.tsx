'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { Mark } from '@/components/Mark';
import type { AlbumPhoto } from '@/lib/album';

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * The cover: one of the couple's portraits and a large "Thank you". On phones
 * the portrait fills the screen behind the words; on wide screens it stands
 * framed beside them.
 */
export function ThankYouHero({ cover }: { cover: AlbumPhoto }) {
  const { t } = useLanguage();
  const h = t.thanks;

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden bg-noir">
      {/* Phone: full-bleed portrait */}
      <div aria-hidden className="absolute inset-0 lg:hidden">
        <motion.img
          src={cover.url}
          alt=""
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.4, ease }}
          className="h-full w-full object-cover"
          style={{ objectPosition: '50% 25%' }}
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-noir/40 via-noir/10 to-noir" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-noir via-noir/80 to-transparent" />
      </div>

      <div className="container-page relative flex min-h-[100svh] items-end pb-20 pt-24 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:pb-16">
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease }}
          >
            <Mark className="mx-auto h-7 w-12 text-gold lg:mx-0" />
            <p className="eyebrow mt-7">{h.eyebrow}</p>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.5, ease }}
            className="mt-5 font-serif text-[4.5rem] font-semibold italic leading-[0.95] text-ivory drop-shadow-[0_2px_30px_rgba(0,0,0,0.55)] sm:text-[6.5rem] lg:text-[8rem]"
          >
            {h.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.9 }}
            className="mt-6 font-serif text-xl text-gold sm:text-2xl"
          >
            {h.sub}
            <span className="mt-2 block font-sans text-sm font-light uppercase tracking-[0.25em] text-ivory-dim">
              Augusta &amp; Georges
            </span>
          </motion.p>
        </div>

        {/* Wide screens: the portrait in its gold frame */}
        <motion.figure
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, delay: 0.2, ease }}
          className="relative hidden lg:block"
        >
          <div className="absolute -inset-4 border border-gold/30" aria-hidden />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cover.url}
            alt="Augusta & Georges"
            className="relative block max-h-[78vh] w-full object-cover shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
            style={{ aspectRatio: `${cover.width} / ${cover.height}` }}
            fetchPriority="high"
          />
        </motion.figure>
      </div>

      <div aria-hidden className="absolute inset-x-0 bottom-6 flex justify-center">
        <span className="block h-10 w-px animate-pulse bg-gradient-to-b from-gold/70 to-transparent" />
      </div>
    </section>
  );
}
