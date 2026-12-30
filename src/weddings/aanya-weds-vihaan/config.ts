import type { WeddingConfig } from '../../config/types';

export const aanyaWedsVihaan: WeddingConfig = {
  slug: 'aanya-weds-vihaan',
  meta: {
    title: 'Aanya & Vihaan — Wedding Invitation',
    description:
      'Together with their families, Aanya Verma & Vihaan Kapoor joyfully invite you to celebrate their wedding on 14 February 2027 in Udaipur.',
    ogImage: '/optimized/aanya-weds-vihaan/og-preview.jpg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
  },
  theme: {
    sage: '#C5CBB0',
    sageDark: '#9CA485',
    sageDeep: '#5C6449',
    blush: '#F2DCE2',
    softPink: '#F8E9ED',
    ivory: '#FAF7F0',
    gold: '#C9AA79',
    goldLight: '#DFCBA8',
    goldDeep: '#8E6F3E',
    text: '#403A38',
    textMuted: '#685E5A',
  },
  // Replace any door, plaque, curtain, or backdrop piece below with a custom artwork file path.
  // Leave undefined to render the crisp, ultra-lightweight layered SVG + CSS heirloom art.
  entranceAssets: {
    // Single physical curtain pair gathers & knots open over the stationary garden!
    // - garden-bg.webp (curtain-free blush palace garden & fountain)
    // - valance-top.webp (transparent 4-swag pearl-beaded top valance)
    // - closed-curtain-left/right.webp (ONE real silk curtain pair — physically gathered & knotted!)
    backdrop: '/images/wedding/garden-bg.webp',
    valance: '/images/wedding/valance-top.webp',
    leftCurtain: '/images/wedding/closed-curtain-left.webp',
    rightCurtain: '/images/wedding/closed-curtain-right.webp',
    stageAspectRatio: 509 / 628,
  },
  couple: {
    displayOrder: 'groom-first',
    bride: {
      name: 'Aanya',
      role: {
        en: 'The Bride',
        hi: 'वधू',
      },
      parentsLabel: {
        en: 'Daughter of',
        hi: 'सुपुत्री',
      },
      parentsNames: 'Smt. Kavita Verma & Shri Arvind Verma',
      grandparentsNames: 'Granddaughter of Late Smt. Sushila & Shri Rameshwar Verma',
      bio: {
        en: 'An architectural conservationist with a quiet love for sandstone courtyards, classical sitar mornings, and handwritten postcards from every city she visits.',
        hi: 'वास्तुकला संरक्षक, जिन्हें शांत प्रांगण, प्रातःकालीन सितार की धुनें और हर यात्रा से भेजे गए हस्तलिखित पत्र बेहद प्रिय हैं।',
      },
      photo: {
        baseName: 'couple-bride',
        alt: {
          en: 'Portrait of Aanya in a pastel blush embroidered lehenga beside a sandstone arch',
          hi: 'बलुआ पत्थर के मेहराब के पास पेस्टल गुलाबी लहंगे में आन्या का चित्र',
        },
        width: 900,
        height: 1200,
        objectPosition: '50% 22%',
      },
    },
    groom: {
      name: 'Vihaan',
      role: {
        en: 'The Groom',
        hi: 'वर',
      },
      parentsLabel: {
        en: 'Son of',
        hi: 'सुपुत्र',
      },
      parentsNames: 'Smt. Meera Kapoor & Shri Rajiv Kapoor',
      grandparentsNames: 'Grandson of Smt. Kamla & Late Shri Devendra Kapoor',
      bio: {
        en: 'A renewable energy engineer and weekend pour-over enthusiast, happiest near the mountains, old film soundtracks, and long unhurried family dinners.',
        hi: 'नवीकरणीय ऊर्जा अभियंता, जिन्हें पहाड़ों की शांति, पुराने मधुर गीत और परिवार के साथ लंबी शामें सबसे अधिक सुकून देती हैं।',
      },
      photo: {
        baseName: 'couple-groom',
        alt: {
          en: 'Portrait of Vihaan in an ivory silk sherwani and sage stole inside a palace corridor',
          hi: 'हाथीदाँत रंग की शेरवानी और सेज दुपट्टे में विहान का चित्र',
        },
        width: 900,
        height: 1200,
        objectPosition: '50% 20%',
      },
    },
    hashtag: '#AanyaWedsVihaan',
    story: [
      {
        year: '2022',
        title: {
          en: 'A Rainy Bookshop Afternoon',
          hi: 'बरसात की एक दोपहर',
        },
        description: {
          en: 'Both reached for the same monograph on Rajasthani stepwells during a sudden monsoon shower in New Delhi — and stayed for two hours of filter coffee.',
          hi: 'नई दिल्ली की एक अचानक बारिश में दोनों ने राजस्थान की बावड़ियों पर एक ही पुस्तक उठाई, और फ़िल्टर कॉफ़ी पर दो घंटे की अनगिनत बातें शुरू हुईं।',
        },
      },
      {
        year: '2024',
        title: {
          en: 'Dawn Over Fateh Sagar',
          hi: 'फ़तेह सागर की भोर',
        },
        description: {
          en: 'On a quiet winter trip to Udaipur, watching pale mist rise off the lake, they promised to build a home filled with warmth, patience, and laughter.',
          hi: 'उदयपुर की सर्द सुबह झील पर तैरती धुंध को देखते हुए, दोनों ने स्नेह, धैर्य और खुशियों से भरे एक जीवन का वादा किया।',
        },
      },
      {
        year: '2026',
        title: {
          en: 'Two Families, One Celebration',
          hi: 'दो परिवार, एक उत्सव',
        },
        description: {
          en: 'With the blessings of both families and elders, they chose the very courtyard city where their promise began to celebrate their wedding.',
          hi: 'दोनों परिवारों और बड़ों के आशीर्वाद से, उन्होंने उसी उदयपुर के प्रांगण में अपने विवाह उत्सव का निश्चय किया जहाँ उनका सपना शुरू हुआ था।',
        },
      },
    ],
  },
  date: {
    weddingIso: '2027-02-14T19:30:00+05:30',
    timezone: 'Asia/Kolkata',
    dayLabel: {
      en: 'Sunday',
      hi: 'रविवार',
    },
    fullDateLabel: {
      en: '14 February 2027',
      hi: '14 फ़रवरी 2027',
    },
    shortDateLabel: '14 . 02 . 2027',
    ceremonyLabel: {
      en: 'Shubh Vivah · Udaipur',
      hi: 'शुभ विवाह · उदयपुर',
    },
  },
  invitation: {
    invocation: {
      en: '॥ Shri Ganeshaya Namah ॥',
      hi: '॥ श्री गणेशाय नमः ॥',
    },
    openingLine: {
      en: 'Together with their families',
      hi: 'दोनों परिवारों के सस्नेह आशीर्वाद सहित',
    },
    requestLine: {
      en: 'request the pleasure of your company at their wedding celebration',
      hi: 'अपने शुभ विवाह के मांगलिक उत्सव में आपको सादर आमंत्रित करते हैं',
    },
    scrollPrompt: {
      en: 'Scroll to explore',
      hi: 'आगे देखने हेतु स्क्रॉल करें',
    },
    personalGreetingPrefix: {
      en: 'Dear',
      hi: 'आदरणीय',
    },
    welcomeMessage: {
      en: 'With hearts full of gratitude and joy, we invite you to share in three days of music, quiet rituals, shared meals, and timeless blessings as two families become one.',
      hi: 'अपार हर्ष और कृतज्ञता के साथ, हम आपको संगीत, पारंपरिक रीतियों, स्नेहभोज और आशीर्वाद के तीन दिवसीय उत्सव में सम्मिलित होने का सादर निमंत्रण देते हैं।',
    },
    hostedBy: {
      en: 'Warmly Hosted By',
      hi: 'स्वागतोत्सुक',
    },
    familyNames: ['The Verma Family', 'The Kapoor Family'],
  },
  venue: {
    name: 'Amrit Bagh Heritage Palace',
    subVenue: 'The Lotus Courtyard',
    address: 'Haridasji Ki Magri, Pichola Lakefront Road',
    city: 'Udaipur, Rajasthan 313001',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Lake+Pichola+Udaipur+Rajasthan',
    note: {
      en: 'Complimentary chauffeur transfers operate between Maharana Pratap Airport, Udaipur City Railway Station, and the heritage property.',
      hi: 'महाराणा प्रताप हवाई अड्डे, उदयपुर रेलवे स्टेशन और उत्सव स्थल के बीच अतिथियों के लिए वाहन सुविधा उपलब्ध रहेगी।',
    },
    photo: {
      baseName: 'gallery-courtyard',
      alt: {
        en: 'Scalloped sandstone arches lining the serene palace courtyard overlooking Lake Pichola',
        hi: 'पिछोला झील के सामने स्थित महल प्रांगण के नक्काशीदार मेहराब',
      },
      width: 900,
      height: 1200,
      objectPosition: '50% 50%',
    },
  },
  events: [
    {
      id: 'haldi',
      motif: 'haldi',
      title: {
        en: 'Haldi',
        hi: 'हल्दी उत्सव',
      },
      subtitle: {
        en: 'Morning of Turmeric & Marigolds',
        hi: 'पीत आभा और पुष्प वर्षा की प्रातः',
      },
      startIso: '2027-02-13T10:00:00+05:30',
      endIso: '2027-02-13T12:30:00+05:30',
      dateLabel: {
        en: 'Saturday, 13 February 2027',
        hi: 'शनिवार, 13 फ़रवरी 2027',
      },
      timeLabel: {
        en: '10:00 AM onwards',
        hi: 'प्रातः 10:00 बजे से',
      },
      venueOverride: {
        subVenue: 'Poolside Pavilion',
      },
      dressCode: {
        en: 'Soft ivory, buttercream, or muted yellow',
        hi: 'हल्का पीला, हाथीदाँत अथवा पेस्टल परिधान',
      },
      note: {
        en: 'Followed by a sunlit garden brunch beneath the neem courtyard.',
        hi: 'तत्पश्चात नीम के प्रांगण में स्नेहिल मध्याह्न भोज।',
      },
      photo: {
        baseName: 'event-haldi',
        alt: {
          en: 'Brass urli with turmeric paste, jasmine blossoms, and pale marigold petals',
          hi: 'पीतल की उरली में हल्दी, चमेली और हल्के गेंदे के पुष्प',
        },
        width: 1200,
        height: 900,
      },
    },
    {
      id: 'mehendi',
      motif: 'mehendi',
      title: {
        en: 'Mehendi',
        hi: 'मेहंदी समारोह',
      },
      subtitle: {
        en: 'Henna, Folk Songs & Courtyard Tea',
        hi: 'मेंहदी की सुगंध और लोकगीतों की दोपहर',
      },
      startIso: '2027-02-13T14:30:00+05:30',
      endIso: '2027-02-13T17:30:00+05:30',
      dateLabel: {
        en: 'Saturday, 13 February 2027',
        hi: 'शनिवार, 13 फ़रवरी 2027',
      },
      timeLabel: {
        en: '2:30 PM – 5:30 PM',
        hi: 'दोपहर 2:30 – सायं 5:30 बजे',
      },
      venueOverride: {
        subVenue: 'The Sage Verandah',
      },
      dressCode: {
        en: 'Sage green, mint, or floral pastel linen',
        hi: 'सेज हरा, हल्का गुलाबी अथवा पुष्प प्रिंट परिधान',
      },
      note: {
        en: 'Artisans from Sojat will grace the verandah alongside acoustic folk ensembles.',
        hi: 'सोजत के पारंपरिक कलाकारों के संग मधुर लोक संगीत की प्रस्तुति।',
      },
      photo: {
        baseName: 'event-mehendi',
        alt: {
          en: 'Delicate bridal henna resting on blush silk organza fabric',
          hi: 'गुलाबी सिल्क दुपट्टे पर सजी वधू की सुंदर मेहंदी',
        },
        width: 1200,
        height: 900,
      },
    },
    {
      id: 'sangeet',
      motif: 'sangeet',
      title: {
        en: 'Sangeet',
        hi: 'संगीत संध्या',
      },
      subtitle: {
        en: 'An Evening of Melody & Lantern Light',
        hi: 'दीपों की रोशनी में सुर और नृत्य की शाम',
      },
      startIso: '2027-02-13T19:30:00+05:30',
      endIso: '2027-02-13T23:30:00+05:30',
      dateLabel: {
        en: 'Saturday, 13 February 2027',
        hi: 'शनिवार, 13 फ़रवरी 2027',
      },
      timeLabel: {
        en: '7:30 PM onwards',
        hi: 'सायं 7:30 बजे से',
      },
      venueOverride: {
        subVenue: 'Darbar Courtyard Terrace',
      },
      dressCode: {
        en: 'Champagne gold, dusty rose, or classic Indian evening wear',
        hi: 'शैंपेन गोल्ड, गुलाबी अथवा पारंपरिक संध्या परिधान',
      },
      note: {
        en: 'Bring your warmest applause for family performances under the stars.',
        hi: 'तारों की छांव में परिवार जनों की विशेष प्रस्तुतियों का आनंद लें।',
      },
      photo: {
        baseName: 'event-sangeet',
        alt: {
          en: 'Twilight sandstone courtyard illuminated by warm brass lanterns and soft lights',
          hi: 'संध्या के समय दीपों और मधुर रोशनी से सजा महल प्रांगण',
        },
        width: 1200,
        height: 900,
      },
    },
    {
      id: 'wedding',
      motif: 'wedding',
      title: {
        en: 'Shubh Vivah',
        hi: 'शुभ विवाह',
      },
      subtitle: {
        en: 'Baraat, Varmala & Sacred Pheras',
        hi: 'बारात, वरमाला एवं पावन फेरे',
      },
      startIso: '2027-02-14T19:30:00+05:30',
      endIso: '2027-02-14T22:30:00+05:30',
      dateLabel: {
        en: 'Sunday, 14 February 2027',
        hi: 'रविवार, 14 फ़रवरी 2027',
      },
      timeLabel: {
        en: 'Baraat 6:30 PM · Pheras 7:30 PM',
        hi: 'बारात सायं 6:30 · फेरे 7:30 बजे',
      },
      venueOverride: {
        subVenue: 'Lakefront Lotus Mandap',
      },
      dressCode: {
        en: 'Pastel heritage silks, ivory, blush, or sage',
        hi: 'पारंपरिक रेशमी परिधान — हाथीदाँत, गुलाबी अथवा सेज',
      },
      note: {
        en: 'We kindly request guests to be seated by 7:15 PM for the evening ceremony.',
        hi: 'कृपया संध्या 7:15 बजे तक मंडप में अपना स्थान ग्रहण करें।',
      },
      photo: {
        baseName: 'event-wedding',
        alt: {
          en: 'Pastel blush and ivory wedding mandap framed by jasmine overlooking the lake',
          hi: 'झील किनारे चमेली और गुलाबी रेशम से सजा पावन विवाह मंडप',
        },
        width: 1200,
        height: 900,
      },
    },
    {
      id: 'reception',
      motif: 'reception',
      title: {
        en: 'Reception',
        hi: 'प्रीतिभोज',
      },
      subtitle: {
        en: 'Candlelit Dinner & Toasts',
        hi: 'स्नेहिल रात्रिभोज और शुभकामनाएँ',
      },
      startIso: '2027-02-15T19:00:00+05:30',
      endIso: '2027-02-15T23:00:00+05:30',
      dateLabel: {
        en: 'Monday, 15 February 2027',
        hi: 'सोमवार, 15 फ़रवरी 2027',
      },
      timeLabel: {
        en: '7:00 PM onwards',
        hi: 'सायं 7:00 बजे से',
      },
      venueOverride: {
        name: 'Zenana Garden Lawns',
        subVenue: 'The Grand Banyan Lawn',
        address: 'Fateh Sagar East Promenade',
        city: 'Udaipur, Rajasthan 313001',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Fateh+Sagar+Lake+Udaipur+Rajasthan',
      },
      dressCode: {
        en: 'Formal Indian or black-tie optional',
        hi: 'औपचारिक भारतीय अथवा शाम का परिधान',
      },
      note: {
        en: 'A relaxed evening of live chamber strings, shared stories, and celebratory dining.',
        hi: 'मधुर संगीत, शुभकामनाओं और स्वादिष्ट भोज की एक यादगार संध्या।',
      },
      photo: {
        baseName: 'event-reception',
        alt: {
          en: 'Candlelit reception table draped in ivory linen with blush roses and taper candles',
          hi: 'गुलाबी फूलों और मोमबत्तियों से सजी रात्रिभोज की मेज़',
        },
        width: 1200,
        height: 900,
      },
    },
  ],
  gallery: [
    {
      baseName: 'gallery-couple-arch',
      alt: {
        en: 'Aanya and Vihaan walking hand-in-hand beneath a scalloped sandstone palace arch',
        hi: 'नक्काशीदार मेहराब के नीचे हाथ थामे आन्या और विहान',
      },
      width: 1600,
      height: 900,
    },
    {
      baseName: 'gallery-details',
      alt: {
        en: 'Bridal kundan bangles, jasmine gajra, and blush silk veil arranged on ivory linen',
        hi: 'हाथीदाँत लिनेन पर सजे कुंदन कंगन, गजरा और गुलाबी दुपट्टा',
      },
      width: 1200,
      height: 900,
    },
    {
      baseName: 'gallery-courtyard',
      alt: {
        en: 'Symmetrical heritage sandstone colonnade with blush rose urns and cypress trees',
        hi: 'गुलाबी फूलदानों और सरो के पेड़ों से सजा महल का गलियारा',
      },
      width: 900,
      height: 1200,
    },
    {
      baseName: 'gallery-sunset',
      alt: {
        en: 'Aanya and Vihaan beside a carved jharokha balcony overlooking the lake at sunset',
        hi: 'सूर्यास्त के समय झरोखे के पास झील निहारते आन्या और विहान',
      },
      width: 1200,
      height: 900,
    },
  ],
  countdown: {
    enabled: true,
    heading: {
      en: 'Counting Down to the Vows',
      hi: 'शुभ मुहूर्त की प्रतीक्षा',
    },
    subheading: {
      en: 'Indian Standard Time (IST)',
      hi: 'भारतीय मानक समय (IST)',
    },
    completedMessage: {
      en: 'With gratitude and love, Aanya & Vihaan have begun their new chapter together. Thank you for your blessings.',
      hi: 'सभी के स्नेह और आशीर्वाद के साथ आन्या और विहान अपने नए जीवन की शुरुआत कर चुके हैं। आपके आशीर्वाद के लिए हृदय से धन्यवाद।',
    },
  },
  rsvp: {
    enabled: true,
    mode: 'demo',
    deadlineLabel: {
      en: 'Kindly respond by 20 January 2027',
      hi: 'कृपया 20 जनवरी 2027 तक अपनी उपस्थिति की सूचना दें',
    },
    maxGuests: 6,
    showGuestCount: true,
    showMessage: true,
    supabase: {
      urlEnvKey: 'VITE_SUPABASE_URL',
      anonKeyEnvKey: 'VITE_SUPABASE_ANON_KEY',
      tableName: 'wedding_rsvps',
    },
  },
  closing: {
    message: {
      en: 'Your presence will make our celebration even more special.',
      hi: 'आपकी गरिमामयी उपस्थिति हमारे उत्सव को और भी विशेष बनाएगी।',
    },
    blessingsHeading: {
      en: 'With Love & Warmest Blessings',
      hi: 'सस्नेह एवं सादर',
    },
    blessingsText: {
      en: 'May every path ahead be graced with quiet joy, enduring friendship, and grace.',
      hi: 'आपका स्नेह और आशीर्वाद हमारे जीवन पथ को सदा आलोकित करे।',
    },
    familySignature: 'The Verma & Kapoor Families',
  },
  music: {
    enabled: true,
    // Leave src undefined to use the license-free built-in Raag Yaman inspired ambient synth.
    // To use a licensed track, place it in /public/audio/ and set src: '/audio/theme.mp3'.
    title: {
      en: 'Gentle Courtyard Ambience',
      hi: 'मधुर प्रांगण संगीत',
    },
    volume: 0.22,
  },
  ui: {
    tapToOpen: {
      en: 'TAP TO OPEN',
      hi: 'खोलने के लिए स्पर्श करें',
    },
    openWithoutMusic: {
      en: 'Open without music',
      hi: 'बिना संगीत के खोलें',
    },
    skipIntro: {
      en: 'Skip',
      hi: 'छोड़ें',
    },
    preparingText: {
      en: 'Preparing invitation',
      hi: 'निमंत्रण तैयार हो रहा है',
    },
    replayEntrance: {
      en: 'Replay Entrance',
      hi: 'प्रवेश पुनः देखें',
    },
    languageToggleEn: 'EN',
    languageToggleHi: 'हिं',
    musicPlayLabel: {
      en: 'Play background music',
      hi: 'संगीत चलाएं',
    },
    musicMuteLabel: {
      en: 'Mute background music',
      hi: 'संगीत बंद करें',
    },
    sectionHeadings: {
      couple: {
        en: 'The Couple',
        hi: 'वर एवं वधू',
      },
      story: {
        en: 'Our Journey',
        hi: 'हमारी कहानी',
      },
      events: {
        en: 'The Celebrations',
        hi: 'मांगलिक कार्यक्रम',
      },
      venue: {
        en: 'The Venue',
        hi: 'विवाह स्थल',
      },
      gallery: {
        en: 'Moments',
        hi: 'मधुर क्षण',
      },
      rsvp: {
        en: 'RSVP',
        hi: 'उपस्थिति की पुष्टि',
      },
    },
    buttons: {
      directions: {
        en: 'Directions',
        hi: 'दिशा-निर्देश',
      },
      addToCalendar: {
        en: 'Add to Calendar',
        hi: 'कैलेंडर में जोड़ें',
      },
      googleCalendar: {
        en: 'Google Calendar',
        hi: 'गूगल कैलेंडर',
      },
      downloadIcs: {
        en: 'Apple / Outlook (.ics)',
        hi: 'डाउनलोड (.ics)',
      },
      openMaps: {
        en: 'Open in Google Maps',
        hi: 'गूगल मैप्स में देखें',
      },
      submitRsvp: {
        en: 'Send Response',
        hi: 'उत्तर भेजें',
      },
      submittingRsvp: {
        en: 'Sending…',
        hi: 'भेजा जा रहा है…',
      },
      submitAnother: {
        en: 'Update or send another response',
        hi: 'अन्य उत्तर भेजें',
      },
    },
    labels: {
      dressCode: {
        en: 'Dress Code',
        hi: 'परिधान सुझाव',
      },
      countdownDays: {
        en: 'Days',
        hi: 'दिन',
      },
      countdownHours: {
        en: 'Hours',
        hi: 'घंटे',
      },
      countdownMinutes: {
        en: 'Minutes',
        hi: 'मिनट',
      },
      countdownSeconds: {
        en: 'Seconds',
        hi: 'सेकंड',
      },
      guestName: {
        en: 'Full Name / Family',
        hi: 'पूरा नाम / परिवार',
      },
      guestNamePlaceholder: {
        en: 'e.g. Sharma Family',
        hi: 'जैसे — शर्मा परिवार',
      },
      attendance: {
        en: 'Will you be joining us?',
        hi: 'क्या आप सम्मिलित होंगे?',
      },
      attendingYes: {
        en: 'Joyfully Attending',
        hi: 'सपरिवार उपस्थित होंगे',
      },
      attendingNo: {
        en: 'Sending Warm Wishes',
        hi: 'सादर शुभकामनाएँ भेजेंगे',
      },
      guestCount: {
        en: 'Number of Guests',
        hi: 'अतिथियों की संख्या',
      },
      message: {
        en: 'Blessings or Note (Optional)',
        hi: 'आशीर्वाद अथवा संदेश (वैकल्पिक)',
      },
      messagePlaceholder: {
        en: 'Share a note or dietary preference…',
        hi: 'अपना संदेश लिखें…',
      },
      demoNotice: {
        en: 'Demo only: your response was not saved.',
        hi: 'केवल डेमो: आपका उत्तर सहेजा नहीं गया है।',
      },
      rsvpThankYouYes: {
        en: 'We look forward to celebrating with you in Udaipur.',
        hi: 'उदयपुर में आपके साथ उत्सव मनाने की प्रतीक्षा रहेगी।',
      },
      rsvpThankYouNo: {
        en: 'You will be warmly missed. Thank you for your blessings.',
        hi: 'आपकी कमी अवश्य खलेगी। आपके आशीर्वाद के लिए हृदय से धन्यवाद।',
      },
      rsvpErrorRequired: {
        en: 'Please enter your name or family name.',
        hi: 'कृपया अपना नाम या परिवार का नाम दर्ज करें।',
      },
      rsvpErrorGeneric: {
        en: 'Something went wrong while sending your response. Please try again.',
        hi: 'उत्तर भेजते समय त्रुटि हुई। कृपया पुनः प्रयास करें।',
      },
      lightboxClose: {
        en: 'Close image viewer',
        hi: 'बंद करें',
      },
      lightboxPrev: {
        en: 'Previous photo',
        hi: 'पिछला चित्र',
      },
      lightboxNext: {
        en: 'Next photo',
        hi: 'अगला चित्र',
      },
    },
  },
};
