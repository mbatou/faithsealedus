import type { MealId } from './meals';

export type Language = 'en' | 'fr';

export interface WeekEvent {
  id: string;
  act: string;
  flag: string;
  country: string;
  city: string;
  date: string; // human-readable date + place line
  isoDate: string; // machine-readable, for the countdown
  blurb: string; // one descriptive sentence
  venue: string;
  time: string;
  dressCode: string;
  mapUrl: string;
}

export interface Movement {
  title: string;
  body: string;
}

export interface WitnessGroup {
  role: string;
  names: string;
  note?: string;
  tbd?: boolean;
}

export interface WitnessCity {
  act: string; // e.g. "Act I — Accra"
  flag: string;
  groups: WitnessGroup[];
}

export interface TravelItem {
  title: string;
  body: string;
}

export interface Dictionary {
  nav: {
    story: string;
    week: string;
    gallery: string;
    witnesses: string;
    prayers: string;
    travel: string;
    rsvp: string;
    photos: string;
    note: string;
    album: string;
    langLabel: string;
  };
  hero: {
    kicker: string; // tagline: "Two homelands, one union"
    tagline: string; // sub: "We're getting married…"
    dates: string; // "Accra — 2 December · Dakar — 5 December 2026"
    cta: string;
    scroll: string;
    and: string;
    bride: string;
    groom: string;
  };
  story: {
    kicker: string;
    title: string;
    movements: Movement[];
  };
  week: {
    kicker: string;
    title: string;
    intro: string;
    labels: {
      when: string;
      where: string;
      dress: string;
      map: string;
    };
    events: WeekEvent[];
  };
  gallery: {
    kicker: string;
    title: string;
    intro: string;
    empty: string;
  };
  witnesses: {
    kicker: string;
    title: string;
    intro: string;
    cities: WitnessCity[];
    godmother: WitnessGroup;
  };
  travel: {
    kicker: string;
    title: string;
    intro: string;
    flights: {
      label: string;
      intro: string;
      legs: { route: string; day: string; detail: string }[];
      airline: string;
      airlineLinkLabel: string;
      airlineUrl: string;
    };
    stayLabel: string;
    items: TravelItem[];
  };
  rsvp: {
    kicker: string;
    title: string;
    intro: string;
    fields: {
      name: string;
      email: string;
      attendingGhana: string;
      attendingSenegal: string;
      partySize: string;
      dietary: string;
      dietaryPlaceholder: string;
      message: string;
      messagePlaceholder: string;
    };
    submit: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    another: string;
    errorGeneric: string;
    errorEmail: string;
    errorName: string;
    errorAttend: string;
    errorRate: string;
    confirmationNote: string;
    // Shown when the visitor's location limits which celebration they can book.
    geoNoteGhana: string; // visitor is in Ghana
    geoNoteSenegal: string; // visitor is in Senegal
  };
  calendar: {
    prompt: string;
    google: string;
    apple: string;
    description: string;
    events: { ghana: string; senegal: string; dinner: string };
  };
  menu: {
    kicker: string;
    title: string;
    place: string;
    intro: string;
    photoAlt: string;
    address: string;
    startsLabel: string;
    startsTime: string;
    startsDate: string;
    startsNote: string;
    programme: {
      label: string;
      title: string;
      items: { time: string; title: string; detail: string }[];
    };
    tableKicker: string;
    tableTitle: string;
    tableBody: string;
    venueKicker: string;
    closingTitle: string;
    closingBody: string;
    /** The two plates guests chose from before the menu was standardised (admin history). */
    options: { id: MealId; title: string; desc: string }[];
  };
  prayers: {
    kicker: string;
    title: string;
    intro: string;
    placeholder: string;
    namePlaceholder: string;
    submit: string;
    submitting: string;
    empty: string;
    thanks: string;
    error: string;
    errorConfig: string;
    countLabel: string; // suffix after the number of blessings
    signed: string; // "— {name}" prefix word, kept generic
  };
  exclusive: {
    teaser: string;
    prompt: string;
    placeholder: string;
    unlock: string;
    unlocking: string;
    invalid: string;
    title: string;
    when: string;
    note: string;
    attend: string;
  };
  countdown: {
    kicker: string;
    title: string;
    to: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    passed: string;
  };
  footer: {
    closing: string;
  };
  music: {
    play: string;
    pause: string;
  };
  admin: {
    title: string;
    passwordLabel: string;
    login: string;
    wrongPassword: string;
    logout: string;
    total: string;
    ghana: string;
    senegal: string;
    exclusive: string;
    guests: string;
    exportCsv: string;
    noRsvps: string;
    prayersTitle: string;
    noPrayers: string;
    mealsTitle: string;
    noMeals: string;
    colMeal: string;
    colAllergies: string;
    exportMeals: string;
    colName: string;
    colEmail: string;
    colGhana: string;
    colSenegal: string;
    colExclusive: string;
    colParty: string;
    colDietary: string;
    colMessage: string;
    colDate: string;
    colActions: string;
    edit: string;
    delete: string;
    save: string;
    cancel: string;
    saving: string;
    confirmDelete: string;
    confirmDeletePrayer: string;
    remove: string;
    updateError: string;
    deleteError: string;
    yes: string;
    no: string;
  };
  share: {
    title: string;
    sub: string;
    name: string;
    namePlaceholder: string;
    continue: string;
    hello: string; // {name}
    add: string;
    left: string; // {n} {country}
    otherLeft: string; // {n} {country}
    doneGh: string;
    doneGhLocal: string; // Ghana-located visitors: no mention of Dakar
    doneSn: string;
    opensSenegal: string;
    retry: string;
    retrying: string;
    tapRetry: string;
    preparing: string;
    uploading: string;
    shared: string;
    refused: string;
    unreadable: string;
    captionPlaceholder: string;
    viewGallery: string;
    notConfigured: string;
    error: string;
  };
  camera: {
    starting: string;
    hint: string;
    left: string; // {n} {country}
    shutter: string;
    flip: string;
    flash: string;
    fromGallery: string;
    myPhotos: string;
    sending: string; // {n}
    open: string;
    backToCamera: string;
    nativeCapture: string;
    denied: string;
    deniedHelp: string;
    retry: string;
    nameWhy: string;
    start: string;
    shared: string;
  };
  photos: {
    kicker: string;
    title: string;
    intro: string;
    empty: string;
    by: string; // {name}
    all: string;
    accra: string;
    dakar: string;
    events: { civil: string; traditional: string; dakar: string; moments: string };
    allEvents: string;
    loadMore: string;
    download: string;
    close: string;
    prev: string;
    next: string;
    shareCta: string;
    seeAll: string;
    liveKicker: string;
    live: string;
    count: string; // {n}
    firstInvite: string;
  };
  country: { ghana: string; senegal: string };
  thanks: {
    eyebrow: string;
    title: string;
    sub: string;
    noteKicker: string;
    greeting: string;
    paragraphs: string[];
    closing: string;
    signature: string;
    albumKicker: string;
    albumTitle: string;
    albumIntro: string;
    credit: string; // {name}
    seeAll: string; // {n}
    chapters: Record<'signing' | 'traditional' | 'senegal' | 'us', { when: string; title: string; blurb: string }>;
    parts: Record<'quran' | 'religious' | 'dinner', { when: string; title: string }>;
    guestsKicker: string;
    guestsTitle: string;
    guestsIntro: string;
    blessingsKicker: string;
    blessingsTitle: string;
    blessingsIntro: string;
    back: string;
    more: string;
    guestAlbum: string;
  };
  ourWeek: { kicker: string; title: string; intro: string };
  adminPhotos: {
    link: string;
    title: string;
    back: string;
    total: string;
    hiddenCount: string;
    uploaders: string;
    topUploaders: string;
    perEvent: string;
    hide: string;
    unhide: string;
    hidden: string;
    downloadAll: string;
    part: string;
    noPhotos: string;
    loadMore: string;
    updateError: string;
    filterAll: string;
    filterHidden: string;
    delete: string;
    confirmDelete: string;
  };
}

// Map links to the confirmed venues.
const ACCRA_MAP =
  'https://maps.google.com/?q=19+Jacob+Avenue,+Nmai+Djorn,+Ashalley+Botwe,+Accra';
const DAKAR_MAP = 'https://maps.app.goo.gl/mpk1KSCMRXpwojZJ6';

const accraEn: WeekEvent = {
  id: 'ghana',
  act: 'Act I — Accra',
  flag: '🇬🇭',
  country: 'Ghana',
  city: 'Accra',
  date: 'Wednesday, 2 December — Accra, Ghana',
  isoDate: '2026-12-02T11:00:00+00:00',
  blurb: 'The celebration opens in Accra, the first act of our week.',
  venue: '19 Jacob Avenue, Nmai Djorn, Ashalley Botwe, Accra',
  time: 'From 11:00 am',
  dressCode: 'Emerald green, white or black — no strict dress code',
  mapUrl: ACCRA_MAP,
};

const senegalEn: WeekEvent = {
  id: 'senegal',
  act: 'Act II — Senegal',
  flag: '🇸🇳',
  country: 'Senegal',
  city: 'Dakar',
  date: 'Saturday, 5 December — Dakar, Senegal',
  isoDate: '2026-12-05T17:00:00+00:00',
  blurb: 'A few days later we gather again in Georges’s home to close the circle.',
  venue: '312 Comico, Ouakam, Dakar',
  time: 'From 5:00 pm',
  dressCode: 'Emerald green, white or black — no strict dress code',
  mapUrl: DAKAR_MAP,
};

const accraFr: WeekEvent = {
  ...accraEn,
  act: 'Acte I — Accra',
  date: 'Mercredi 2 décembre — Accra, Ghana',
  blurb: 'La célébration s’ouvre à Accra, le premier acte de notre semaine.',
  time: 'À partir de 11h00',
  dressCode: 'Vert émeraude, blanc ou noir — pas de tenue imposée',
};

const senegalFr: WeekEvent = {
  ...senegalEn,
  act: 'Acte II — Sénégal',
  date: 'Samedi 5 décembre — Dakar, Sénégal',
  blurb: 'Quelques jours plus tard, nous nous réunissons chez Georges pour boucler la boucle.',
  time: 'À partir de 17h00',
  dressCode: 'Vert émeraude, blanc ou noir — pas de tenue imposée',
};

export const dictionaries: Record<Language, Dictionary> = {
  en: {
    nav: {
      story: 'Our Story',
      week: 'The Week',
      gallery: 'Us',
      witnesses: 'Our Witnesses',
      prayers: 'Prayers',
      travel: 'Travel & Stay',
      rsvp: 'RSVP',
      photos: 'Your photos',
      note: 'Thank you',
      album: 'The album',
      langLabel: 'Language',
    },
    hero: {
      kicker: 'Two homelands, one union',
      tagline: 'We’re getting married, and we’d be honored to have you there.',
      dates: 'Accra — 2 December · Dakar — 5 December 2026',
      cta: 'RSVP',
      scroll: 'Scroll',
      and: '&',
      bride: 'Augusta',
      groom: 'Georges',
    },
    story: {
      kicker: 'Our Story',
      title: 'How it was sealed',
      movements: [
        {
          title: 'Where it began.',
          body: 'MEST, December 2022. We met at the Meltwater Entrepreneurial School of Technology, placed on the same team almost by chance. When the program ended, we went our separate ways — neither of us guessing the road would ever loop back.',
        },
        {
          title: 'The turn.',
          body: 'It did. When illness found Georges, Augusta was the one who reached out — not with the polite “feeling better?” everyone offers, but in her own quiet way, the kind that stays with a person. We graduated as friends. She kept her guard up — a tall man with a military past was, honestly, a *no*. But something steadier was already at work.',
        },
        {
          title: 'When it was sealed.',
          body: 'Georges stayed in Ghana, and the distance she feared became the distance we chose to cross. Somewhere in the crossing we found we were aligned in the things that hold — in faith, if not the same religion; in business; in ambition. What neither of us planned, God settled. And so, here we are.',
        },
      ],
    },
    week: {
      kicker: 'The Week',
      title: 'One week, two acts',
      intro:
        'Not two weddings — one celebration in two homelands, the same joyful week.',
      labels: {
        when: 'When',
        where: 'Where',
        dress: 'Dress code',
        map: 'Open map',
      },
      events: [accraEn, senegalEn],
    },
    gallery: {
      kicker: 'Moments',
      title: 'Us',
      intro: 'A few frames from our story — more to come after the celebrations.',
      empty:
        'Photos are on their way. Check back soon for pictures from our journey together.',
    },
    witnesses: {
      kicker: 'Our Witnesses',
      title: 'Those standing with us',
      intro: 'The people who’ve carried us here, and who’ll stand beside us — in each of our homelands.',
      cities: [
        {
          act: 'Act I — Accra',
          flag: '🇬🇭',
          groups: [
            {
              role: 'Standing with Georges',
              names: 'Brice Die Koue & Emily Fiagbedzi',
              note: 'Emily led our program at MEST — where our story began.',
            },
            {
              role: 'Standing with Augusta',
              names: 'Regina Shang & Linda Daniella Naa Akuye Addy',
            },
          ],
        },
        {
          act: 'Act II — Dakar',
          flag: '🇸🇳',
          groups: [
            {
              role: 'Standing with Georges',
              names: 'Brice Die Koue & Yela Ba',
              note: 'the brothers he chose, who’ve carried life alongside him longer than anyone.',
            },
            {
              role: 'Standing with Augusta',
              names: 'Ahmed Ekoume & Miranaya Wallace-Ollennu',
            },
          ],
        },
      ],
      godmother: {
        role: 'Godmother of the union',
        names: 'Elisabeth Sophie Dioh',
      },
    },
    travel: {
      kicker: 'Travel & Stay',
      title: 'Getting there & staying a while',
      intro:
        'Because you travel for both celebrations, here’s what you need to move between Accra and Dakar with ease.',
      flights: {
        label: 'The journey',
        intro:
          'We’ve booked our own flights — here they are, so you can be on board with us.',
        legs: [
          {
            route: 'Dakar → Accra',
            day: 'Friday, 27 November',
            detail:
              'Air Côte d’Ivoire, departing Blaise Diagne (DSS) 10:40, landing Kotoka (ACC) 16:35 — one stop, ahead of the first celebration on 2 December.',
          },
          {
            route: 'Accra → Dakar',
            day: 'Thursday, 3 December',
            detail:
              'Air Côte d’Ivoire, departing Kotoka (ACC) 10:45, landing Blaise Diagne (DSS) 17:35 — one stop, two days before we gather in Dakar.',
          },
        ],
        airline:
          'We’re flying Air Côte d’Ivoire — around XOF 599,400 (≈ $1,055) return at the promotional fare when we booked.',
        airlineLinkLabel: 'Book the same flights',
        airlineUrl: 'https://www.aircotedivoire.com',
      },
      stayLabel: 'Stay & essentials',
      items: [
        {
          title: 'Where to stay in Accra',
          body: 'Our hotel recommendations near the Accra venue are on their way — we’ll list a few options at different budgets.',
        },
        {
          title: 'Where to stay in Dakar',
          body: 'Recommendations near the Dakar venue in Ouakam are coming shortly, close to the celebration and the coast.',
        },
        {
          title: 'Visas & entry',
          body: 'Requirements differ for Ghana and Senegal and vary by nationality — please check yours early. Detailed guidance to follow.',
        },
      ],
    },
    rsvp: {
      kicker: 'Join us',
      title: 'Will you be with us?',
      intro:
        'A final response date will be confirmed here shortly. Let us know which celebration(s) you’ll join — you’re welcome at both.',
      fields: {
        name: 'Full name',
        email: 'Email',
        attendingGhana: 'Joining us in Accra (2 Dec)',
        attendingSenegal: 'Joining us in Senegal (5 Dec)',
        partySize: 'How many of you?',
        dietary: 'Dietary notes',
        dietaryPlaceholder: 'Allergies, preferences, anything we should know',
        message: 'A note for us (optional)',
        messagePlaceholder: 'Share your excitement, a blessing, a song request…',
      },
      submit: 'Send RSVP',
      submitting: 'Sending…',
      successTitle: 'Thank you — we can’t wait to celebrate with you.',
      successBody: 'Your RSVP has been received. A confirmation will follow by email.',
      another: 'Submit another response',
      errorGeneric: 'Something went wrong. Please try again in a moment.',
      errorEmail: 'Please enter a valid email address.',
      errorName: 'Please enter your name.',
      errorAttend: 'Please choose at least one celebration to attend.',
      errorRate: 'You’ve submitted a few times already. Please try again shortly.',
      confirmationNote: 'We’ll send a confirmation to this address.',
      geoNoteGhana:
        'As you’re joining us from Ghana, RSVPs here are open for the Accra celebration.',
      geoNoteSenegal:
        'As you’re joining us from Senegal, RSVPs here are open for the Dakar celebration.',
    },
    calendar: {
      prompt: 'Add it to your calendar',
      google: 'Google Calendar',
      apple: 'Apple / Outlook (.ics)',
      description: 'Two homelands, one union — details at faithsealedus.vercel.app',
      events: {
        ghana: 'Augusta & Georges — Accra celebration (2 Dec, 11:00 am)',
        senegal: 'Augusta & Georges — Dakar celebration (5 Dec, 5:00 pm)',
        dinner: 'Augusta & Georges — Dinner at Maison Madera (5 Dec, 8:00 pm)',
      },
    },
    menu: {
      kicker: 'The Dinner · You’re invited',
      title: 'Welcome to our table',
      place: 'Maison Madera · Dakar — Saturday, 5 December 2026',
      intro:
        'Thank you for being part of our story. On Saturday evening in Dakar we are gathering the people closest to our hearts around one table — and you are one of them.',
      photoAlt: 'Maison Madera at dusk — the venue for our dinner in Dakar',
      address: 'Maison Madera — Ouakam, Dakar',
      startsLabel: 'Dinner begins at',
      startsTime: '8:00 pm',
      startsDate: 'Saturday, 5 December 2026',
      startsNote:
        'Please be seated by 8:00 pm — the evening opens with our entrance, and we’d love to see every one of your faces when we walk in.',
      programme: {
        label: 'The evening',
        title: 'The programme of the evening',
        items: [
          {
            time: '8:00 pm',
            title: 'The newlyweds arrive',
            detail:
              'Augusta & Georges make their entrance — take your seats, keep a glass within reach.',
          },
          {
            time: '8:10 pm',
            title: 'A word of welcome',
            detail: 'Our master of ceremonies opens the evening.',
          },
          {
            time: '8:20 pm',
            title: 'The godmother speaks',
            detail:
              'Elisabeth Sophie Dioh, godmother of the union, offers her blessing.',
          },
          {
            time: '8:30 pm',
            title: 'The witnesses take the floor',
            detail:
              'Brice, Yela, Ahmed & Miranaya — the four standing beside us in Dakar.',
          },
          {
            time: '8:45 pm',
            title: 'Words from our families',
            detail: 'Two families, from two homelands, now one.',
          },
          {
            time: '9:00 pm',
            title: 'The vows & the toast',
            detail: 'We present our vows — then raise your glass with us.',
          },
          {
            time: '9:30 pm',
            title: 'Friends & colleagues',
            detail:
              'The floor is open to those who have walked this road with us.',
          },
        ],
      },
      tableKicker: 'At the table',
      tableTitle: 'Everything is taken care of',
      tableBody:
        'One menu, lovingly prepared by the chef for all of us. Nothing to choose, nothing to bring — just come, sit down and enjoy the evening with us.',
      venueKicker: 'The place',
      closingTitle: 'We can’t wait to welcome you',
      closingBody: 'See you on Saturday, 5 December at 8:00 pm, at Maison Madera.',
      options: [
        {
          id: 'volaille',
          title: 'Jambonnette de volaille à l’estragon',
          desc: 'Tender stuffed chicken in a tarragon sauce.',
        },
        {
          id: 'boeuf',
          title: 'Filet de bœuf au poivre',
          desc: 'Beef fillet in a classic pepper sauce.',
        },
      ],
    },
    prayers: {
      kicker: 'Blessings',
      title: 'A cloud of prayers',
      intro:
        'Leave us a prayer or a blessing — it joins the cloud above and travels with us into both ceremonies.',
      placeholder: 'Type your prayer or blessing…',
      namePlaceholder: 'Your name (optional)',
      submit: 'Add to the cloud',
      submitting: 'Adding…',
      empty: 'Be the first to leave a blessing.',
      thanks: 'Amen — thank you for your blessing.',
      error: 'Something went wrong. Please try again in a moment.',
      errorConfig: 'The prayer wall isn’t connected to its database yet — please try again shortly.',
      countLabel: 'blessings and counting',
      signed: '—',
    },
    exclusive: {
      teaser: 'Have a private invitation code?',
      prompt: 'Enter your code to unlock the private ceremony.',
      placeholder: 'Invitation code',
      unlock: 'Unlock',
      unlocking: 'Checking…',
      invalid: 'That code isn’t recognised. Please check and try again.',
      title: 'The private ceremony',
      when: 'Saturday, 5 December — evening',
      note: 'An intimate gathering, by invitation only. The address will be shared with your confirmation.',
      attend: 'Yes — I’ll join the private ceremony',
    },
    countdown: {
      kicker: 'The countdown',
      title: 'Until we say “I do”',
      to: 'Counting down to Accra · 2 December 2026',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
      passed: 'The celebration has begun.',
    },
    footer: {
      closing: 'With love, Augusta & Georges',
    },
    music: {
      play: 'Play music',
      pause: 'Pause music',
    },
    admin: {
      title: 'RSVP Dashboard',
      passwordLabel: 'Admin password',
      login: 'Enter',
      wrongPassword: 'Incorrect password. Please try again.',
      logout: 'Log out',
      total: 'Total responses',
      ghana: 'Attending Accra',
      senegal: 'Attending Senegal',
      exclusive: 'Private ceremony',
      guests: 'Total guests',
      exportCsv: 'Export CSV',
      noRsvps: 'No RSVPs yet.',
      prayersTitle: 'Prayer wall',
      noPrayers: 'No prayers yet.',
      mealsTitle: 'Dinner meal choices',
      noMeals: 'No meal choices yet.',
      colMeal: 'Meal',
      colAllergies: 'Allergies / notes',
      exportMeals: 'Export meals CSV',
      colName: 'Full name',
      colEmail: 'Email',
      colGhana: 'Accra',
      colSenegal: 'Senegal',
      colExclusive: 'Private',
      colParty: 'Party',
      colDietary: 'Dietary',
      colMessage: 'Message',
      colDate: 'Date',
      colActions: 'Actions',
      edit: 'Edit',
      delete: 'Cancel',
      save: 'Save',
      cancel: 'Discard',
      saving: 'Saving…',
      confirmDelete: 'Cancel this RSVP? This cannot be undone.',
      confirmDeletePrayer: 'Remove this prayer from the wall?',
      remove: 'Remove',
      updateError: 'Could not save the changes. Please try again.',
      deleteError: 'Could not delete. Please try again.',
      yes: 'Yes',
      no: 'No',
    },
    share: {
      title: 'Share your moments',
      sub: 'Your photos become our wedding album.',
      name: 'What’s your name?',
      namePlaceholder: 'Your name',
      continue: 'Continue',
      hello: 'Hello, {name}',
      add: 'Add photos',
      left: '{n} of 15 left for {country}',
      otherLeft: '{country}: {n} of 15 left',
      doneGh: 'You’ve shared your 15 photos for Ghana. Thank you! See you in Dakar.',
      doneGhLocal: 'You’ve shared your 15 photos. Thank you for being part of our story!',
      doneSn: 'You’ve shared your 15 photos for Senegal. Thank you for being part of our story.',
      opensSenegal: 'Senegal photos open on 4 December.',
      retry: 'Connection lost, retrying…',
      retrying: 'Retrying…',
      tapRetry: 'Tap to retry',
      preparing: 'Preparing…',
      uploading: 'Uploading',
      shared: 'Shared',
      refused: 'Over your 15 — not shared',
      unreadable: 'This photo couldn’t be read',
      captionPlaceholder: 'Add a caption (optional)',
      viewGallery: 'See the gallery',
      notConfigured: 'Photo sharing isn’t open yet — please check back soon.',
      error: 'Something went wrong. Please try again.',
    },
    camera: {
      starting: 'Opening the camera…',
      hint: 'Tap the button — every photo is shared instantly.',
      left: '{n} left · {country}',
      shutter: 'Take a photo',
      flip: 'Switch camera',
      flash: 'Flash',
      fromGallery: 'From your gallery',
      myPhotos: 'My photos',
      sending: '{n} sending',
      open: 'Open the camera',
      backToCamera: 'Back to the camera',
      nativeCapture: 'Take a photo',
      denied: 'We couldn’t open the camera here.',
      deniedHelp:
        'Allow camera access for this site, or open the page in Safari or Chrome. You can still take or choose a photo below.',
      retry: 'Try the camera again',
      nameWhy: 'So everyone knows who took each photo.',
      start: 'Start',
      shared: 'Added to the album',
    },
    photos: {
      kicker: 'The album',
      title: 'Our week, through your eyes',
      intro: 'Every photo here was taken by someone we love.',
      empty: 'The first photos will appear here soon.',
      by: 'Photo by {name}',
      all: 'All',
      accra: 'Accra',
      dakar: 'Dakar',
      events: {
        civil: 'Civil marriage',
        traditional: 'Traditional ceremony',
        dakar: 'Dakar',
        moments: 'Moments',
      },
      allEvents: 'Everything',
      loadMore: 'More photos',
      download: 'Download',
      close: 'Close',
      prev: 'Previous photo',
      next: 'Next photo',
      shareCta: 'Share your photos',
      seeAll: 'Open the full album',
      liveKicker: 'The live album',
      live: 'Live',
      count: '{n} photos shared',
      firstInvite: 'Share the very first moment of our week.',
    },
    thanks: {
      eyebrow: 'Accra · Dakar · December 2026',
      title: 'Thank you',
      sub: 'From the bottom of our hearts',
      noteKicker: 'A word from us',
      greeting: 'Dear family, dear friends,',
      paragraphs: [
        'Two homelands, one week, and more love than we knew how to hold. Thank you.',
        'Thank you for travelling, for crossing town, for staying up late with us. Thank you for the songs and the dancing, the gifts and the embraces. Thank you to everyone who stood beside us in Accra and in Dakar, and to all who prayed for us from far away. Each one of you made those days what they were.',
        'We have gathered everything here: our photographer’s pictures, the photos you shared and every blessing you left us, so that this week can stay with all of us. Take your time, find yourself in them, and keep the ones you love.',
      ],
      closing: 'With all our love and gratitude,',
      signature: 'Augusta & Georges',
      albumKicker: 'The album',
      albumTitle: 'Our week, in pictures',
      albumIntro: 'Tap any photo to see it large and save it to your phone.',
      credit: 'Photos by {name} and team',
      seeAll: 'See all {n} photos',
      chapters: {
        signing: {
          when: '1 December · Accra',
          title: 'The Signing',
          blurb: 'A quiet room, two pens and a promise made official, surrounded by the people who stood with us.',
        },
        traditional: {
          when: '2 December · Accra',
          title: 'The Traditional Wedding',
          blurb: 'Kente, green and gold, two families becoming one, and a day of songs, gifts and dancing we will never forget.',
        },
        senegal: {
          when: '5 December · Dakar',
          title: 'The day in Dakar',
          blurb: 'From the Quran recital in the morning to the religious wedding and the dinner at night: one long day of faith, family and joy.',
        },
        us: {
          when: 'Between the celebrations',
          title: 'Just us',
          blurb: 'A few quiet moments of our own, between one celebration and the next.',
        },
      },
      parts: {
        quran: { when: 'Morning', title: 'The Quran recital' },
        religious: { when: 'Afternoon', title: 'The religious wedding' },
        dinner: { when: 'Evening', title: 'The dinner' },
      },
      guestsKicker: 'Through your eyes',
      guestsTitle: 'Your photos',
      guestsIntro: 'Every moment you captured and shared, in Accra and in Dakar. You can still add yours.',
      blessingsKicker: 'Your blessings',
      blessingsTitle: 'Words we will keep',
      blessingsIntro: 'Every prayer and wish you left for us. We have read them all, and we will keep reading them.',
      back: 'Back to the thank-you page',
      more: 'More from our week',
      guestAlbum: 'Your photos',
    },
    country: { ghana: 'Ghana', senegal: 'Senegal' },
    ourWeek: {
      kicker: 'Our week',
      title: 'Two homelands, one union',
      intro: 'Thank you for celebrating with us.',
    },
    adminPhotos: {
      link: 'Guest photos',
      title: 'Guest photos',
      back: 'RSVPs',
      total: 'Photos',
      hiddenCount: 'Hidden',
      uploaders: 'Guests who shared',
      topUploaders: 'Top uploaders',
      perEvent: 'By event',
      hide: 'Hide',
      unhide: 'Unhide',
      hidden: 'Hidden',
      downloadAll: 'Download all',
      part: 'part',
      noPhotos: 'No photos yet.',
      loadMore: 'Load more',
      updateError: 'Couldn’t update this photo. Please try again.',
      filterAll: 'All',
      filterHidden: 'Hidden only',
      delete: 'Delete for good',
      confirmDelete: 'Delete this photo for good? Its files are erased and it can’t be restored.',
    },
  },
  fr: {
    nav: {
      story: 'Notre histoire',
      week: 'La semaine',
      gallery: 'Nous',
      witnesses: 'Nos témoins',
      prayers: 'Prières',
      travel: 'Voyage & hébergement',
      rsvp: 'Confirmer',
      photos: 'Vos photos',
      note: 'Merci',
      album: 'L’album',
      langLabel: 'Langue',
    },
    hero: {
      kicker: 'Deux terres, une seule union',
      tagline: 'Nous nous marions, et nous serions honorés de votre présence.',
      dates: 'Accra — le 2 décembre · Dakar — le 5 décembre 2026',
      cta: 'Confirmer',
      scroll: 'Défiler',
      and: '&',
      bride: 'Augusta',
      groom: 'Georges',
    },
    story: {
      kicker: 'Notre histoire',
      title: 'Comment tout s’est scellé',
      movements: [
        {
          title: 'Le commencement.',
          body: 'MEST, décembre 2022. Nous nous sommes rencontrés à la Meltwater Entrepreneurial School of Technology, réunis dans la même équipe presque par hasard. À la fin du programme, nos chemins se sont séparés — sans que ni l’un ni l’autre n’imagine qu’ils se croiseraient à nouveau.',
        },
        {
          title: 'Le tournant.',
          body: 'Et pourtant. Lorsque la maladie a frappé Georges, c’est Augusta qui a tendu la main — pas avec le « tu vas mieux ? » poli que tout le monde offre, mais à sa manière, discrète, celle qui marque. Diplômés, nous sommes restés amis. Elle gardait ses distances — un homme grand, au passé militaire, c’était franchement un *non*. Mais quelque chose de plus profond était déjà à l’œuvre.',
        },
        {
          title: 'Scellés.',
          body: 'Georges est resté au Ghana, et la distance qu’elle redoutait est devenue celle que nous avons choisi de franchir. En chemin, nous nous sommes découverts alignés sur l’essentiel — dans la foi, sinon la même religion ; dans les affaires ; dans l’ambition. Ce que nous n’avions pas prévu, Dieu l’a scellé. Et nous voici.',
        },
      ],
    },
    week: {
      kicker: 'La semaine',
      title: 'Une semaine, deux actes',
      intro:
        'Non pas deux mariages — une seule célébration en deux terres, la même semaine de joie.',
      labels: {
        when: 'Quand',
        where: 'Où',
        dress: 'Tenue',
        map: 'Ouvrir la carte',
      },
      events: [accraFr, senegalFr],
    },
    gallery: {
      kicker: 'Instants',
      title: 'Nous',
      intro:
        'Quelques images de notre histoire — et bien d’autres après les célébrations.',
      empty:
        'Les photos arrivent. Revenez bientôt pour découvrir notre parcours ensemble.',
    },
    witnesses: {
      kicker: 'Nos témoins',
      title: 'Celles et ceux à nos côtés',
      intro: 'Les personnes qui nous ont portés jusqu’ici, et qui se tiendront près de nous — dans chacune de nos deux terres.',
      cities: [
        {
          act: 'Acte I — Accra',
          flag: '🇬🇭',
          groups: [
            {
              role: 'Aux côtés de Georges',
              names: 'Brice Die Koue & Emily Fiagbedzi',
              note: 'Emily dirigeait notre programme au MEST — là où notre histoire a commencé.',
            },
            {
              role: 'Aux côtés d’Augusta',
              names: 'Regina Shang & Linda Daniella Naa Akuye Addy',
            },
          ],
        },
        {
          act: 'Acte II — Dakar',
          flag: '🇸🇳',
          groups: [
            {
              role: 'Aux côtés de Georges',
              names: 'Brice Die Koue & Yela Ba',
              note: 'les frères qu’il s’est choisis, présents à ses côtés depuis toujours.',
            },
            {
              role: 'Aux côtés d’Augusta',
              names: 'Ahmed Ekoume & Miranaya Wallace-Ollennu',
            },
          ],
        },
      ],
      godmother: {
        role: 'Marraine de l’union',
        names: 'Elisabeth Sophie Dioh',
      },
    },
    travel: {
      kicker: 'Voyage & hébergement',
      title: 'Venir et rester un moment',
      intro:
        'Puisque vous voyagez pour les deux célébrations, voici l’essentiel pour circuler sereinement entre Accra et Dakar.',
      flights: {
        label: 'Le voyage',
        intro:
          'Nous avons réservé nos propres vols — les voici, pour embarquer avec nous.',
        legs: [
          {
            route: 'Dakar → Accra',
            day: 'Vendredi 27 novembre',
            detail:
              'Air Côte d’Ivoire, départ de Blaise Diagne (DSS) à 10h40, arrivée à Kotoka (ACC) à 16h35 — une escale, avant la première célébration du 2 décembre.',
          },
          {
            route: 'Accra → Dakar',
            day: 'Jeudi 3 décembre',
            detail:
              'Air Côte d’Ivoire, départ de Kotoka (ACC) à 10h45, arrivée à Blaise Diagne (DSS) à 17h35 — une escale, deux jours avant nos retrouvailles à Dakar.',
          },
        ],
        airline:
          'Nous volons avec Air Côte d’Ivoire — environ 599 400 XOF (≈ 1 055 $) aller-retour au tarif promotionnel lors de notre réservation.',
        airlineLinkLabel: 'Réserver les mêmes vols',
        airlineUrl: 'https://www.aircotedivoire.com',
      },
      stayLabel: 'Hébergement & essentiels',
      items: [
        {
          title: 'Où loger à Accra',
          body: 'Nos suggestions d’hôtels près du lieu d’Accra arrivent bientôt — plusieurs options, à différents budgets.',
        },
        {
          title: 'Où loger à Dakar',
          body: 'Nos suggestions près du lieu à Ouakam arrivent sous peu, à deux pas de la célébration et de la côte.',
        },
        {
          title: 'Visas & entrée',
          body: 'Les conditions diffèrent pour le Ghana et le Sénégal et varient selon la nationalité — vérifiez les vôtres au plus tôt. Informations détaillées à venir.',
        },
      ],
    },
    rsvp: {
      kicker: 'Rejoignez-nous',
      title: 'Serez-vous des nôtres ?',
      intro:
        'Une date limite de réponse sera confirmée ici prochainement. Dites-nous à quelle(s) célébration(s) vous vous joindrez — vous êtes les bienvenus aux deux.',
      fields: {
        name: 'Nom complet',
        email: 'E-mail',
        attendingGhana: 'Présent(e) à Accra (2 déc.)',
        attendingSenegal: 'Présent(e) au Sénégal (5 déc.)',
        partySize: 'Combien serez-vous ?',
        dietary: 'Régime alimentaire',
        dietaryPlaceholder: 'Allergies, préférences, tout ce qu’il faut savoir',
        message: 'Un mot pour nous (facultatif)',
        messagePlaceholder: 'Partagez votre joie, une bénédiction, une chanson…',
      },
      submit: 'Envoyer',
      submitting: 'Envoi…',
      successTitle: 'Merci — nous avons hâte de célébrer avec vous.',
      successBody: 'Votre réponse a bien été reçue. Une confirmation suivra par e-mail.',
      another: 'Envoyer une autre réponse',
      errorGeneric: 'Une erreur est survenue. Merci de réessayer dans un instant.',
      errorEmail: 'Merci d’indiquer une adresse e-mail valide.',
      errorName: 'Merci d’indiquer votre nom.',
      errorAttend: 'Merci de choisir au moins une célébration.',
      errorRate: 'Vous avez déjà répondu plusieurs fois. Merci de réessayer plus tard.',
      confirmationNote: 'Nous enverrons une confirmation à cette adresse.',
      geoNoteGhana:
        'Comme vous nous rejoignez depuis le Ghana, les confirmations sont ouvertes ici pour la célébration d’Accra.',
      geoNoteSenegal:
        'Comme vous nous rejoignez depuis le Sénégal, les confirmations sont ouvertes ici pour la célébration de Dakar.',
    },
    calendar: {
      prompt: 'Ajoutez-le à votre calendrier',
      google: 'Google Agenda',
      apple: 'Apple / Outlook (.ics)',
      description: 'Deux terres, une seule union — détails sur faithsealedus.vercel.app',
      events: {
        ghana: 'Augusta & Georges — Célébration d’Accra (2 déc., 11h00)',
        senegal: 'Augusta & Georges — Célébration de Dakar (5 déc., 17h00)',
        dinner: 'Augusta & Georges — Dîner à la Maison Madera (5 déc., 20h00)',
      },
    },
    menu: {
      kicker: 'Le dîner · Vous êtes invités',
      title: 'Bienvenue à notre table',
      place: 'Maison Madera · Dakar — samedi 5 décembre 2026',
      intro:
        'Merci de faire partie de notre histoire. Samedi soir, à Dakar, nous réunissons autour d’une même table celles et ceux qui nous sont les plus chers — et vous en faites partie.',
      photoAlt: 'La Maison Madera à la tombée du soir — le lieu de notre dîner à Dakar',
      address: 'Maison Madera — Ouakam, Dakar',
      startsLabel: 'Le dîner commence à',
      startsTime: '20h00',
      startsDate: 'Samedi 5 décembre 2026',
      startsNote:
        'Merci d’être installés pour 20h00 — la soirée s’ouvre sur notre entrée, et nous aimerions voir chacun de vos visages en arrivant.',
      programme: {
        label: 'La soirée',
        title: 'Le programme de la soirée',
        items: [
          {
            time: '20h00',
            title: 'L’arrivée des mariés',
            detail:
              'Augusta & Georges font leur entrée — prenez place, gardez un verre à portée de main.',
          },
          {
            time: '20h10',
            title: 'Le mot de bienvenue',
            detail: 'Notre maître de cérémonie ouvre la soirée.',
          },
          {
            time: '20h20',
            title: 'La marraine prend la parole',
            detail:
              'Elisabeth Sophie Dioh, marraine de l’union, nous offre sa bénédiction.',
          },
          {
            time: '20h30',
            title: 'La parole aux témoins',
            detail:
              'Brice, Yela, Ahmed & Miranaya — les quatre qui se tiennent à nos côtés à Dakar.',
          },
          {
            time: '20h45',
            title: 'Les mots de nos familles',
            detail: 'Deux familles, de deux terres, désormais une seule.',
          },
          {
            time: '21h00',
            title: 'Les vœux & le toast',
            detail: 'Nous présentons nos vœux — puis levez votre verre avec nous.',
          },
          {
            time: '21h30',
            title: 'Amis & collègues',
            detail:
              'La parole est à celles et ceux qui ont fait la route avec nous.',
          },
        ],
      },
      tableKicker: 'À table',
      tableTitle: 'Tout est prévu',
      tableBody:
        'Un menu unique, préparé avec soin par le chef pour nous tous. Rien à choisir, rien à apporter — venez, installez-vous et profitez de la soirée avec nous.',
      venueKicker: 'Le lieu',
      closingTitle: 'Nous avons hâte de vous accueillir',
      closingBody: 'Rendez-vous le samedi 5 décembre à 20h00, à la Maison Madera.',
      options: [
        {
          id: 'volaille',
          title: 'Jambonnette de volaille à l’estragon',
          desc: 'Volaille fondante, sauce à l’estragon.',
        },
        {
          id: 'boeuf',
          title: 'Filet de bœuf au poivre',
          desc: 'Filet de bœuf, sauce au poivre classique.',
        },
      ],
    },
    prayers: {
      kicker: 'Bénédictions',
      title: 'Un nuage de prières',
      intro:
        'Laissez-nous une prière ou une bénédiction — elle rejoint le nuage ci-dessus et nous accompagnera dans les deux cérémonies.',
      placeholder: 'Écrivez votre prière ou bénédiction…',
      namePlaceholder: 'Votre nom (facultatif)',
      submit: 'Ajouter au nuage',
      submitting: 'Envoi…',
      empty: 'Soyez la première personne à laisser une bénédiction.',
      thanks: 'Amen — merci pour votre bénédiction.',
      error: 'Une erreur est survenue. Merci de réessayer dans un instant.',
      errorConfig: 'Le mur de prières n’est pas encore connecté à sa base de données — merci de réessayer bientôt.',
      countLabel: 'bénédictions, et ce n’est que le début',
      signed: '—',
    },
    exclusive: {
      teaser: 'Vous avez un code d’invitation privé ?',
      prompt: 'Saisissez votre code pour dévoiler la cérémonie privée.',
      placeholder: 'Code d’invitation',
      unlock: 'Déverrouiller',
      unlocking: 'Vérification…',
      invalid: 'Ce code n’est pas reconnu. Merci de vérifier et de réessayer.',
      title: 'La cérémonie privée',
      when: 'Samedi 5 décembre — en soirée',
      note: 'Un moment intime, sur invitation uniquement. L’adresse vous sera communiquée avec votre confirmation.',
      attend: 'Oui — je me joins à la cérémonie privée',
    },
    countdown: {
      kicker: 'Le compte à rebours',
      title: 'Avant le grand « oui »',
      to: 'Compte à rebours vers Accra · 2 décembre 2026',
      days: 'Jours',
      hours: 'Heures',
      minutes: 'Minutes',
      seconds: 'Secondes',
      passed: 'La célébration a commencé.',
    },
    footer: {
      closing: 'Avec amour, Augusta & Georges',
    },
    music: {
      play: 'Écouter la musique',
      pause: 'Couper la musique',
    },
    admin: {
      title: 'Tableau de bord RSVP',
      passwordLabel: 'Mot de passe admin',
      login: 'Entrer',
      wrongPassword: 'Mot de passe incorrect. Merci de réessayer.',
      logout: 'Se déconnecter',
      total: 'Réponses totales',
      ghana: 'Présents à Accra',
      senegal: 'Présents au Sénégal',
      exclusive: 'Cérémonie privée',
      guests: 'Invités au total',
      exportCsv: 'Exporter en CSV',
      noRsvps: 'Aucun RSVP pour le moment.',
      prayersTitle: 'Mur de prières',
      noPrayers: 'Aucune prière pour le moment.',
      mealsTitle: 'Choix des plats du dîner',
      noMeals: 'Aucun choix de plat pour le moment.',
      colMeal: 'Plat',
      colAllergies: 'Allergies / remarques',
      exportMeals: 'Exporter les plats en CSV',
      colName: 'Nom complet',
      colEmail: 'E-mail',
      colGhana: 'Accra',
      colSenegal: 'Sénégal',
      colExclusive: 'Privée',
      colParty: 'Groupe',
      colDietary: 'Régime',
      colMessage: 'Message',
      colDate: 'Date',
      colActions: 'Actions',
      edit: 'Modifier',
      delete: 'Annuler',
      save: 'Enregistrer',
      cancel: 'Abandonner',
      saving: 'Enregistrement…',
      confirmDelete: 'Annuler ce RSVP ? Action irréversible.',
      confirmDeletePrayer: 'Retirer cette prière du mur ?',
      remove: 'Retirer',
      updateError: 'Impossible d’enregistrer les modifications. Merci de réessayer.',
      deleteError: 'Suppression impossible. Merci de réessayer.',
      yes: 'Oui',
      no: 'Non',
    },
    share: {
      title: 'Partagez vos moments',
      sub: 'Vos photos deviennent notre album de mariage.',
      name: 'Quel est votre prénom ?',
      namePlaceholder: 'Votre prénom',
      continue: 'Continuer',
      hello: 'Bonjour, {name}',
      add: 'Ajouter des photos',
      left: 'Il vous reste {n} sur 15 pour le {country}',
      otherLeft: '{country} : {n} sur 15 restantes',
      doneGh: 'Vous avez partagé vos 15 photos du Ghana. Merci ! À bientôt à Dakar.',
      doneGhLocal: 'Vous avez partagé vos 15 photos. Merci de faire partie de notre histoire !',
      doneSn: 'Vous avez partagé vos 15 photos du Sénégal. Merci de faire partie de notre histoire.',
      opensSenegal: 'Les photos du Sénégal ouvrent le 4 décembre.',
      retry: 'Connexion perdue, nouvel essai…',
      retrying: 'Nouvel essai…',
      tapRetry: 'Touchez pour réessayer',
      preparing: 'Préparation…',
      uploading: 'Envoi',
      shared: 'Partagée',
      refused: 'Au-delà de vos 15 — non partagée',
      unreadable: 'Cette photo n’a pas pu être lue',
      captionPlaceholder: 'Ajouter une légende (facultatif)',
      viewGallery: 'Voir la galerie',
      notConfigured: 'Le partage de photos n’est pas encore ouvert — revenez bientôt.',
      error: 'Une erreur est survenue. Merci de réessayer.',
    },
    camera: {
      starting: 'Ouverture de l’appareil photo…',
      hint: 'Appuyez sur le bouton — chaque photo est partagée aussitôt.',
      left: '{n} restantes · {country}',
      shutter: 'Prendre une photo',
      flip: 'Changer de caméra',
      flash: 'Flash',
      fromGallery: 'Depuis votre galerie',
      myPhotos: 'Mes photos',
      sending: '{n} en cours d’envoi',
      open: 'Ouvrir l’appareil photo',
      backToCamera: 'Retour à l’appareil photo',
      nativeCapture: 'Prendre une photo',
      denied: 'Impossible d’ouvrir l’appareil photo ici.',
      deniedHelp:
        'Autorisez l’accès à la caméra pour ce site, ou ouvrez la page dans Safari ou Chrome. Vous pouvez quand même prendre ou choisir une photo ci-dessous.',
      retry: 'Réessayer l’appareil photo',
      nameWhy: 'Pour que chacun sache qui a pris chaque photo.',
      start: 'Commencer',
      shared: 'Ajoutée à l’album',
    },
    photos: {
      kicker: 'L’album',
      title: 'Notre semaine, à travers vos yeux',
      intro: 'Chaque photo ici a été prise par quelqu’un que nous aimons.',
      empty: 'Les premières photos apparaîtront ici bientôt.',
      by: 'Photo de {name}',
      all: 'Tout',
      accra: 'Accra',
      dakar: 'Dakar',
      events: {
        civil: 'Mariage civil',
        traditional: 'Cérémonie traditionnelle',
        dakar: 'Dakar',
        moments: 'Moments',
      },
      allEvents: 'Tout voir',
      loadMore: 'Plus de photos',
      download: 'Télécharger',
      close: 'Fermer',
      prev: 'Photo précédente',
      next: 'Photo suivante',
      shareCta: 'Partagez vos photos',
      seeAll: 'Ouvrir l’album complet',
      liveKicker: 'L’album en direct',
      live: 'En direct',
      count: '{n} photos partagées',
      firstInvite: 'Partagez le tout premier moment de notre semaine.',
    },
    thanks: {
      eyebrow: 'Accra · Dakar · décembre 2026',
      title: 'Merci',
      sub: 'Du fond du cœur',
      noteKicker: 'Un mot de nous',
      greeting: 'Chère famille, chers amis,',
      paragraphs: [
        'Deux terres, une semaine, et plus d’amour que nous ne savions en contenir. Merci.',
        'Merci d’avoir voyagé, traversé la ville, veillé tard avec nous. Merci pour les chants et les danses, les cadeaux et les embrassades. Merci à celles et ceux qui se sont tenus à nos côtés à Accra et à Dakar, et à tous ceux qui ont prié pour nous de loin. Chacun de vous a fait de ces jours ce qu’ils ont été.',
        'Nous avons tout réuni ici : les images de notre photographe, les photos que vous avez partagées et chacune des bénédictions que vous nous avez laissées, pour que cette semaine reste avec nous tous. Prenez votre temps, retrouvez-vous dans ces images et gardez celles que vous aimez.',
      ],
      closing: 'Avec tout notre amour et notre gratitude,',
      signature: 'Augusta & Georges',
      albumKicker: 'L’album',
      albumTitle: 'Notre semaine en images',
      albumIntro: 'Touchez une photo pour l’agrandir et l’enregistrer sur votre téléphone.',
      credit: 'Photos : {name} et son équipe',
      seeAll: 'Voir les {n} photos',
      chapters: {
        signing: {
          when: '1er décembre · Accra',
          title: 'La signature',
          blurb: 'Une pièce calme, deux stylos et une promesse rendue officielle, entourés de celles et ceux qui se tenaient à nos côtés.',
        },
        traditional: {
          when: '2 décembre · Accra',
          title: 'Le mariage traditionnel',
          blurb: 'Le kente, le vert et l’or, deux familles qui deviennent une, et une journée de chants, de cadeaux et de danses que nous n’oublierons jamais.',
        },
        senegal: {
          when: '5 décembre · Dakar',
          title: 'La journée à Dakar',
          blurb: 'De la lecture du Coran au matin au mariage religieux, jusqu’au dîner le soir : une longue journée de foi, de famille et de joie.',
        },
        us: {
          when: 'Entre deux célébrations',
          title: 'Rien que nous',
          blurb: 'Quelques moments rien qu’à nous, entre une célébration et la suivante.',
        },
      },
      parts: {
        quran: { when: 'Le matin', title: 'La lecture du Coran' },
        religious: { when: 'L’après-midi', title: 'Le mariage religieux' },
        dinner: { when: 'Le soir', title: 'Le dîner' },
      },
      guestsKicker: 'À travers vos yeux',
      guestsTitle: 'Vos photos',
      guestsIntro: 'Chaque moment que vous avez saisi et partagé, à Accra comme à Dakar. Vous pouvez encore ajouter les vôtres.',
      blessingsKicker: 'Vos bénédictions',
      blessingsTitle: 'Des mots que nous garderons',
      blessingsIntro: 'Chaque prière et chaque vœu que vous nous avez laissés. Nous les avons tous lus, et nous les relirons encore.',
      back: 'Retour à la page de remerciements',
      more: 'Encore de notre semaine',
      guestAlbum: 'Vos photos',
    },
    country: { ghana: 'Ghana', senegal: 'Sénégal' },
    ourWeek: {
      kicker: 'Notre semaine',
      title: 'Deux terres, une seule union',
      intro: 'Merci d’avoir célébré avec nous.',
    },
    adminPhotos: {
      link: 'Photos des invités',
      title: 'Photos des invités',
      back: 'RSVP',
      total: 'Photos',
      hiddenCount: 'Masquées',
      uploaders: 'Invités ayant partagé',
      topUploaders: 'Plus actifs',
      perEvent: 'Par événement',
      hide: 'Masquer',
      unhide: 'Afficher',
      hidden: 'Masquée',
      downloadAll: 'Tout télécharger',
      part: 'partie',
      noPhotos: 'Aucune photo pour le moment.',
      loadMore: 'Voir plus',
      updateError: 'Impossible de modifier cette photo. Merci de réessayer.',
      filterAll: 'Toutes',
      filterHidden: 'Masquées seulement',
      delete: 'Supprimer définitivement',
      confirmDelete: 'Supprimer définitivement cette photo ? Ses fichiers sont effacés, sans retour possible.',
    },
  },
};
