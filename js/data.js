/* ══════════════════════════════════════════
   BORANI LOUNGE — Data
   ══════════════════════════════════════════ */

const MENU_DATA = {
  soyuq: {
    title: 'Soyuq Qəlyanaltılar',
    items: [
      { id: 's1',  name: 'Hummus',           price: 2.90, desc: 'Noxud əzməsi, zeytun yağı, limon, sarımsaq ilə hazırlanan ənənəvi Yaxın Şərq məzəsi.', img: 'images/dolma.jpg' },
      { id: 's2',  name: 'Haydari',           price: 2.90, desc: 'Süzmə qatıq, sarımsaq, nanə və zeytun yağı ilə hazırlanan türk məzəsi.', img: 'images/dolma.jpg' },
      { id: 's3',  name: 'Badımcan əzməsi',   price: 2.90, desc: 'Közərdilmiş badımcan, sarımsaq, limon suyu ilə hazırlanan dadlı püre.', img: 'images/dolma.jpg' },
      { id: 's4',  name: 'Yumurta əzməsi',    price: 2.90, desc: 'Qaynadılmış yumurta, mayonez, xardal ilə hazırlanan kremalı yayma.', img: 'images/dolma.jpg' },
      { id: 's5',  name: 'Acika',             price: 3.00, desc: 'Ədviyyatlı pomidor-bibər sousu, Qafqaz mətbəxinin ənənəvi əlavəsi.', img: 'images/dolma.jpg' },
      { id: 's6',  name: 'Şakşuka',           price: 3.20, desc: 'Pomidor, bibər və yumurta ilə hazırlanan isti qatışıq — ənənəvi Şərq yeməyi.', img: 'images/dolma.jpg' },
      { id: 's7',  name: 'Sarımsaq əzməsi',   price: 3.20, desc: 'Təzə sarımsaq, zeytun yağı və limon ilə hazırlanan kəskin yayma.', img: 'images/dolma.jpg' },
      { id: 's8',  name: 'Acılı əzmə',        price: 3.40, desc: 'İsti bibər, sarımsaq və zeytun yağı ilə hazırlanan ədviyyatlı yayma.', img: 'images/dolma.jpg' },
      { id: 's9',  name: 'Toyuq əzməsi',      price: 3.90, desc: 'Hisə verilmiş toyuq əti, mayonez və ədviyyatlarla hazırlanan kremalı yayma.', img: 'images/dolma.jpg' },
      { id: 's10', name: 'Zeytun assorti',    price: 6.50, desc: 'Müxtəlif növ zeytun — yaşıl, qara, doldurulmuş — marinad ilə.', img: 'images/dolma.jpg' },
      { id: 's11', name: 'Pendir assorti',    price: 9.00, desc: 'Seçilmiş yerli və idxal peynirlər, qoz-fındıq, bal ilə gözəl təqdim.', img: 'images/dolma.jpg' },
      { id: 's12', name: 'Turşu assorti',     price: 9.00, desc: 'Ev turşusu — xiyar, pomidor, kələm, biber — ənənəvi üsulla hazırlanmış.', img: 'images/dolma.jpg' },
      { id: 's13', name: 'Məzə seti',         price:12.70, desc: 'Seçilmiş 5 növ soyuq məzə — hummus, haydari, zeytun, pendir, turşu daxil.', img: 'images/dolma.jpg' }
    ]
  },
  isti: {
    title: 'İsti Qəlyanaltılar',
    items: [
      { id: 'h1', name: 'Qızardılmış saçaqlı pendir', price: 4.00, desc: 'Qızmar yağda qızardılmış saçaqlı pendir — xaricdən çətiri, içindən ərimiş. Qırmızı sousla.', img: 'images/dolma.jpg' },
      { id: 'h2', name: 'Qızardılmış düşbərə',        price: 4.80, desc: 'Əl ilə hazırlanmış kiçik düşbərə — quzudan doldurulmuş, qızardılmış.', img: 'images/dolma.jpg' },
      { id: 'h3', name: 'Qızardılmış gürzə',          price: 5.80, desc: 'Ənənəvi Azərbaycan gürzəsi — içi ətlə doldurulmuş, qızardılmış, qatıqla.', img: 'images/dolma.jpg' }
    ]
  },
  kokteyl: {
    title: 'Alkoqollu Kokteyllər',
    items: [
      { id: 'k1', name: 'Savoy Daisy',       price: 12.00, desc: 'Qırmızı tropik kokteyl — limon dilimlənmiş, ananas yarpaqları ilə bəzənmiş. Seyrək, dürüst ləzzət.', img: 'images/cocktails.jpg' },
      { id: 'k2', name: 'Hawai Paradise',    price: 12.00, desc: 'Canlı mavi kokteyl — Havay tərzi tropik dadlar. Ananas yarpaqları ilə bəzənmiş, buz üzərindəki laylar.', img: 'images/cocktails.jpg' },
      { id: 'k3', name: 'Caribbean Sunset',  price: 13.00, desc: 'Açıq mavi köpüklü kokteyl — Karib dənizi günbatımını xatırladan rənglər. Ananas yarpaqları ilə bəzənmiş.', img: 'images/cocktails.jpg' },
      { id: 'k4', name: "Men's Paradise",    price: 11.00, desc: 'Kremalı qəhvə kokteyli — şokolad cips ilə bəzənmiş, kişilərə xas güclü dadlar.', img: 'images/cocktails.jpg' },
      { id: 'k5', name: 'Passion Fruit Feez',price: 12.00, desc: 'Sarı canlı kokteyl — marakuya dadı, portağal dilimlənmiş, buz üzərində təzə.', img: 'images/cocktails.jpg' },
      { id: 'k6', name: 'Black Heart',       price: 14.00, desc: 'Qaragilə ilə bəzənmiş qara elegant kokteyl — coupe fincanında, sirli gecə havası.', img: 'images/cocktails.jpg' }
    ]
  },
  soft: {
    title: 'Alkoqolsuz İçkilər',
    items: [
      { id: 'sf1', name: 'Limonata',           price: 4.50, desc: 'Ev hazırlı limonata — təzə limon suyu, nanə, şəkər, soyuq su.', img: 'images/cocktails.jpg' },
      { id: 'sf2', name: 'Çay (dəmlik)',       price: 3.00, desc: 'Ənənəvi Azərbaycan çayı, dəmlik ilə, armudu stəkanda.', img: 'images/cocktails.jpg' },
      { id: 'sf3', name: 'Espresso',           price: 3.50, desc: 'Güclü İtalyan espresso — qoyu qəhvəyi, kremalı.', img: 'images/cocktails.jpg' },
      { id: 'sf4', name: 'Kapuçino',           price: 4.50, desc: 'Espresso, buxarlanmış süd və qalın köpük — süt incəsənəti ilə.', img: 'images/cocktails.jpg' },
      { id: 'sf5', name: 'Latte',              price: 5.00, desc: 'Yumşaq espresso, çox süd, az köpük — sabah içkisi.', img: 'images/cocktails.jpg' },
      { id: 'sf6', name: 'Meyve suyu',         price: 4.00, desc: 'Təzə sıxılmış portağal, alma və ya ananas suyu — gündəlik seçim.', img: 'images/cocktails.jpg' },
      { id: 'sf7', name: 'Mineral su (0.5L)', price: 2.50, desc: 'Soyuq mineral su — qazlı və ya qazsız seçim.', img: 'images/cocktails.jpg' }
    ]
  }
};

const FAQ_DATA = [
  {
    q: 'Rezervasiya üçün əvvəlcədən nə qədər müraciət etməliyəm?',
    a: 'Ən azı 2-3 saat öncə rezervasiya etməyinizi tövsiyə edirik. Həftə sonu və bayram günləri üçün isə 1 gün əvvəl rezervasiya etməniz daha məqsədəuyğundur.'
  },
  {
    q: 'Rezervasiyamı necə ləğv edə bilərəm?',
    a: 'Rezervasiyanı ləğv etmək üçün bizimlə WhatsApp (+994 55 940 60 18) vasitəsilə əlaqə saxlayın. Ən azı 1 saat öncə xəbər versəniz kifayətdir.'
  },
  {
    q: 'Xüsusi günlər üçün (ad günü, nişan) xidmət göstərirsinizmi?',
    a: 'Bəli! Xüsusi günlər üçün xüsusi dekorasiya, tort sifariş, xüsusi menyu seçimləri təklif edirik. Ətraflı məlumat üçün bizimlə WhatsApp vasitəsilə əlaqə saxlayın.'
  },
  {
    q: 'Menyuda vegan/vegetarian seçimlər varmı?',
    a: 'Bəli, soyuq məzələrimizin böyük hissəsi (hummus, haydari, badımcan əzməsi, zeytun assorti) vegan dostudur. İçkilərimiz də çoxu vegan uyğundur.'
  },
  {
    q: 'Ödəniş hansı üsullarla həyata keçirilir?',
    a: 'Nağd pul, bank kartı (Visa, Mastercard) və ASAN Ödəniş qəbul edirik. Online ödəniş imkanı da mövcuddur.'
  },
  {
    q: 'Xidmət haqqı nə qədərdir?',
    a: 'Sifarişin ümumi məbləğinə 10% xidmət haqqı əlavə edilir. Bu rəqəm çek üzərində ayrıca göstərilir.'
  },
  {
    q: 'Uşaqlar üçün ayrıca menyu varmı?',
    a: 'Xüsusi uşaq menyusu yoxdur, lakin menyu seçimlərimizdən uşaqlar üçün uyğun olan yemək və içkilər seçilə bilər.'
  },
  {
    q: 'WiFi istifadə etmək mümkündürmü?',
    a: 'Bəli, bütün qonaqlarımız üçün pulsuz WiFi mövcuddur. Şifrəni yerindəcə xidmət personalından öyrənə bilərsiniz.'
  }
];

const VACANCY_DATA = [
  {
    id: 'v1',
    title: 'Barmen',
    badge: 'Açıq',
    type: 'Tam Ştat',
    shortDesc: 'Kokteyl hazırlama təcrübəsi olan yaradıcı barmen axtarılır.',
    fullDesc: 'Borani Lounge üçün enerjili, kreativ barmen axtarırıq. Lounge atmosferimizə uyğun olmalı, qonaqlarla ünsiyyəti sevməli.',
    requirements: [
      'Ən az 1 il barmen təcrübəsi',
      'Kokteyl hazırlama bacarıqları',
      'Yüksək ünsiyyət bacarıqları',
      'Xarici görünüşə diqqət',
      'Axşam/gecə şifti hazırlığı'
    ],
    conditions: 'Aylıq əmək haqqı + çaypulları. İş saatı: axşam 18:00 – 02:00. 5 günlük iş rejimi.'
  },
  {
    id: 'v2',
    title: 'Ofisiant',
    badge: 'Açıq',
    type: 'Tam Ştat',
    shortDesc: 'Mehribançıqsevər və enerjili ofisiantlar axtarılır.',
    fullDesc: 'Qonaqlara mükəmməl xidmət göstərəcək, sakit atmosfer qoruya biləcək ofisiantlar axtarırıq.',
    requirements: [
      'Azərbaycan dili – səlis',
      'Rus/İngilis dili – arzuolunan',
      'Xidmət sahəsində öncəki təcrübə üstünlük',
      'Nizamlı görünüş',
      'Müştəri yönümlü düşüncə'
    ],
    conditions: 'Minimum əmək haqqı + çaypulları. Həftəiçi/həftəsonu şift variantları.'
  },
  {
    id: 'v3',
    title: 'Kassa / Admin',
    badge: 'Açıq',
    type: 'Tam Ştat',
    shortDesc: 'Kassa əməliyyatları və müştəri xidmətləri üçün admin axtarılır.',
    fullDesc: 'Gündəlik kassa əməliyyatlarını aparmaq, rezervasiyaları idarə etmək və qonaqlarla ilk əlaqəni qurmaq üçün diqqətli, düzgün iş tərzi olan şəxs axtarılır.',
    requirements: [
      'Kompyuter bilikləri (MS Office, kassa proqramları)',
      'Hesab aparmaq bacarığı',
      'Nəzakətli danışıq tərzi',
      'Məsuliyyətli və dəqiq olmaq',
      'Qabaqcıl Azərbaycan dili'
    ],
    conditions: 'Rəqabətli əmək haqqı. Gündüz/axşam şift seçimi mümkündür.'
  },
  {
    id: 'v4',
    title: 'Aşpaz / Sous chef',
    badge: 'Açıq',
    type: 'Tam Ştat',
    shortDesc: 'Milli mətbəx məhsulları hazırlamaq üçün peşəkar aşpaz.',
    fullDesc: 'Menyu çeşidini hazırlamaq, yeni reseptlər yaratmaq, mətbəx təmizliyini qorumaq üçün yaradıcı aşpaz axtarılır.',
    requirements: [
      'Milli mətbəx — güclü biliklər',
      'Ən az 2 il peşəkar mətbəx təcrübəsi',
      'Sanitariya normalarına əməl',
      'Komandayla işləmək bacarığı',
      'Müvafiq sənəd (peşə şəhadətnaməsi üstünlük)'
    ],
    conditions: 'Rəqabətli əmək haqqı, yemək təminatı, stabil iş şəraiti.'
  }
];
