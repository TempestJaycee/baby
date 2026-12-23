/**
 * ============================================================================
 * PERSONALIZATION CONFIG — EDIT ONLY THIS FILE TO CUSTOMIZE THE ENTIRE GIFT
 * ============================================================================
 *
 * Every name, date, story, photo path, map pin, reason, love letter, coupon,
 * cake message, final note, and music file lives right here.
 *
 * PHOTOS:
 *   Put your real photos in `public/photos/` (e.g. `public/photos/first-date.jpg`)
 *   and set the path below to `"/photos/first-date.jpg"`.
 *   If any photo is missing or fails to load, the site shows a pretty floral
 *   placeholder card automatically instead of a broken image!
 *
 * MUSIC:
 *   Put an MP3/M4A/OGG song in `public/music/` (e.g. `public/music/our-song.mp3`)
 *   and set `music.src` to `"/music/our-song.mp3"`.
 *   If no audio file is present yet, the site gently plays a soft built-in
 *   music-box chime melody so the audio button always works cleanly.
 *
 * GOOGLE MAPS COORDINATES:
 *   1. Open https://maps.google.com and find your special place.
 *   2. Right-click (or long-press on mobile) the exact spot on the map.
 *   3. Click the numbers at the top of the menu (e.g. `48.8584, 2.2945`) to copy them.
 *   4. The FIRST number is `lat` (latitude), and the SECOND number is `lng` (longitude).
 */

export const siteConfig = {
  // --------------------------------------------------------------------------
  // 1. BASIC DETAILS
  // --------------------------------------------------------------------------
  // Her name or sweet nickname (appears in browser title, Hero, Letter, etc.)
  herName: "Jechelle",

  // Your name or nickname (appears on signatures, letter, final surprise)
  yourName: "Jaycee",

  // Her birthday displayed on the Hero badge (e.g., "May 14, 2001")
  herBirthday: "December 24, 2005",

  // Display label for your anniversary (shown gently under the live counter)
  anniversaryLabel: "October 13",

  // Exact anniversary date & time used by the live "time together" counter.
  // Format: "YYYY-MM-DDTHH:mm:ss" (24-hour clock).
  // Replace this sample date with your real [DATE]!
  anniversaryDate: "2026-10-13T19:45:00",

  // --------------------------------------------------------------------------
  // 2. BACKGROUND MUSIC
  // --------------------------------------------------------------------------
  music: {
    // Path inside `public/` — put your file at `public/music/our-song.mp3`
    src: "/music/our-song.mp3",
    // Song title & artist shown on the floating music pill
    title: "Our Song [PLACEHOLDER]",
    artist: "[ARTIST NAME]",
    // Volume between 0.0 and 1.0
    volume: 0.45,
  },

  // --------------------------------------------------------------------------
  // 3. INTRO ENVELOPE / GIFT COVER
  // --------------------------------------------------------------------------
  intro: {
    // Small top label above the envelope
    eyebrow: "A little birthday surprise",
    // Title on the closed gift envelope
    heading: "For Jechelle",
    // Subtext inside the card front
    subtext: "Made with all my heart by your baby, jaycee",
    // Call-to-action button label
    buttonLabel: "Tap to open",
  },

  // --------------------------------------------------------------------------
  // 4. HERO SECTION
  // --------------------------------------------------------------------------
  hero: {
    // Small pill badge above the big headline
    badge: "Happy Birthday • December 24, 2005",
    // Main script headline (herName is inserted automatically if you keep {name})
    title: "Happy Birthday, Jechelle",
    // Romantic subtitle below the headline
    subtitle:
      "Every single second with you feels like my favorite page in a story I never want to end. Here is a little corner of the internet made just for you.",
    // Heading above the live days/hours/minutes/seconds counter
    counterHeading: "Loving every moment together since October 13, 2026",
  },

  // --------------------------------------------------------------------------
  // 5. OUR STORY TIMELINE
  // --------------------------------------------------------------------------
  // Add, remove, or reorder entries freely. Photos live in `public/photos/`.
  storySection: {
    heading: "Our Story",
    subtitle: "Little milestones that turned ordinary days into my favorite memories.",
    entries: [
      {
        id: "story-1",
        date: "September 23, 2026 • Chapter 01",
        title: "The Day of our first encounter",
        story:
          "Replace this with the story of how you met — what she was wearing, the funny thing that happened, or the moment you realized you couldn't stop smiling around her.",
        location: "KDM Dasma Branch",
        photo: "/photos/first.png",
      },
      {
        id: "story-2",
        date: "October 4, 2026 • Chapter 02",
        title: "Our First Date",
        story:
          "Write about your first real date together! Where did you go, what did you eat, and why did the hours fly by in five minutes?",
        location: "SM Dasmariñas",
        photo: "/photos/secondd.png",
      },
      {
        id: "story-3",
        date: "November 15, 2026 • Chapter 03",
        title: "Our First Little Adventure",
        story:
          "Maybe a road trip, getting caught in the rain, a concert, or staying up way too late talking about everything and nothing.",
        location: "Tagaytay City",
        photo: "/photos/third.png",
      },
      {
        id: "story-4",
        date: "Today • Happy Birthday!",
        title: "Celebrating You, Always",
        story:
          "And now here we are celebrating another year of your laugh, your kindness, and the warmth you bring into my life every single day.",
        location: "Right here with you",
        photo: "/photos/story-4.svg",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 6. POLAROID MEMORY GALLERY
  // --------------------------------------------------------------------------
  // Tapping any polaroid opens it large with swipe support on phones.
  // `tilt` controls the subtle polaroid angle in degrees (e.g. -3, 2.5).
  gallerySection: {
    heading: "Polaroid Memories",
    subtitle: "Tap any snapshot to zoom in and swipe through our favorite frames.",
    photos: [
      {
        id: "gal-1",
        photo: "/photos/pol1.png",
        caption: "The most memorable first date with the one i started to love with.",
        date: "October 4, 2026",
        tilt: -3,
      },
      {
        id: "gal-2",
        photo: "/photos/pol2.png",
        caption: "Study time with the smartest person i know.",
        date: "October 5, 2026",
        tilt: 2.5,
      },
      {
        id: "gal-3",
        photo: "/photos/pol3.png",
        caption: "Our first Official Date, one of the most unforgettable moments of my life.",
        date: "October 7, 2026",
        tilt: -2,
      },
      {
        id: "gal-4",
        photo: "/photos/pol4.png",
        caption: "First day as my girlfriend, and hopefully forever to go.",
        date: "October 13, 2026",
        tilt: 3,
      },
      {
        id: "gal-5",
        photo: "/photos/pol6.png",
        caption: "Here is to a hundred more frames like this.",
        date: "October 28, 2026",
        tilt: -2.5,
      },
      {
        id: "gal-6",
        photo: "/photos/pol5.png",
        caption: "Our First Adventure together, it was one of the most memorable moments of my life.",
        date: "November 15, 2026",
        tilt: 2,
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 7. OUR MAP (React Leaflet + OpenStreetMap — no API key needed)
  // --------------------------------------------------------------------------
  // How to get coordinates from Google Maps:
  //   1. Open Google Maps and right-click your exact spot.
  //   2. Click the "lat, lng" numbers at the top of the menu to copy them.
  //   3. Paste the first number into `lat` and the second into `lng`.
  mapSection: {
    heading: "Places Written in Our Story",
    subtitle:
      "Tap any pink heart pin to revisit a memory, follow our dotted trail, and peek at our next stop.",
    // Initial map center [lat, lng] & zoom (auto-fits your pins on load too!)
    defaultCenter: [35.6762, 139.6503],
    defaultZoom: 12,
    // Visited places connected by a dotted line in the order listed below:
    places: [
      {
        id: "place-1",
        name: "[Place #1 — Where We Met]",
        lat: 14.301944516341287,
        lng: 120.95666502210804,
        date: "October 4, 2026",
        message:
          "Placeholder note: The exact spot where everything started and my heart forgot how to act normal.",
        photo: "/photos/secondd.png",
      },
      {
        id: "place-2",
        name: "[Place #2 — First Official Date]",
        lat: 14.382784106346781,
        lng: 120.95908947683476,
        date: "October 7, 2026",
        message:
          "Placeholder note: Still remember laughing over dessert and pretending we weren't nervous.",
        photo: "/photos/map2.png",
      },
      {
        id: "place-3",
        name: "[Place #3 — Another Date with the one i trully love.]",
        lat: 14.384141880283414,
        lng: 120.96110681710654,
        date: "October 28, 2026",
        message:
          "Placeholder note: Holding hands under the trees while the sun went down.",
        photo: "/photos/map4.png",
      },
      {
        id: "place-4",
        name: "[Place #4 — First Ride Ever]",
        lat: 14.141874760089776,
        lng: 121.02197658162531,
        date: "November 15, 2026",
        message:
          "Placeholder note: Our little comfort corner whenever we need a breather from the world.",
        photo: "/photos/map6.png",
      },
    ],
    // Special "Next Stop" dream destination pin!
    nextStop: {
      id: "next-stop",
      name: "[Next Stop — Big Date Ever]",
      lat: 14.59208352410568,
      lng: 120.97453291046847,
      date: "Coming Soon ♡",
      message:
        "Somewhere we haven't been yet — pack your bags because our next adventure is waiting for us.",
      photo: "/photos/intra.png",
    },
  },

  // --------------------------------------------------------------------------
  // 8. REASONS I LOVE YOU (Flip Cards)
  // --------------------------------------------------------------------------
  reasonsSection: {
    heading: "Reasons I Love You",
    subtitle: "Tap each card to flip it over and read a little truth from me.",
    cards: [
      {
        id: "reason-1",
        title: "Your Laugh",
        reason:
          "The way your eyes crinkle and the whole room immediately feels lighter whenever you laugh.",
        tag: "Reason 01",
      },
      {
        id: "reason-2",
        title: "Your Kind Heart",
        reason:
          "How gently you care for the people around you, even on days when you are tired yourself.",
        tag: "Reason 02",
      },
      {
        id: "reason-3",
        title: "Your Little Quirks",
        reason:
          "I really love whenever i gave you food, your reaction is priceless",
        tag: "Reason 03",
      },
      {
        id: "reason-4",
        title: "Feeling at Home",
        reason:
          "No matter how messy a day gets, talking to you for five minutes makes everything feel okay again.",
        tag: "Reason 04",
      },
      {
        id: "reason-5",
        title: "Our Inside Jokes",
        reason:
          "One quick glance across a crowded room and we already know what the other person is thinking.",
        tag: "Reason 05",
      },
      {
        id: "reason-6",
        title: "Just Being You",
        reason:
          "You never have to try to be anyone else. Who you already are is my favorite person on earth.",
        tag: "Reason 06",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 9. LOVE LETTER (Interactive Envelope + Typewriter)
  // --------------------------------------------------------------------------
  loveLetter: {
    heading: "A Letter For You",
    subtitle: "Tap the wax seal to open the envelope.",
    buttonLabel: "Open Love Letter",
    greeting: "Dearest [NAME],",
    paragraphs: [
      "Happy birthday to the girl who makes every ordinary day feel like something worth celebrating.",
      "I'm really proud of your achievements, malaki man yan or maliit, it worth celebrating and im really amazed how you can actually pull somethng off lalo na sa mga ginagawa mo like crafting and all, im so so so proud of you baby and i will always be. I hope you never forget how capable, talented, and wonderful you are. I hope you continue to see in yourself the same things that I see in you, even on days when you doubt yourself.",
      "Thank you for your patience, your warmth, your silliness, and every single moment you've shared with me since the day i meet you and we become one and i promise you baby, kapag nanalo ako sa buhay, pangako kamay mo parin ang hahawakan ko.",
      "I want to be there for every version of you, through your happiest days and even the days when things don't go as planned. I want to witness your growth, celebrate your victories, comfort you through your struggles, and remind you that you never have to figure everything out alone. I'll always be one of the people cheering for you, even for the smallest things that make you happy.",
      "And if there's one thing I hope you carry with you every day, it's the reminder that you are loved, appreciated, and cherished more than words could ever explain. I'm so lucky to have you, baby, and I hope I get to celebrate many more birthdays with you.",
    ],
    signOff: "Forever yours,",
    signature: "Jaycee",
    postscript: "P.S. Don't forget to check the coupons right below ♡",
  },

  // --------------------------------------------------------------------------
  // 10. LOVE COUPONS (Tap to claim!)
  // --------------------------------------------------------------------------
  couponsSection: {
    heading: "Birthday Love Coupons",
    subtitle: "Tap any ticket to tear & claim it. Redeemable whenever your heart desires!",
    coupons: [
      {
        id: "coupon-movie",
        title: "Cozy Movie Night",
        description:
          "You pick the film, I bring all your favorite snacks, blankets, and zero complaints.",
        validUntil: "No expiration date",
        code: "TICKET-01",
        badge: "Snacks Included",
      },
      {
        id: "coupon-massage",
        title: "Free 30-Min Massage",
        description:
          "Full shoulder, back, or foot massage — redeemable right after a long day.",
        validUntil: "Anytime you say so",
        code: "TICKET-02",
        badge: "VIP Relax",
      },
      {
        id: "coupon-dinner",
        title: "Dream Dinner Date",
        description:
          "Dress up (or stay cozy!) for your favorite restaurant or a home-cooked candlelit dinner.",
        validUntil: "Good all year",
        code: "TICKET-03",
        badge: "My Treat",
      },
      {
        id: "coupon-coffee",
        title: "Breakfast & Coffee in Bed",
        description:
          "Wake up slow while I handle breakfast, your favorite drink, and morning cuddles.",
        validUntil: "Weekend special",
        code: "TICKET-04",
        badge: "Sweet Morning",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 11. INTERACTIVE BIRTHDAY CAKE
  // --------------------------------------------------------------------------
  cakeSection: {
    heading: "Make a Birthday Wish",
    subtitle: "Tap every flickering candle flame to blow them out!",
    candleCount: 5,
    wishMessage: "Make a wish, [NAME]! ✨",
    wishSubtext:
      "May every single wish you made today find its way right into your hands.",
  },

  // --------------------------------------------------------------------------
  // 12. FINAL SURPRISE
  // --------------------------------------------------------------------------
  finalSurprise: {
    heading: "One Last Thing...",
    buttonLabel: "Tap for Your Final Surprise",
    title: "I Love You More Than Words, [NAME]",
    message:
      "Thank you for being my favorite person, my best friend, and my happiest chapter. Happy Birthday — today and every day, I'm cheering for you and holding your hand.",
    signature: "With all my love, [YOUR NAME] ♡",
  },

  // --------------------------------------------------------------------------
  // 13. CUTE INTERACTIONS (Teddy Bear & Secret 5-Tap Heart Easter Egg)
  // --------------------------------------------------------------------------
  teddyMessages: [
    "Happy Birthday, [NAME]! Sending you the biggest bear hug! 🧸",
    "Psst... [YOUR NAME] couldn't stop smiling while making this for you!",
    "Have you tried tapping the glowing heart 5 times in the header? 👀💗",
    "Reminder: you are deeply, endlessly loved today and always.",
    "Don't forget to blow out all the birthday candles below! 🎂",
  ],

  easterEgg: {
    // Number of taps on the special heart to unlock the secret note
    triggerTaps: 5,
    title: "You Found the Secret Heart Note! 💌",
    message:
      "[Placeholder Secret Message] You actually noticed the little glowing heart! Here's a secret promise: I have one extra real-life birthday surprise waiting for you — ask [YOUR NAME] for your secret hug & gift right now!",
  },
};
