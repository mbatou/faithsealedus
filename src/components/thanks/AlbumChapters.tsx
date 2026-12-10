'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeading } from '@/components/SectionHeading';
import { Lightbox } from '@/components/photos/PhotoGallery';
import {
  CHAPTER_IDS,
  PHOTOGRAPHER,
  PHOTOGRAPHER_URL,
  chapterPhotos,
  chapterPicks,
  type AlbumPhoto,
  type ChapterId,
} from '@/lib/album';

function fill(s: string, vars: Record<string, string | number>): string {
  return s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
}

/** One tile of a chapter collage: cropped, with a slow zoom on hover. */
function Tile({
  photo,
  big,
  className,
  onOpen,
}: {
  photo: AlbumPhoto;
  big?: boolean;
  className: string;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={`group relative block overflow-hidden bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={big ? photo.url : photo.thumbUrl}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition duration-[1.6s] ease-out group-hover:scale-[1.04]"
      />
      <span aria-hidden className="absolute inset-0 ring-1 ring-inset ring-gold/0 transition group-hover:ring-gold/50" />
    </button>
  );
}

function Chapter({ id, index }: { id: ChapterId; index: number }) {
  const { t } = useLanguage();
  const h = t.thanks;
  const c = h.chapters[id];
  const all = useMemo(() => chapterPhotos(id), [id]);
  const picks = useMemo(() => chapterPicks(id).slice(0, 5), [id]);
  const [active, setActive] = useState<number | null>(null);
  const open = (p: AlbumPhoto) => setActive(all.findIndex((x) => x.id === p.id));
  const flip = index % 2 === 1;

  return (
    <article id={`chapter-${id}`} className="scroll-mt-24">
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className={`flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between ${flip ? 'sm:flex-row-reverse sm:text-right' : ''}`}
      >
        <div className={flip ? 'sm:items-end' : ''}>
          <p className="flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-gold sm:inline-flex">
            <span className="index-num">{String(index + 1).padStart(2, '0')}</span>
            <span aria-hidden className="h-px w-8 bg-gold/40" />
            {c.when}
          </p>
          <h3 className="mt-3 font-serif text-4xl font-semibold leading-tight text-ivory sm:text-5xl">{c.title}</h3>
          <p className="mt-3 max-w-lg text-base font-light leading-relaxed text-ivory-dim">{c.blurb}</p>
        </div>
        <Link href={`/album/${id}`} className="btn-ghost shrink-0 self-start sm:self-end">
          {fill(h.seeAll, { n: all.length })} →
        </Link>
      </motion.header>

      {/* Collage: one lead photo, four beside it */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1.2 }}
        className="mt-8 grid grid-cols-2 gap-2 sm:grid-flow-dense sm:grid-cols-4 sm:gap-3"
      >
        {picks.map((p, i) => (
          <Tile
            key={p.id}
            photo={p}
            big={i === 0}
            onOpen={() => open(p)}
            className={
              i === 0
                ? `col-span-2 row-span-2 aspect-[4/5] sm:aspect-auto ${flip ? 'sm:col-start-3' : ''}`
                : 'aspect-square'
            }
          />
        ))}
      </motion.div>

      <AnimatePresence>
        {active !== null && active >= 0 && (
          <Lightbox
            photos={all}
            index={active}
            onIndex={setActive}
            onClose={() => setActive(null)}
            onNearEnd={() => {}}
          />
        )}
      </AnimatePresence>
    </article>
  );
}

/** The photographer's album, chapter by chapter. */
export function AlbumChapters() {
  const { t } = useLanguage();
  const h = t.thanks;
  return (
    <section id="album" className="section-pad bg-noir">
      <div className="container-page">
        <SectionHeading kicker={h.albumKicker} title={h.albumTitle} intro={h.albumIntro} />
        <p className="mt-4 text-center text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-ivory-dim">
          <a
            href={PHOTOGRAPHER_URL}
            target="_blank"
            rel="noreferrer"
            className="underline-offset-4 transition hover:text-gold hover:underline"
          >
            {fill(h.credit, { name: PHOTOGRAPHER })}
          </a>
        </p>
        <div className="mt-20 space-y-28 sm:space-y-36">
          {CHAPTER_IDS.map((id, i) => (
            <Chapter key={id} id={id} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
