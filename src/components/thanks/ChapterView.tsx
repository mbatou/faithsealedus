"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Lightbox } from "@/components/photos/PhotoGallery";
import { MarkDivider } from "@/components/Mark";
import {
  CHAPTER_IDS,
  PHOTOGRAPHER,
  PHOTOGRAPHER_URL,
  chapterParts,
  chapterPhotos,
  type ChapterId,
} from "@/lib/album";

function fill(s: string, vars: Record<string, string | number>): string {
  return s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
}

/** Every photo of one chapter, in the order they were taken. */
export function ChapterView({ id }: { id: ChapterId }) {
  const { t } = useLanguage();
  const h = t.thanks;
  const c = h.chapters[id];
  const photos = useMemo(() => chapterPhotos(id), [id]);
  const parts = useMemo(() => chapterParts(id), [id]);
  const [active, setActive] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-noir pb-24">
      <section className="container-page pt-14 text-center sm:pt-20">
        <Link
          href="/#album"
          className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ivory-dim transition hover:text-gold"
        >
          ← {h.back}
        </Link>
        <p className="eyebrow mt-10">{c.when}</p>
        <h1 className="mt-4 font-serif text-[2.6rem] font-semibold leading-tight text-ivory sm:text-6xl">
          {c.title}
        </h1>
        <MarkDivider className="mt-6" />
        <p className="mx-auto mt-6 max-w-xl font-light leading-relaxed text-ivory-dim">
          {c.blurb}
        </p>
        <p className="mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-gold/80">
          {photos.length} ·{" "}
          <a
            href={PHOTOGRAPHER_URL}
            target="_blank"
            rel="noreferrer"
            className="underline-offset-4 transition hover:text-gold hover:underline"
          >
            {fill(h.credit, { name: PHOTOGRAPHER })}
          </a>
        </p>
      </section>

      {/* Each moment of the chapter; masonry columns keep each photo's own shape */}
      {parts.map((part) => (
        <section
          key={part.id ?? "all"}
          className="mx-auto mt-12 max-w-7xl px-2 sm:px-6"
        >
          {part.id && (
            <div className="mb-8 mt-16 flex flex-col items-center text-center first:mt-4">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-gold">
                {h.parts[part.id as keyof typeof h.parts].when} ·{" "}
                {part.photos.length}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-ivory sm:text-4xl">
                {h.parts[part.id as keyof typeof h.parts].title}
              </h2>
            </div>
          )}
          <div className="columns-2 gap-2 sm:columns-3 sm:gap-3 lg:columns-4">
            {part.photos.map((p, j) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setActive(part.start + j)}
                className="group mb-2 block w-full overflow-hidden bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:mb-3"
                style={{ aspectRatio: `${p.width} / ${p.height}` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.thumbUrl}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="block h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                />
              </button>
            ))}
          </div>
        </section>
      ))}

      {/* The other chapters */}
      <nav className="container-page mt-20 text-center">
        <p className="eyebrow">{h.more}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {CHAPTER_IDS.filter((x) => x !== id).map((x) => (
            <Link key={x} href={`/album/${x}`} className="btn-ghost">
              {h.chapters[x].title}
            </Link>
          ))}
          <Link href="/gallery" className="btn-ghost">
            {h.guestAlbum}
          </Link>
        </div>
      </nav>

      <AnimatePresence>
        {active !== null && (
          <Lightbox
            photos={photos}
            index={active}
            onIndex={setActive}
            onClose={() => setActive(null)}
            onNearEnd={() => {}}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
