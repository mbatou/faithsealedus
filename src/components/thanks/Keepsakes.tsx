'use client';

import { useLanguage } from '@/context/LanguageContext';
import { PhotoCloud } from '@/components/photos/PhotoCloud';
import { Prayers } from '@/components/Prayers';

/** The guests' album, introduced as part of the thank-you page. */
export function GuestPhotos() {
  const { t } = useLanguage();
  const h = t.thanks;
  return <PhotoCloud heading={{ kicker: h.guestsKicker, title: h.guestsTitle, intro: h.guestsIntro }} />;
}

/** Every blessing the guests left, kept as a keepsake. */
export function Blessings() {
  const { t } = useLanguage();
  const h = t.thanks;
  return <Prayers heading={{ kicker: h.blessingsKicker, title: h.blessingsTitle, intro: h.blessingsIntro }} />;
}
