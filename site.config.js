/* ==========================================================================
   SITE CONFIG: the only file to edit for a new prospect.
   Bilingual values are { en, ms }. A plain string is used for both.
   Images are names from /public/media (see README "Swapping photos").
   ========================================================================== */

const site = {
  brand: {
    name: "Maison Aria Hair Studio",
    short: "Maison Aria",
    area: "Petaling Jaya",
    est: "20__", // year founded (placeholder)
    url: "https://example.com", // live domain, no trailing slash
  },

  /* DEMO NOTE: WhatsApp and phone point to Iunami so prospects who tap
     "Book" during a demo reach us. Replace before any real launch. */
  contact: {
    whatsapp: "60125775020", // digits only, country code first
    phone: "+60125775020",
    phoneDisplay: "012-577 5020",
    email: "hello@example.com",
    street: "Unit X-XX, Jalan Placeholder",
    locality: "Seksyen XX, Petaling Jaya",
    postcode: "46000",
    region: "Selangor",
    country: "MY",
    mapsUrl: "https://maps.google.com/?q=Petaling+Jaya",
    mapEmbed: null, // Google Maps "Embed a map" src URL, or null
    geo: { lat: 3.1073, lng: 101.6067 },
  },

  socials: {
    instagram: "https://instagram.com/",
    instagramHandle: "@yoursalon",
    facebook: "https://facebook.com/",
    tiktok: "https://tiktok.com/",
  },

  timezone: "Asia/Kuala_Lumpur",
  hours: {
    mon: null,
    tue: ["10:00", "20:00"],
    wed: ["10:00", "20:00"],
    thu: ["10:00", "20:00"],
    fri: ["10:00", "21:00"],
    sat: ["09:30", "21:00"],
    sun: ["10:00", "18:00"],
  },

  // Never put a real-looking number here until the client gives you theirs.
  rating: { en: "★ 5.0 · your Google rating here", ms: "★ 5.0 · penilaian Google anda di sini" },

  splash: true, // once per browser session

  media: {
    heroVideo: "/media/hero-cut.mp4",
    heroPoster: "/media/hero-cut-poster.webp",
    featureVideo: "/media/colour-comb.mp4",
    featurePoster: "/media/colour-comb-poster.webp",
    story: "story",
    storyAlt: { en: "A stylist checks the shape of a client's long blonde hair", ms: "Penata memeriksa bentuk rambut panjang perang pelanggan" },
    about: ["wash", "interior"],
    visit: "interior",
    shortcuts: { services: "cut", team: "team-2", gallery: "g-ombre" },
    og: "/og.jpg",
  },

  whatsappText: {
    en: "Hi {brand}, I'd like to book {service}. My preferred date and time: ",
    ms: "Hai {brand}, saya ingin membuat tempahan {service}. Tarikh dan masa pilihan saya: ",
  },
  whatsappGeneric: { en: "an appointment", ms: "temu janji" },

  /* ---------- Price list: columns are stylist levels ---------- */
  levels: [
    { id: "stylist", label: { en: "Stylist", ms: "Penata" } },
    { id: "senior", label: { en: "Senior", ms: "Kanan" } },
    { id: "director", label: { en: "Director", ms: "Pengarah" } },
  ],
  services: [
    {
      id: "womens-cut",
      name: { en: "Women's cut and style", ms: "Gunting dan gaya wanita" },
      desc: { en: "Consultation, wash, cut and blow-dry", ms: "Konsultasi, cuci, gunting dan blow-dry" },
      prices: { stylist: "RM 75", senior: "RM 95", director: "RM 130" },
      image: "cut",
    },
    {
      id: "mens-cut",
      name: { en: "Men's cut", ms: "Gunting lelaki" },
      desc: { en: "Cut, wash and finish", ms: "Gunting, cuci dan kemasan" },
      prices: { stylist: "RM 45", senior: "RM 60", director: "RM 85" },
      image: "mens",
    },
    {
      id: "colour",
      name: { en: "Colour and balayage", ms: "Warna dan balayage" },
      desc: { en: "Root colour to full balayage, priced by length", ms: "Warna akar hingga balayage penuh, ikut panjang rambut" },
      prices: { stylist: "from RM 280", senior: "from RM 350", director: "from RM 480" },
      image: "colour-foil",
    },
    {
      id: "treatment",
      name: { en: "Treatments and scalp care", ms: "Rawatan dan penjagaan kulit kepala" },
      desc: { en: "Repair treatment or scalp detox, with massage", ms: "Rawatan pemulihan atau detoks kulit kepala, dengan urutan" },
      prices: { stylist: "RM 120", senior: "RM 140", director: "RM 180" },
      image: "treatment",
    },
    {
      id: "bridal",
      name: { en: "Bridal and event styling", ms: "Gaya pengantin dan majlis" },
      desc: { en: "Trial session plus styling on the day", ms: "Sesi percubaan dan gaya pada hari majlis" },
      prices: { stylist: "from RM 250", senior: "from RM 320", director: "from RM 450" },
      image: "bridal",
    },
    {
      id: "extensions",
      name: { en: "Hair extensions consultation", ms: "Konsultasi sambungan rambut" },
      desc: { en: "Colour match, method and a written quote", ms: "Padanan warna, kaedah dan sebut harga bertulis" },
      prices: { stylist: null, senior: "Free", director: "Free" },
      image: "extensions",
    },
  ],
  homeServices: ["womens-cut", "mens-cut", "colour", "treatment"],
  featureService: "colour",

  team: [
    { name: "Name Surname", role: { en: "Creative Director", ms: "Pengarah Kreatif" }, image: "team-2" },
    { name: "Name Surname", role: { en: "Senior Stylist", ms: "Penata Kanan" }, image: "team-1" },
    { name: "Name Surname", role: { en: "Stylist", ms: "Penata" }, image: "team-3" },
    { name: "Name Surname", role: { en: "Colour Specialist", ms: "Pakar Warna" }, image: "team-4" },
  ],

  gallery: [
    { image: "hero-colour", alt: { en: "Soft pink balayage on shoulder-length hair", ms: "Balayage merah jambu lembut pada rambut paras bahu" } },
    { image: "g-ombre", alt: { en: "Caramel ombre waves from behind", ms: "Ombak ombre karamel dari belakang" } },
    { image: "g-blowdry", alt: { en: "Round-brush blow-dry in progress", ms: "Blow-dry dengan berus bulat" } },
    { image: "g-updo", alt: { en: "Curled bridal updo with a veil", ms: "Sanggul pengantin berikal dengan selendang" } },
    { image: "g-waves", alt: { en: "Long brunette waves with lighter ends", ms: "Ombak panjang perang gelap dengan hujung lebih cerah" } },
    { image: "g-scissors", alt: { en: "Scissor cut on short dark hair", ms: "Guntingan pada rambut pendek gelap" } },
    { image: "g-blonde", alt: { en: "Long blonde curls, finished", ms: "Ikal perang panjang, siap digayakan" } },
    { image: "g-bride", alt: { en: "Low bridal bun with an open-back dress", ms: "Sanggul rendah pengantin" } },
  ],

  reviews: [
    { text: { en: "Paste a real Google review here, with the client's permission. Short and specific works best.", ms: "Tampal ulasan Google sebenar di sini, dengan izin pelanggan. Pendek dan khusus paling baik." }, by: "Client name" },
    { text: { en: "Say what they had done and how it felt afterwards. Real words beat polished ones.", ms: "Nyatakan apa yang dibuat dan rasanya selepas itu. Kata-kata sebenar lebih baik." }, by: "Client name" },
    { text: { en: "Three real reviews beat ten generic ones.", ms: "Tiga ulasan sebenar lebih baik daripada sepuluh yang umum." }, by: "Client name" },
  ],

  /* ---------- Copy ---------- */
  copy: {
    en: {
      nav: { home: "Home", services: "Services", about: "Our story", team: "Team", gallery: "Gallery", visit: "Visit", menu: "Menu", close: "Close", skip: "Skip to content", lang: "BM", langLabel: "Baca dalam Bahasa Melayu" },
      cta: { book: "Book on WhatsApp", bookShort: "Book", call: "Call", orCall: "or call", directions: "Directions", allPrices: "See all prices", story: "Read our story", team: "Meet the team", gallery: "See more work", instagram: "Instagram" },
      hero: {
        title: "Unhurried hair, done properly.",
        sub: "Cuts, colour and care in Petaling Jaya. Message us on WhatsApp and we'll find you a slot.",
      },
      shortcuts: {
        services: "Cuts, colour, treatments and bridal",
        team: "Four stylists, three levels",
        gallery: "Recent work from the chair",
      },
      story: {
        title: "A small studio that takes its time.",
        p1: "Replace this with the salon's own story: who opened it, when, and why. Two or three plain sentences.",
        p2: "Then say what clients come back for. Skip awards and claims you can't show.",
        since: "Open since",
      },
      values: [
        { t: "Consultation first", d: "Every visit starts with a proper chat, even for a trim." },
        { t: "Price before scissors", d: "You know the cost before we begin. No add-ons sprung on you." },
        { t: "Healthy hair wins", d: "If a look would damage your hair, we'll tell you and suggest another way." },
      ],
      prices: {
        title: "Prices",
        note: "Sample prices. The final price depends on hair length and the stylist level you pick.",
        service: "Service",
        na: "n/a",
        how: "How booking works",
        steps: ["Tap Book next to a service.", "WhatsApp opens with your message written. Add a day and time.", "We reply to confirm your slot."],
      },
      feature: {
        title: "Colour that grows out softly.",
        body: "Balayage and lived-in colour, planned around your next three months, not just today. Every colour booking starts with a strand test.",
        cta: "Ask about colour",
      },
      gallery: { title: "Recent work", prev: "Previous photo", next: "Next photo", region: "Recent work, photo carousel" },
      team: { title: "The team", body: "Pick a stylist level when you book. Everyone trains in-house." },
      reviews: { title: "What clients say", sample: "Sample review, replace with a real one" },
      visit: {
        title: "Visit the studio",
        address: "Address",
        phone: "Phone",
        hours: "Hours",
        open: "Open now, until {time}",
        closed: "Closed now, opens {day} {time}",
        today: "today",
        tomorrow: "tomorrow",
        closedDay: "Closed",
      },
      days: { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday" },
      footer: {
        privacy: "No cookies or trackers. Bookings happen in WhatsApp, so this site collects no personal data.",
        sample: "Sample website by Iunami. Not a real business.",
      },
      pages: {
        home: { title: "{brand} | Hair salon in {area}", desc: "Cuts, colour, treatments and bridal styling in {area}. Book on WhatsApp." },
        services: { title: "Services and prices | {brand}", desc: "Prices for cuts, colour, balayage, treatments and bridal styling at {brand}, {area}.", h1: "Services and prices" },
        about: { title: "Our story | {brand}", desc: "The people and the way of working behind {brand}, {area}.", h1: "Our story" },
        team: { title: "Team | {brand}", desc: "Meet the stylists at {brand}, {area}.", h1: "The team" },
        gallery: { title: "Gallery | {brand}", desc: "Recent cuts, colour and styling from {brand}, {area}.", h1: "Recent work" },
        visit: { title: "Visit | {brand}", desc: "Address, hours, phone and directions for {brand}, {area}.", h1: "Visit the studio" },
      },
    },

    ms: {
      nav: { home: "Utama", services: "Servis", about: "Kisah kami", team: "Pasukan", gallery: "Galeri", visit: "Lawati", menu: "Menu", close: "Tutup", skip: "Langkau ke kandungan", lang: "EN", langLabel: "Read in English" },
      cta: { book: "Tempah di WhatsApp", bookShort: "Tempah", call: "Telefon", orCall: "atau telefon", directions: "Arah", allPrices: "Lihat semua harga", story: "Baca kisah kami", team: "Kenali pasukan", gallery: "Lihat hasil lain", instagram: "Instagram" },
      hero: {
        title: "Rambut dijaga rapi, tanpa tergesa-gesa.",
        sub: "Gunting, warna dan rawatan di Petaling Jaya. Hantar mesej WhatsApp dan kami carikan slot untuk anda.",
      },
      shortcuts: {
        services: "Gunting, warna, rawatan dan pengantin",
        team: "Empat penata, tiga tahap",
        gallery: "Hasil kerja terkini",
      },
      story: {
        title: "Studio kecil yang tidak tergesa-gesa.",
        p1: "Gantikan dengan kisah salon sendiri: siapa yang membukanya, bila, dan kenapa. Dua atau tiga ayat mudah.",
        p2: "Kemudian nyatakan sebab pelanggan datang semula. Elakkan anugerah dan dakwaan yang tidak dapat dibuktikan.",
        since: "Dibuka sejak",
      },
      values: [
        { t: "Konsultasi dahulu", d: "Setiap lawatan bermula dengan perbincangan, walaupun untuk trim." },
        { t: "Harga sebelum gunting", d: "Anda tahu kosnya sebelum kami mula. Tiada caj tambahan mengejut." },
        { t: "Rambut sihat diutamakan", d: "Jika sesuatu gaya akan merosakkan rambut, kami akan beritahu dan cadangkan cara lain." },
      ],
      prices: {
        title: "Harga",
        note: "Harga contoh. Harga akhir bergantung pada panjang rambut dan tahap penata yang dipilih.",
        service: "Servis",
        na: "tiada",
        how: "Cara membuat tempahan",
        steps: ["Ketik Tempah di sebelah servis.", "WhatsApp dibuka dengan mesej sedia ditulis. Tambah hari dan masa.", "Kami balas untuk mengesahkan slot anda."],
      },
      feature: {
        title: "Warna yang tumbuh dengan lembut.",
        body: "Balayage dan warna semula jadi, dirancang untuk tiga bulan akan datang, bukan hari ini sahaja. Setiap tempahan warna bermula dengan ujian helaian.",
        cta: "Tanya tentang warna",
      },
      gallery: { title: "Hasil terkini", prev: "Foto sebelumnya", next: "Foto seterusnya", region: "Hasil terkini, karusel foto" },
      team: { title: "Pasukan kami", body: "Pilih tahap penata semasa membuat tempahan. Semua dilatih sendiri oleh kami." },
      reviews: { title: "Kata pelanggan", sample: "Ulasan contoh, gantikan dengan yang sebenar" },
      visit: {
        title: "Lawati studio",
        address: "Alamat",
        phone: "Telefon",
        hours: "Waktu operasi",
        open: "Dibuka sekarang, hingga {time}",
        closed: "Ditutup sekarang, dibuka {day} {time}",
        today: "hari ini",
        tomorrow: "esok",
        closedDay: "Tutup",
      },
      days: { mon: "Isnin", tue: "Selasa", wed: "Rabu", thu: "Khamis", fri: "Jumaat", sat: "Sabtu", sun: "Ahad" },
      footer: {
        privacy: "Tiada kuki atau penjejak. Tempahan dibuat di WhatsApp, jadi laman ini tidak mengumpul data peribadi.",
        sample: "Laman web contoh oleh Iunami. Bukan perniagaan sebenar.",
      },
      pages: {
        home: { title: "{brand} | Salon rambut di {area}", desc: "Gunting, warna, rawatan dan gaya pengantin di {area}. Tempah di WhatsApp." },
        services: { title: "Servis dan harga | {brand}", desc: "Harga gunting, warna, balayage, rawatan dan gaya pengantin di {brand}, {area}.", h1: "Servis dan harga" },
        about: { title: "Kisah kami | {brand}", desc: "Orang dan cara kerja di sebalik {brand}, {area}.", h1: "Kisah kami" },
        team: { title: "Pasukan | {brand}", desc: "Kenali penata rambut di {brand}, {area}.", h1: "Pasukan kami" },
        gallery: { title: "Galeri | {brand}", desc: "Gunting, warna dan gaya terkini dari {brand}, {area}.", h1: "Hasil terkini" },
        visit: { title: "Lawati | {brand}", desc: "Alamat, waktu operasi, telefon dan arah ke {brand}, {area}.", h1: "Lawati studio" },
      },
    },
  },
};

export default site;
