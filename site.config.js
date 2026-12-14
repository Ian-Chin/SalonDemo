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
    // Transparent logo: "dark" ink for paper, "light" ink for green. w/h are the file's pixel size.
    logo: { dark: "/media/logo-gold.webp", light: "/media/logo-light.webp", w: 707, h: 363 },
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
    // Hero slides cross-fade in this order: { image } for a photo, { src, poster } for a clip.
    // A photo can add fit: "contain" plus a bg (CSS colour or gradient) to avoid a heavy crop.
    heroSlides: [
      { image: "/media/hero-photo-8485329.webp" },
      // Tight crop: shown whole on wide screens, the grey backdrop filling the left.
      { image: "/media/hero-photo-8422336.webp", fit: "contain", bg: "linear-gradient(rgb(148 147 141), rgb(162 162 159) 25%)" },
      { src: "/media/hero-1.mp4", poster: "/media/hero-1-poster.webp" },
    ],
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
      about: {
        en: ["A cut and style starts with a consultation at the mirror: how you wear your hair day to day, how much time you give it in the morning, and what has not worked before. Then a wash, the cut, and a blow-dry that shows you how to style it at home.", "Ask for a fringe trim, a full restyle, or layers that grow out evenly. The price depends on hair length and the stylist level you pick."],
        ms: ["Gunting dan gaya bermula dengan konsultasi di depan cermin: cara anda menggayakan rambut setiap hari, berapa lama masa yang anda luangkan pada waktu pagi, dan apa yang tidak menjadi sebelum ini. Kemudian cuci, gunting, dan blow-dry yang menunjukkan cara menggayakannya di rumah.", "Minta trim poni, perubahan gaya penuh, atau lapisan yang tumbuh dengan sekata. Harga bergantung pada panjang rambut dan tahap penata yang dipilih."],
      },
      suits: { en: "Regular trims, restyles, growing out a cut", ms: "Trim berkala, perubahan gaya, memanjangkan rambut" },
    },
    {
      id: "mens-cut",
      name: { en: "Men's cut", ms: "Gunting lelaki" },
      desc: { en: "Cut, wash and finish", ms: "Gunting, cuci dan kemasan" },
      prices: { stylist: "RM 45", senior: "RM 60", director: "RM 85" },
      image: "mens",
      about: {
        en: ["A men's cut covers the cut itself, a wash and a finish with product, plus a quick chat about how you want it to grow out between visits.", "Scissor cuts, clipper fades and textured crops all fall under this service. Tell us how often you usually get a cut and we will suggest when to come back."],
        ms: ["Gunting lelaki merangkumi guntingan, cucian dan kemasan dengan produk, serta perbincangan ringkas tentang bagaimana anda mahu rambut tumbuh antara lawatan.", "Guntingan gunting, fade mesin dan crop bertekstur semuanya termasuk dalam servis ini. Beritahu kami kekerapan anda biasanya bergunting dan kami cadangkan bila untuk datang semula."],
      },
      suits: { en: "Short cuts, fades, keeping a shape tidy", ms: "Rambut pendek, fade, mengekalkan bentuk" },
    },
    {
      id: "colour",
      name: { en: "Colour and balayage", ms: "Warna dan balayage" },
      desc: { en: "Root colour to full balayage, priced by length", ms: "Warna akar hingga balayage penuh, ikut panjang rambut" },
      prices: { stylist: "from RM 280", senior: "from RM 350", director: "from RM 480" },
      image: "colour-foil",
      about: {
        en: ["Colour covers everything from a root touch-up to a full balayage. Balayage is painted on by hand rather than set in foils, so the regrowth line stays soft and the colour can go longer between appointments.", "Every colour booking starts with a strand test. Prices start from the figure shown and rise with hair length and how much lightening your hair needs. You will have the final price before any colour goes on."],
        ms: ["Warna merangkumi segala-galanya daripada sentuhan akar hingga balayage penuh. Balayage disapu dengan tangan, bukan dibalut dengan foil, jadi garis pertumbuhan rambut kekal lembut dan warna boleh bertahan lebih lama antara temu janji.", "Setiap tempahan warna bermula dengan ujian helaian. Harga bermula daripada angka yang dipaparkan dan meningkat mengikut panjang rambut dan tahap pelunturan yang diperlukan. Anda akan tahu harga akhir sebelum warna disapu."],
      },
      suits: { en: "Covering greys, soft brightening, lived-in blonde and brunette", ms: "Menutup uban, mencerahkan secara lembut, warna perang semula jadi" },
    },
    {
      id: "treatment",
      name: { en: "Treatments and scalp care", ms: "Rawatan dan penjagaan kulit kepala" },
      desc: { en: "Repair treatment or scalp detox, with massage", ms: "Rawatan pemulihan atau detoks kulit kepala, dengan urutan" },
      prices: { stylist: "RM 120", senior: "RM 140", director: "RM 180" },
      image: "treatment",
      about: {
        en: ["Treatments are for hair that feels dry, rough or breaks easily, and for scalps that feel oily, itchy or tight. Choose a repair treatment for the lengths or a scalp detox for the roots; both include a scalp massage.", "A treatment can be added to a cut or colour in the same visit. Mention it on WhatsApp so we book enough time for both."],
        ms: ["Rawatan sesuai untuk rambut yang kering, kasar atau mudah patah, dan kulit kepala yang berminyak, gatal atau tegang. Pilih rawatan pemulihan untuk batang rambut atau detoks kulit kepala untuk akar; kedua-duanya termasuk urutan kulit kepala.", "Rawatan boleh ditambah kepada gunting atau warna dalam lawatan yang sama. Nyatakan di WhatsApp supaya kami tempah masa yang cukup untuk kedua-duanya."],
      },
      suits: { en: "Dry or damaged lengths, oily or itchy scalps, hair after colour", ms: "Rambut kering atau rosak, kulit kepala berminyak atau gatal, rambut selepas diwarnakan" },
    },
    {
      id: "bridal",
      name: { en: "Bridal and event styling", ms: "Gaya pengantin dan majlis" },
      desc: { en: "Trial session plus styling on the day", ms: "Sesi percubaan dan gaya pada hari majlis" },
      prices: { stylist: "from RM 250", senior: "from RM 320", director: "from RM 450" },
      image: "bridal",
      about: {
        en: ["Bridal styling has two parts: a trial session where we try the look with your veil or accessories, and styling on the day itself. The trial is the time to change your mind.", "The same service covers engagements, solemnisations, receptions and other events. Book early for weekend dates, and send a photo of your outfit when you message us."],
        ms: ["Gaya pengantin ada dua bahagian: sesi percubaan untuk mencuba gaya bersama selendang atau aksesori anda, dan penggayaan pada hari majlis. Sesi percubaan ialah masa untuk mengubah fikiran.", "Servis yang sama merangkumi majlis tunang, akad nikah, persandingan dan majlis lain. Tempah awal untuk tarikh hujung minggu, dan hantar foto pakaian anda semasa menghubungi kami."],
      },
      suits: { en: "Weddings, nikah and sanding, engagements, dinners", ms: "Perkahwinan, akad nikah dan sanding, pertunangan, majlis makan malam" },
    },
    {
      id: "extensions",
      name: { en: "Hair extensions consultation", ms: "Konsultasi sambungan rambut" },
      desc: { en: "Colour match, method and a written quote", ms: "Padanan warna, kaedah dan sebut harga bertulis" },
      prices: { stylist: null, senior: "Free", director: "Free" },
      image: "extensions",
      about: {
        en: ["An extensions consultation is free with a senior stylist or director. We match colour and texture, talk through which method suits your hair and routine, and give you a written quote.", "There is no obligation to go ahead. The consultation means you know the cost and the upkeep before you decide."],
        ms: ["Konsultasi sambungan rambut adalah percuma bersama penata kanan atau pengarah. Kami padankan warna dan tekstur, bincang kaedah yang sesuai dengan rambut dan rutin anda, dan berikan sebut harga bertulis.", "Tiada kewajipan untuk meneruskan. Konsultasi ini memastikan anda tahu kos dan penjagaan sebelum membuat keputusan."],
      },
      suits: { en: "Adding length, adding volume, thin or fine hair", ms: "Menambah panjang, menambah ketebalan, rambut nipis atau halus" },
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

  /* ---------- FAQ: answers pull facts from this file, so they stay in step.
     Tokens: {brand} {area} {phone} {address} {hours} {price:<service id>} ---------- */
  faq: [
    {
      q: { en: "How do I book an appointment at {brand}?", ms: "Bagaimana cara membuat temu janji di {brand}?" },
      a: { en: "Message us on WhatsApp at {phone} with the service you want and a day and time that suits you. We reply to confirm your slot. You can also call us during opening hours.", ms: "Hantar mesej WhatsApp ke {phone} dengan servis yang anda mahu serta hari dan masa yang sesuai. Kami akan membalas untuk mengesahkan slot anda. Anda juga boleh menelefon kami semasa waktu operasi." },
    },
    {
      q: { en: "Where is {brand}?", ms: "Di manakah {brand}?" },
      a: { en: "{brand} is a hair salon in {area}. The address is {address}.", ms: "{brand} ialah salon rambut di {area}. Alamatnya ialah {address}." },
    },
    {
      q: { en: "What are your opening hours?", ms: "Apakah waktu operasi anda?" },
      a: { en: "{hours}", ms: "{hours}" },
    },
    {
      q: { en: "How much is a haircut at {brand}?", ms: "Berapakah harga gunting rambut di {brand}?" },
      a: { en: "A women's cut and style is {price:womens-cut} and a men's cut is {price:mens-cut} with a stylist. Senior and director levels cost more, and the final price depends on hair length.", ms: "Gunting dan gaya wanita berharga {price:womens-cut} dan gunting lelaki {price:mens-cut} bersama penata. Tahap kanan dan pengarah lebih tinggi, dan harga akhir bergantung pada panjang rambut." },
    },
    {
      q: { en: "How much does balayage cost?", ms: "Berapakah harga balayage?" },
      a: { en: "Colour and balayage are priced {price:colour} with a stylist, depending on hair length and how much lightening is needed. Every colour booking starts with a strand test, and you get the final price before any colour goes on.", ms: "Warna dan balayage berharga {price:colour} bersama penata, bergantung pada panjang rambut dan tahap pelunturan yang diperlukan. Setiap tempahan warna bermula dengan ujian helaian, dan anda akan tahu harga akhir sebelum warna disapu." },
    },
    {
      q: { en: "Do you do bridal hair?", ms: "Adakah anda menyediakan gaya rambut pengantin?" },
      a: { en: "Yes. Bridal and event styling includes a trial session and styling on the day, for weddings, nikah, engagements and other events. It is priced {price:bridal} with a stylist.", ms: "Ya. Gaya pengantin dan majlis merangkumi sesi percubaan dan penggayaan pada hari majlis, untuk perkahwinan, akad nikah, pertunangan dan majlis lain. Harganya {price:bridal} bersama penata." },
    },
    {
      q: { en: "Can I choose my stylist?", ms: "Bolehkah saya memilih penata rambut?" },
      a: { en: "Yes. Pick a stylist level when you book: Stylist, Senior or Director. Each level has its own price on the price list.", ms: "Boleh. Pilih tahap penata semasa membuat tempahan: Penata, Kanan atau Pengarah. Setiap tahap mempunyai harga tersendiri dalam senarai harga." },
    },
    {
      q: { en: "Do I need to wash my hair before I come in?", ms: "Perlukah saya mencuci rambut sebelum datang?" },
      a: { en: "No. Every cut includes a wash at the salon.", ms: "Tidak perlu. Setiap guntingan termasuk cucian di salon." },
    },
  ],

  reviews: [
    { text: { en: "Paste a real Google review here, with the client's permission. Short and specific works best.", ms: "Tampal ulasan Google sebenar di sini, dengan izin pelanggan. Pendek dan khusus paling baik." }, by: "Client name" },
    { text: { en: "Say what they had done and how it felt afterwards. Real words beat polished ones.", ms: "Nyatakan apa yang dibuat dan rasanya selepas itu. Kata-kata sebenar lebih baik." }, by: "Client name" },
    { text: { en: "Three real reviews beat ten generic ones.", ms: "Tiga ulasan sebenar lebih baik daripada sepuluh yang umum." }, by: "Client name" },
  ],

  /* ---------- Copy ---------- */
  copy: {
    en: {
      nav: { home: "Home", services: "Services", about: "Our story", team: "Team", gallery: "Gallery", visit: "Visit", menu: "Menu", close: "Close", skip: "Skip to content", lang: "BM", langLabel: "Baca dalam Bahasa Melayu", sitemap: "Sitemap" },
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
        slot: "your day and time",
        steps: ["Tap Book next to a service.", "WhatsApp opens with your message written. Add a day and time.", "We reply to confirm your slot."],
      },
      feature: {
        title: "Colour that grows out softly.",
        body: "Balayage and lived-in colour, planned around your next three months, not just today. Every colour booking starts with a strand test.",
        cta: "Ask about colour",
      },
      gallery: { title: "Recent work", prev: "Previous photo", next: "Next photo", region: "Recent work, photo carousel" },
      team: { title: "The team", body: "Pick a stylist level when you book. Everyone trains in-house." },
      details: { title: "Services in detail", lead: "What each service includes, who it suits, and what it costs at each stylist level.", suits: "Good for", book: "Book this" },
      faq: { title: "Common questions", more: "More questions" },
      hoursText: { range: "{a} to {b}", join: "{from} to {to}", closed: "Closed on {days}." },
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
        visit: "Visit",
        hours: "Hours",
        explore: "Explore",
        follow: "Follow",
        language: "Language",
        top: "Back to top",
        whatsapp: "Chat on WhatsApp",
      },
      sitemap: { pages: "Pages", services: "Services", contact: "Contact", other: "In Bahasa Melayu" },
      pages: {
        home: { title: "{brand} | Hair salon in {area}", desc: "Cuts, colour, treatments and bridal styling in {area}. Book on WhatsApp." },
        services: { title: "Services and prices | {brand}", desc: "Prices for cuts, colour, balayage, treatments and bridal styling at {brand}, {area}.", h1: "Services and prices" },
        about: { title: "Our story | {brand}", desc: "The people and the way of working behind {brand}, {area}.", h1: "Our story" },
        team: { title: "Team | {brand}", desc: "Meet the stylists at {brand}, {area}.", h1: "The team" },
        gallery: { title: "Gallery | {brand}", desc: "Recent cuts, colour and styling from {brand}, {area}.", h1: "Recent work" },
        visit: { title: "Visit | {brand}", desc: "Address, hours, phone and directions for {brand}, {area}.", h1: "Visit the studio" },
        sitemap: { title: "Sitemap | {brand}", desc: "Every page and service on the {brand} website, {area}.", h1: "Sitemap" },
      },
    },

    ms: {
      nav: { home: "Utama", services: "Servis", about: "Kisah kami", team: "Pasukan", gallery: "Galeri", visit: "Lawati", menu: "Menu", close: "Tutup", skip: "Langkau ke kandungan", lang: "EN", langLabel: "Read in English", sitemap: "Peta laman" },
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
        slot: "hari dan masa anda",
        steps: ["Ketik Tempah di sebelah servis.", "WhatsApp dibuka dengan mesej sedia ditulis. Tambah hari dan masa.", "Kami balas untuk mengesahkan slot anda."],
      },
      feature: {
        title: "Warna yang tumbuh dengan lembut.",
        body: "Balayage dan warna semula jadi, dirancang untuk tiga bulan akan datang, bukan hari ini sahaja. Setiap tempahan warna bermula dengan ujian helaian.",
        cta: "Tanya tentang warna",
      },
      gallery: { title: "Hasil terkini", prev: "Foto sebelumnya", next: "Foto seterusnya", region: "Hasil terkini, karusel foto" },
      team: { title: "Pasukan kami", body: "Pilih tahap penata semasa membuat tempahan. Semua dilatih sendiri oleh kami." },
      details: { title: "Servis secara terperinci", lead: "Apa yang termasuk dalam setiap servis, siapa yang sesuai, dan harganya mengikut tahap penata.", suits: "Sesuai untuk", book: "Tempah servis ini" },
      faq: { title: "Soalan lazim", more: "Soalan lain" },
      hoursText: { range: "{a} hingga {b}", join: "{from} hingga {to}", closed: "Tutup pada hari {days}." },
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
        visit: "Lawati",
        hours: "Waktu operasi",
        explore: "Teroka",
        follow: "Ikuti",
        language: "Bahasa",
        top: "Kembali ke atas",
        whatsapp: "Berbual di WhatsApp",
      },
      sitemap: { pages: "Halaman", services: "Servis", contact: "Hubungi", other: "In English" },
      pages: {
        home: { title: "{brand} | Salon rambut di {area}", desc: "Gunting, warna, rawatan dan gaya pengantin di {area}. Tempah di WhatsApp." },
        services: { title: "Servis dan harga | {brand}", desc: "Harga gunting, warna, balayage, rawatan dan gaya pengantin di {brand}, {area}.", h1: "Servis dan harga" },
        about: { title: "Kisah kami | {brand}", desc: "Orang dan cara kerja di sebalik {brand}, {area}.", h1: "Kisah kami" },
        team: { title: "Pasukan | {brand}", desc: "Kenali penata rambut di {brand}, {area}.", h1: "Pasukan kami" },
        gallery: { title: "Galeri | {brand}", desc: "Gunting, warna dan gaya terkini dari {brand}, {area}.", h1: "Hasil terkini" },
        visit: { title: "Lawati | {brand}", desc: "Alamat, waktu operasi, telefon dan arah ke {brand}, {area}.", h1: "Lawati studio" },
        sitemap: { title: "Peta laman | {brand}", desc: "Semua halaman dan servis di laman web {brand}, {area}.", h1: "Peta laman" },
      },
    },
  },
};

export default site;
