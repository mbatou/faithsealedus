import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MiniHeader } from '@/components/photos/MiniHeader';
import { Footer } from '@/components/Footer';
import { ChapterView } from '@/components/thanks/ChapterView';
import { CHAPTER_IDS, isChapter } from '@/lib/album';

const TITLES: Record<string, string> = {
  signing: 'The Signing',
  traditional: 'The Traditional Wedding',
  senegal: 'The day in Dakar',
  us: 'Just us',
};

export function generateStaticParams() {
  return CHAPTER_IDS.map((chapter) => ({ chapter }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { chapter: string } }): Metadata {
  return {
    title: `${TITLES[params.chapter] ?? 'The album'} · Augusta & Georges`,
    robots: { index: false, follow: false },
  };
}

export default function ChapterPage({ params }: { params: { chapter: string } }) {
  if (!isChapter(params.chapter)) notFound();
  return (
    <>
      <MiniHeader />
      <ChapterView id={params.chapter} />
      <Footer />
    </>
  );
}
