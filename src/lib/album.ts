// The photographer's album: three chapters of the week, as web-sized copies
// (2048 px full, 720 px thumbnails) listed in album-manifest.json in the order
// they were taken. Files live under ALBUM_BASE/<chapter>/<file>.jpg and
// <file>-t.jpg.
import manifest from './album-manifest.json';
import type { GalleryPhoto, PhotoCountry, PhotoEvent } from './photo-rules';

export const CHAPTER_IDS = ['signing', 'traditional', 'us'] as const;
export type ChapterId = (typeof CHAPTER_IDS)[number];

export const PHOTOGRAPHER = 'Skykid Photography';
export const PHOTOGRAPHER_URL = 'https://www.instagram.com/skykid.photography/';

/** Where the files are served from: a Blob store URL, or the site's own /album. */
export const ALBUM_BASE = (process.env.NEXT_PUBLIC_ALBUM_BASE ?? '/album').replace(/\/$/, '');

interface ChapterMeta {
  /** The signature line on the frame and the keepsake. */
  line: string;
  country: PhotoCountry;
  event: PhotoEvent;
  /** Highlights for the home page, the first one leading. */
  picks: string[];
}

export const CHAPTERS: Record<ChapterId, ChapterMeta> = {
  signing: {
    line: '1 · XII · MMXXVI',
    country: 'ghana',
    event: 'civil',
    picks: ['8w4a1363', '8w4a1346', '8w4a1370', '8w4a1405', '8w4a1427', '8w4a1522'],
  },
  traditional: {
    line: 'Accra · 2 · XII · MMXXVI',
    country: 'ghana',
    event: 'traditional',
    picks: ['8w4a2601', '8w4a1806', '8w4a2053', '8w4a2551', '8w4a2887', '8w4a2420'],
  },
  us: {
    line: 'XII · MMXXVI',
    country: 'ghana',
    event: 'moments',
    // The cover (8w4a2754) opens the page, so this chapter leads with another.
    picks: ['8w4a2733', '8w4a2775', '8w4a1954', '8w4a2739', '8w4a2809'],
  },
};

/** The cover of the thank-you page. */
export const COVER = { chapter: 'us' as ChapterId, file: '8w4a2754' };

export function isChapter(v: unknown): v is ChapterId {
  return typeof v === 'string' && (CHAPTER_IDS as readonly string[]).includes(v);
}

export type AlbumPhoto = GalleryPhoto & { line: string; file: string };

function toPhoto(chapter: ChapterId, [file, w, h]: [string, number, number]): AlbumPhoto {
  const meta = CHAPTERS[chapter];
  const url = `${ALBUM_BASE}/${chapter}/${file}.jpg`;
  return {
    id: `${chapter}-${file}`,
    url,
    thumbUrl: `${ALBUM_BASE}/${chapter}/${file}-t.jpg`,
    width: w,
    height: h,
    caption: null,
    country: meta.country,
    event: meta.event,
    name: PHOTOGRAPHER,
    createdAt: '2026-12-01T00:00:00Z',
    line: meta.line,
    file: url,
  };
}

const DATA = manifest as unknown as Record<ChapterId, [string, number, number][]>;

export function chapterPhotos(chapter: ChapterId): AlbumPhoto[] {
  return DATA[chapter].map((row) => toPhoto(chapter, row));
}

export function chapterPicks(chapter: ChapterId): AlbumPhoto[] {
  const all = chapterPhotos(chapter);
  return CHAPTERS[chapter].picks
    .map((f) => all.find((p) => p.id === `${chapter}-${f}`))
    .filter((p): p is AlbumPhoto => !!p);
}

export function albumPhoto(chapter: ChapterId, file: string): AlbumPhoto | undefined {
  return chapterPhotos(chapter).find((p) => p.id === `${chapter}-${file}`);
}
