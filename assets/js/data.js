/* Site content. To reuse this theme for another Play Console account,
   edit SITE and APPS here and the color tokens at the top of assets/css/style.css. */
window.SITE = {
  name: "OBanaf Apps Studio",
  short: "OBanaf",
  email: "info@pandezlabsltd.site",
  playDevUrl: "https://play.google.com/store/apps/dev?id=5410437552612865577",
  stats: [
    { value: 14, suffix: "", label: "Apps published", note: "Live on Google Play across eight categories." },
    { value: 150, suffix: "K+", label: "Downloads", note: "People installing our apps every single day." },
    { value: 4.7, suffix: "★", decimals: 1, label: "Average rating", note: "Weighted across 1,600+ public reviews." },
    { value: 5, suffix: "+", label: "Languages & scripts", note: "Amharic, Nepali, Farsi, Dari and English." }
  ]
};

/* The app shown in the hero and the Spotlight section. It must also be in APPS. */
window.SPOTLIGHT = {
  id: "com.mycloudstorage.databackup.photo.video",
  eyebrow: "Featured app",
  headline: "Your files, safe in the cloud.",
  pitch: "Back up photos, videos, documents and contacts, free up space on your phone, and get to your files whenever you need them.",
  offer: "Up to 1000 GB free",
  offerNote: "Subject to the storage offer available in the app.",
  features: [
    { icon: "upload", title: "Secure Backup", text: "Back up photos, videos, contacts and documents in a few taps." },
    { icon: "sync", title: "Easy Sync", text: "Restore your files and keep them organised in one cloud drive." },
    { icon: "share", title: "Quick Sharing", text: "Share documents, photos and videos straight from your drive." },
    { icon: "lock", title: "Private Vault", text: "Keep private files behind a PIN-protected vault." }
  ]
};

/* shotW = screenshot width in px at 900px height, so images keep their true shape.
   banner: true means the app folder also has a wide banner.webp. */
window.APPS = [
  {
    id: "com.mycloudstorage.databackup.photo.video", shotW: 422, banner: true,
    title: "Cloud Storage", native: "Cloud Backup",
    category: "Productivity",
    tagline: "Back up photos, videos and files with secure cloud storage — up to 1000 GB free.",
    features: ["Photo, video & document backup", "Restore files to any phone", "Secure sharing & file transfer", "Private PIN-protected vault"],
    rating: 5.0, reviews: 127, downloads: "10K+", shots: 5, featured: true, hue: "#2f6bff"
  },
  {
    id: "com.ethiopian.calender.converter", shotW: 422,
    title: "Ethiopian Calendar", native: "ቀን መቁጠሪያ",
    category: "Productivity",
    tagline: "Ethiopian ↔ Gregorian date converter with holidays, reminders and Ge’ez numbers.",
    features: ["Meskerem to Pagume month views", "Two-way date converter", "Orthodox holidays & fasting days", "Reminders and Ge’ez numerals"],
    rating: 5.0, reviews: 843, downloads: "100K+", shots: 8, featured: true, hue: "#2bb673"
  },
  {
    id: "com.image.playground.ai.video.generator", shotW: 422,
    title: "Playground AI", native: "Video Generator",
    category: "Art & Design",
    tagline: "Create AI videos, images and effects from text or a photo.",
    features: ["Text to video", "Photo to video", "AI image generator", "Effects & reel maker"],
    rating: 4.8, reviews: 146, downloads: "10K+", shots: 7, featured: true, hue: "#ff5c8a"
  },
  {
    id: "com.ob.aimathsolver.scan.solve", shotW: 422,
    title: "AI Math Solver", native: "With Solution",
    category: "Education",
    tagline: "Scan any printed or handwritten problem and get step-by-step solutions from an AI tutor.",
    features: ["Camera scan & solve", "Step-by-step explanations", "Algebra to calculus", "Type or snap word problems"],
    rating: 3.6, reviews: 373, downloads: "10K+", shots: 8, hue: "#7c5cff"
  },
  {
    id: "com.hd.camera.photo.android", shotW: 506,
    title: "HD Camera Beauty", native: "& Filter",
    category: "Photography",
    tagline: "A 4K beauty camera with AI filters, one-tap retouching and a full photo editor.",
    features: ["HD photo & video capture", "AI beauty & skin smoothing", "Filters, stickers and frames", "Collage maker"],
    rating: 5.0, reviews: 107, downloads: "10K+", shots: 6, hue: "#ec4899"
  },
  {
    id: "com.nepalipatro.nepalicalendar", shotW: 422,
    title: "Nepali Patro", native: "नेपाली पात्रो",
    category: "Productivity",
    tagline: "Bikram Sambat calendar 2083 with festivals, holidays, Rashifal, Panchang and widgets.",
    features: ["BS ↔ AD calendar views", "Daily Rashifal & Panchang", "Festivals and public holidays", "Home screen widgets"],
    rating: 4.8, reviews: 44, downloads: "10K+", shots: 6, hue: "#e5484d"
  },
  {
    id: "com.persian.calendar", shotW: 422,
    title: "Persian Calendar", native: "تقویم فارسی",
    category: "Productivity",
    tagline: "Solar Hijri calendar with date converter, currency and gold rates — in Farsi & Dari.",
    features: ["All 12 Shamsi months", "Nowruz, Yalda & Afghan holidays", "Shamsi ↔ Gregorian ↔ Hijri", "Currency & gold rate converter"],
    rating: 5.0, reviews: 48, downloads: "5K+", shots: 5, hue: "#f5a524"
  },
  {
    id: "com.ob.pose.camera.photo.guide", shotW: 416,
    title: "Pose Camera", native: "Photo Pose Ideas",
    category: "Photography",
    tagline: "Pose ideas and a live pose guide on your camera to capture the perfect shot.",
    features: ["Live pose overlays", "Solo, couple & group ideas", "Travel, party & fashion poses", "Simple for beginners"],
    downloads: "1K+", shots: 5, hue: "#f97316"
  },
  {
    id: "com.ob.dress.ai.tryon.fashion", shotW: 416,
    title: "Dress AI", native: "Clothes Changer",
    category: "Lifestyle",
    tagline: "Try outfits with AI, swap dresses and virtually try on clothes from one photo.",
    features: ["Realistic virtual try-on", "AI outfit generator", "Try colors & styles before you buy", "Works from a single photo"],
    downloads: "500+", shots: 5, hue: "#a855f7"
  },
  {
    id: "com.ts.smart.printer.scanner.mobile.printshare", shotW: 506,
    title: "Smart Printer App", native: "Mobile Print",
    category: "Tools",
    tagline: "Print and scan from your phone — documents, PDFs and photos, over Wi-Fi or Bluetooth.",
    features: ["Wireless printing, no drivers", "Document scanner to PDF", "Photos, emails & web pages", "Works with most printers"],
    downloads: "500+", shots: 6, hue: "#0ea5e9"
  },
  {
    id: "com.ethiopian.pregnancy.calendar", shotW: 506,
    title: "Ethiopian Pregnancy", native: "Calendar",
    category: "Health & Fitness",
    tagline: "Obstetric calculator with due date (EDD), ultrasound and clinical tools.",
    features: ["Due date (EDD) calculator", "Ultrasound measurements", "Fetal growth checks", "Clinical tools for midwives"],
    downloads: "50+", shots: 5, hue: "#22c55e"
  },
  {
    id: "com.ob.aigiftfinder.wishlist", shotW: 416,
    title: "AI Gift Finder", native: "Wishlist",
    category: "Shopping",
    tagline: "Answer a few questions and get personalised gift ideas for any person, budget and occasion.",
    features: ["Personalised AI suggestions", "Birthdays, holidays & anniversaries", "Budget-aware picks", "Save ideas to a wishlist"],
    downloads: "50+", shots: 5, hue: "#14b8a6"
  },
  {
    id: "com.periodtracker.periodcalendar.ovulationcalendar", shotW: 422,
    title: "Period Tracker", native: "Period Calendar",
    category: "Health & Fitness",
    tagline: "Period, ovulation and pregnancy tracker with fertile days and cycle alerts.",
    features: ["Period calendar & predictions", "Ovulation & fertile days", "Pregnancy tracker", "Cycle reminders"],
    downloads: "10+", shots: 6, hue: "#f43f5e"
  },
  {
    id: "com.infi.carehealth.bp.pulsetracker.app", shotW: 415,
    title: "CareHealth", native: "BP & Pulse Tracker",
    category: "Health & Fitness",
    tagline: "Track your heart rate, count daily steps and review your activity history.",
    features: ["Heart rate monitor", "Step counter & pedometer", "Activity history", "Simple daily tracking"],
    downloads: "5+", shots: 5, hue: "#ef4444"
  }
];
