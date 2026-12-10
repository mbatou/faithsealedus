import type { Metadata } from 'next';
import { MiniHeader } from '@/components/photos/MiniHeader';
import { PhotoGallery } from '@/components/photos/PhotoGallery';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'The album — Augusta & Georges',
  description: 'Our week, through your eyes.',
  robots: { index: false, follow: false },
};


export default function GalleryPage() {
  return (
    <>
      <MiniHeader />
      <PhotoGallery region="all" variant="page" />
      <Footer />
    </>
  );
}
