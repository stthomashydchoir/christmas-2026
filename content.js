/*
 * All programme text lives here. Edit this file only - no other file needs to change.
 *
 * Lyrics: separate stanzas with a blank line. Put a line containing only --- to start a new page.
 * Any lyrics left as "" are skipped, so the book never shows an empty page.
 */
window.PROGRAM = {
  church: "St. Thomas Mar Thoma Church, Hyderabad",
  title: "Christmas Carol Service",
  theme: "Dawn of Redemption",
  year: "2026",
  date: "Sunday, 20 December 2026",
  time: "6:30 PM",
  venue: "", // leave empty to hide
  backInvite: "Fellowship Dinner", // shows "Please join us for the …" on the back cover; empty hides it
  verse: {
    text: "Through the tender mercy of our God; whereby the dayspring from on high hath visited us.",
    ref: "Luke 1:78",
  },

  // `ref` links an item to its pages in the book (lyrics, liturgy, street play). `by` is optional.
  // Up to 12 items fit on one page; longer lists are split across two pages.
  order: [
    { item: "Silent Procession", by: "Choir and Clergy" },
    { item: "Opening Hymn – Vishwasikale Va!", ref: "openingHymn" },
    { item: "Kauma – The Adoration", ref: "kauma" },
    { item: "Opening Prayer", by: "Mr. Abraham Pappy (Vice President)" },
    { item: "Carol – Gloria in D major", ref: "carol1" },
    { item: "Welcome Address", by: "Mr. Gijo Mathew (Parish Secretary)" },
    { item: "1st Bible Reading – Isaiah 11:1-5", by: "Edavaka Mission" },
    { item: "Carol – Rakshayin Kayoppu", ref: "carol2" },
    { item: "Carol – Vellicheru muthukal minnum", ref: "carol3" },
    { item: "Presidential Address", by: "Rev. Dr. T. Johnson (Parish President)" },
    { item: "2nd Bible Reading – John 1:1-5", by: "Vincy Shaji" },
    { item: "Sevika Sangham Song – Pulkootil Pookaalam" },
    { item: "Senior Citizens Song – Shanta Rathri Sundara Rathri" },
    { item: "3rd Bible Reading – Luke 2:10-14", by: "Sneha Johnson" },
    { item: "Carol – Thaarangal Nirayaayi", ref: "carol4" },
    { item: "Carol – Carol of the Bells", ref: "carol5" },
    { item: "Street Play", by: "Sunday School", ref: "streetPlay" },
    { item: "Christmas Message", by: "Rev. Fr. Cyril Varghese (Vicar, St. Mary's Orthodox Syrian Church)" },
    { item: "Carol – Divi Nundi Bhuviki (Telugu)", ref: "carol6" },
    { item: "Offertory – Kraisthavare Vandanaykunarin", ref: "offertory" },
    { item: "Young Families Song – Masiha aaya hai" },
    { item: "Carol – Rakillikal kooki melle", ref: "carol7" },
    { item: "Carol – O thou that tellest", ref: "carol8" },
    { item: "Santa Claus", by: "D2D Carol Team" },
    { item: "Vote of Thanks", by: "Mr. Joel Varghese Jacob (Choir Master)" },
    { item: "Silent Night", by: "Choir", ref: "silentNight" },
    { item: "Prayer and Benediction", by: "Clergy" },
    { item: "Christmas Wish – Feliz Navidad", by: "Choir", ref: "felizNavidad" },
  ],

  // P = Priest, C = Congregation. Each inner array is one page.
  kauma: {
    title: "Kauma",
    subtitle: "The Adoration",
    pages: [
      [
        ["P", "Pithaavinum Puthranum Parishuddha Roohaykkum sthuthi."],
        ["C", "Aadhimuthal ennannekkum thanne. Amen."],
        ["P", "Aakashavum Bhoomiyum thante mahathwam kondu niranjirikkunna belavaanaaya Daivam Thampuraan Parishudhan, Parishudhan, Parishudhan. Unnathangalil sthuthi."],
        ["C", "Karthaavinte Thirunaamathil vannavanum varuvaan irikkunnavanum vaazhthappettavan aakunnu. Unnathangalil sthuthi."],
      ],
      [
        ["P", "Daivame, nee Parishudhan aakunnu."],
        ["C", "Belavaane, nee Parishudhan aakunnu."],
        ["P", "Maranam illaathavane, nee Parishudhan aakunnu."],
        ["C", "Njangalkkuvendi krooshikkappetta Mishiha Thampuraane, njangalodu karuna cheyyename."],
      ],
      [
        ["P", "Njangalude Karthaave, njangalodu karuna cheyyename."],
        ["C", "Njangalude Karthaave, kripa thonni njangalodu karuna cheyyename."],
        ["P", "Njangalude Karthaave, njangalude namaskaaravum shushrooshayum kaikondu njangalodu karuna cheyyename."],
        ["C", "Daivame, ninakku sthuthi."],
        ["P", "Srishtaave, ninakku sthuthi."],
        ["C", "Paapikalaaya adiyaarodu kripa cheyyunna Mishiha Raajaave, ninakku sthuthi. Barekmaar."],
      ],
      [
        ["P", "Swargasthanaaya njangalude Pithaave…"],
        ["C", "Ninte naamam parishudham aakappedename. Ninte raajyam varename. Ninte ishtam swargathile pole bhoomiyilum aakename. Njangalkku aavashyamulla aahaaram innum njangalkku tharename. Njangalude kadakkaarodu njangal kshemichirikkunnathupole njangalude kadangalum doshangalum njangalodum kshemikkename. Njangale pareekshayilekku praveshippikkaathe, njangale dushtanil ninnu rakshichu kollename. Ennu kondennal raajyavum shakthiyum mahathwavum ennekkum ninakkullathu aakunnu. Amen."],
      ],
    ],
  },

  lyrics: {
    openingHymn: { title: "Vishwasikale Va!", lyrics: "" },
    carol1: {
      title: "",
      lyrics: `
Gloria, Gloria
Gloria, Gloria
In excelsis Deo
In excelsis Deo
Gloria, Gloria
Gloria, Gloria,
In excelsis Deo
Gloria, Gloria in excelsis Deo
Gloria in excelsis
Gloria in excelsis Deo
Gloria in excelsis Deo
In excelsis (In excelsis)

Gloria in excelsis Deo!`,
    },
    carol2: {
      title: "",
      lyrics: `
Paaduvaanaayi pa da pa da pa ma ga ri
Paaduvaanaayi, ullham thingunney
Sthothraswarangal than paathe arpikuvan
Naavil gaanangalaal Sthuthikal cholleeduvan
Lokathin jwaalayaaya Komalaroopathinaayi
Snehathi moorthibhaavam ayavathaarathinaayi
Rakshayin Kayoppinaayi, Naadha Ninakku sthuthi

Paaduvaanaayi pa da pa da pa ma ga ri
Paaduvaanaayi, ullham thingunney
Sthothraswarangal than paathe arpikuvan
Naavil gaanangalaal Sthuthikal cholleeduvan
Neethikaayi kopagniyaayi
Erinja menikaayi
Vaanam vittirangi vanna Nisthulya snehathinaayi
Rakshayin Kayoppinaayi, Naadha Ninakku sthuthi`,
    },
    carol3: {
      title: "",
      lyrics: `
Velli Cherumuthukal Minnum
Maanathoru Pon Thaaram
Raajar Thirumedayilaake
Albhuthamoru Kaazhchayathaai ×2

Evido Evido
Rajavin Jananam
Adayaalam Thaaram
Chollum Thirujananam

Vinnil Van Dhoothaganam
Idayarkkoru Vaarthayumaai
Ningalkkoru Rakshakan Ee
Pulkkoottil Jaathanaai ×2

Pokaam Pokaam
Bethalahemil
Pulkkoottil Urangum
Rajave Kaanaan

---
Vaagdhatham Niravaayi
Dhaveedhin Vamshajanaai
Lokathin Rakshakaninnee
Kanyakayil Uruvaayi ×2

Cheraam Cheraam
Aniyaniyaayi
Lokathin Raajaave
Onnaai Varavelkkaam`,
    },
    carol4: {
      title: "",
      lyrics: `
Thaarangal Niranirayaai, Dhoothaganam Paadukayaai
Malokar Kandoru Swapnam Poorthiyaai
Vedhangal Chollum Mishihaa Jaathanaai

Odi Aattidayar Paattumaai
Vannu Chaareyonnu Ninnidaan
Kaanaan Moovaraam Raajaakkal
Vannu Ponnum Moorumaai ×2

Hallelooyyaa …

Vedham Chollum Sneham Nalkaan
Mannil Pirannu Dhevan ×2

Aarthidaam Aadidaam
Paadidaam Ee Dhinam
Nalkidaam Chernnidaam
Poyidaam Avanaai
Devan Vannithaa Ini Avanaai Paadidaam
Onnaai Chernnidaam Iniyennum Orumayaay ×2

---
Aarkkum Chollaan Enthum Parayaan
Bhoovil Pirannu Dhevan ×2

Theerthidaam Bhoomiyil
Swarggamaam Naadhavum
Karuthalin Karmmavum
Jeevithe Kaattuvaan
Chollaam Naavinaal Uyirekum Karthanaay
Hrudhayam Nalkidaam Jeevitha Gaadhayumaay`,
    },
    carol5: {
      title: "",
      lyrics: `
Hark! How the bells
Sweet silver bells
All seem to say, "Throw cares away."
Christmas is here bringing good cheer,
To young and old, meek and the bold
Ding, dong, ding, dong, that is their song,
With joyful ring, all carolling.

One seems to hear words of good cheer
From ev'rywhere, filling the air.
Oh, how they pound, raising the sound,
O'er hill and dale, telling their tale
Gaily they ring while people sing
Songs of good cheer. Christmas is here!

Merry, Merry, Merry
Merry Christmas
Merry, Merry, Merry
Merry Christmas
On, on they send, on without end,
Their joyful tone to ev'ry home

Ding dong Ding dong`,
    },
    carol6: {
      title: "",
      lyrics: `
Divi Nundi Bhuviki Raaraajugaa
Bethlehemu Puramuku Ethenchenu (2)
Graamamanthaa Chirunavvulolike
Pattanamanthaa Panduga Chese (2)
Sarva Lokamu Sambaramaaye (2)
Aascharyakarudu Hallelooya
Aalochanakartha Hallelooya
Balamaina Devudu Hallelooya
Nithyudagu Thandri Hallelooya
Samaadhaanakartha Hallelooya

---
Gollalu Gnaanulu Paravashulai
Bangaaram Saambraani Bolamunu (2)
Saashtaangapadi Thama Hrudayamulan
Prabhuvuku Kaanukalarpinchiri
Manamu Koodaa Aarpinchedam
Prabhuvu Naamamu Gahanaparichedam
Manamu Koodaa Saashtaangapaduchu
Paravashinchuchu Paadedamu ||Aascharyakarudu||

Paapamu Shaapamu Baapaganu
Vedhana Shodhana Theerchaganu (2)
Parishuddhudu Janminchenani
Ihamuna Paramuna Koniyaadedamu
Manamu Koodaa Koniyaadedam
Prabhuvu Naamamu Ghanaparachedam
Manamu Koodaa Hosannayanuchu
Karamuletthi Paadedamu ||Aascharyakarudu|| ||Graamamanthaa||`,
    },
    carol7: {
      title: "",
      lyrics: `
Rakkilikal Kooki Melle
Modhaganamuyarthunnu
Vaanamathil Tharakalil
Kaalchilamboli Kelkkunnu
Rakilikal Kooki Melle
Modha Ganamuyarthunnu
Jaathan Cheithoru Daiva Rajane
Vazhthipaadunnu
Ha Paadunnu
Ha Paadunnu

---
Yerushalemin Adhipanayon
Kurishilavan Baliyanachu
Lokathinnude Paapangale Neekki ×2
Lokeshan Jaathanaai
Ee Loka Jaathanaai
Pulkoottil Jathanaai ×2

Swarlokathin Raajanayon
Meri Suthanayi Janichu
Ezhakalil Paapangale Neekki ×2
Lokheshan Jaathanaai
Ee Loka Jaathanaai
Pulkoottil Jathanaai ×2`,
    },
    carol8: {
      title: "",
      lyrics: `
O thou that tellest good tidings to Zion
Get thee up into the high mountain
O thou that tellest good tidings to Zion
Get thee up into the high mountain
Get thee up into the high mountain
O thou that tellest good tidings to Jerusalem
Lift up, thy voice, with strength
Lift it up, be not afraid
Say unto the cities of Judah
Say unto the cities of Judah
Behold your God
Behold your God
Say unto the cities of Judah
Behold your God
Behold your God
Behold your God
---
O thou that tellest good tidings to Zion
Arise, shine, for thy light is come
Arise, arise
Arise, shine, for thy light is come
And the glory of the Lord
The glory of the Lord
Is risen, Is risen
Upon thee Is risen
Is risen upon thee
The glory
The glory
The glory of the Lord
Is risen upon thee`,
    },
    offertory: { title: "", lyrics: "" },
    felizNavidad: { title: "", lyrics: "" },
    silentNight: {
      title: "Silent Night",
      lyrics: `
Silent night, holy night,
All is calm, all is bright
Round yon Virgin Mother and Child.
Holy Infant so tender and mild,
Sleep in heavenly peace,
Sleep in heavenly peace.

Silent night, holy night!
Shepherds quake at the sight;
Glories stream from heaven afar,
Heavenly hosts sing Alleluia!
Christ the Saviour is born,
Christ the Saviour is born!

Silent night, holy night,
Son of God, love's pure light;
Radiant beams from Thy holy face
With the dawn of redeeming grace,
Jesus, Lord, at Thy birth,
Jesus, Lord, at Thy birth.`,
    },
  },

  // Shown on the Achens page (header button), not in the book.
  achens: [
    {
      name: "Rev. Dr. T. Johnson",
      role: "Parish President · Presidential Address",
      // Put the photo in assets/ (e.g. assets/achen-1.jpg) and set its path here. Empty shows a placeholder.
      photo: "",
      bio: "", // Brief description (plain text; blank lines start a new paragraph)
    },
    {
      name: "Rev. Fr. Cyril Varghese",
      role: "Vicar, St. Mary's Orthodox Syrian Church · Christmas Message",
      // Put the photo in assets/ (e.g. assets/achen-2.jpg) and set its path here. Empty shows a placeholder.
      photo: "",
      bio: "", // Brief description (plain text; blank lines start a new paragraph)
    },
  ],

  // Shown on the Credits page (header button), not in the book. Add, remove or rename freely.
  credits: {
    // Put the photo in assets/ (e.g. assets/choir.jpg) and set its path here. Empty shows a placeholder.
    photo: "",
    photoCaption: "St. Thomas Mar Thoma Church Choir",
    sections: [
      {
        title: "Choir",
        groups: [
          { role: "Choir Master", names: ["Joel Jacob"] },
          { role: "Asst. Choir Master", names: ["Fen Ninan"] },
          { role: "Choir Secretary", names: ["Aaron Abraham"] },
          { role: "Choir Treasurer", names: ["Shorne Mathew"] },
          { role: "Conductors", names: ["Ashley", "Nigel", "Johnson"] },
          { role: "Soprano Solo", names: ["Preethi Anna Baby"] },
          { role: "Soprano", names: ["Anie", "Priya Johnson", "Josna", "Josmi", "Reanna", "Liana", "Preethi", "Shruthi", "Mercy", "Hima", "Johana", "Miriam"] },
          { role: "Alto", names: ["Simmy", "Suma", "Susan"] },
          { role: "Tenor", names: ["Reny", "Ashly", "Abner", "Joel Philip"] },
          { role: "Bass", names: ["Adersh", "Nigel", "Fen Ninan", "Joel Jacob", "Nathan", "Rishon", "Reji", "Allen", "Alexis"] },
        ],
      },
      {
        title: "Instruments",
        groups: [
          { role: "Orchestration", names: ["Alexis Jacob"] },
          { role: "Keyboard", names: ["Alexis", "Nathan"] },
          { role: "Violin", names: ["Liana"] },
          { role: "Guitars", names: ["Fen Ninan", "Nigel"] },
        ],
      },
      {
        title: "Media",
        groups: [
          { role: "Audio, Video and Live", names: ["Shaji and Family"] },
          { role: "Sound", names: ["Billy (Grace Audio)"] },
          { role: "Website & Design", names: ["Joel Mathew Philip", "Sasha"] },
        ],
      },
      {
        title: "Compering",
        groups: [{ role: "", names: ["John Abraham", "Anjili", "Neha"] }],
      },
    ],
  },

  // Each inner array is one page of songs.
  streetPlay: {
    title: "Street Play Songs",
    by: "Sunday School",
    pages: [
      [
        {
          song: 1,
          cue: "Unni Yeshu pirannu",
          lyrics: `Alle ello alle ello Kristhu devan Bethlehemil
Pul thozhathil martyanaayi vannu piranne hoyi
Vannu piranne
Vaalu vetti thokku neeti naadu bharikkum
Herodavinnu naatil aayi Kristhu janniche hoyi
Kristhu janniche`,
        },
        {
          song: 2,
          cue: "Mary–Gabriel scene · Mary kneels down",
          lyrics: `Nin ishtam deva aayidatte
Njan oo manh paathram nin karathil
Nin paadathil njan kaathirikkum
Nin ishtampol nee maatukenne`,
        },
      ],
      [
        {
          song: 3,
          cue: "Shepherds and Gabriel come on stage",
          lyrics: `Aattidayar raathri kaale kootamayi paarkave
Daiva doothan vann irangi divya shobayode
Inne bhoomau ningalkkaayi Kristhuvaam rakshitha
Bethlehemil jaathanaayi chinnam athinn itha`,
        },
        {
          song: 4,
          cue: "Vidhuvaanmaarum Yeshuvinte jananam arinju · Wise Men",
          lyrics: `Vidhuvaan maarum thaara kandu njetti unhamnu
Shishuvinne kaanhmathinaayi
Aavar ponnu muuru kunthirukkum kaiyil enthiye
Yaathrayum thudangi vegam`,
        },
      ],
      [
        {
          song: 5,
          cue: "Pulkootil ethi · Manger scene",
          lyrics: `Nararodathi sneham poondu
Paaridam thannil vanneshu
Naranaayi avatharam cheiythu
Naariyin Soonuvai – Jayamaai
Deva kumaran aayi raaja kumaran aayi
Bethelehemin goshaale neethi sampoorthiyaai
Varuvaan

Nara rakshakan aayi innu Yeshu
Ningalkkaayi pulkootil vannu
Naranaayi avathaaram cheiythu
Pokuveen kanhuveen vegam aho
Jeernam aayi ulhoru aada purnam allathe choodi
Maatin thozhath athil kaanhaam
Kaanhmaanaayi poyi kumbiduka`,
        },
      ],
      [
        {
          song: 6,
          cue: "Herod says “konnu kalayuvin”",
          lyrics: `Ramayil vilaapa laapam hantha kellkunnu
Omana kunjungalle hanicheedunaho
Rahelum karnjyum makkalle ninanchaho
Mohiniaayi kabaridathilleku pokunnu`,
        },
      ],
    ],
  },
};
