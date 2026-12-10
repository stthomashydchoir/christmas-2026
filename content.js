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
  verse: {
    text: "Through the tender mercy of our God; whereby the dayspring from on high hath visited us.",
    ref: "Luke 1:78",
  },

  // `ref` links an item to its pages in the book (lyrics, liturgy, street play).
  order: [
    { item: "Silent Procession", by: "Choir" },
    { item: "Opening Hymn – Vishwasikale Va!", by: "Choir", ref: "openingHymn" },
    { item: "Kauma – The Adoration", by: "Clergy", ref: "kauma" },
    { item: "Carol 1", by: "Choir", ref: "carol1" },
    { item: "Opening Prayer", by: "Parish Vice-President" },
    { item: "Welcome Address", by: "Parish Secretary" },
    { item: "1st Bible Reading", by: "Sunday School" },
    { item: "Carol 2", by: "Choir", ref: "carol2" },
    { item: "Carol 3", by: "Choir", ref: "carol3" },
    { item: "Presidential Address", by: "Parish President" },
    { item: "2nd Bible Reading", by: "Sevika Sangham" },
    { item: "Programme", by: "Sevika Sangham" },
    { item: "Carol 4", by: "Choir", ref: "carol4" },
    { item: "Carol 5", by: "Choir", ref: "carol5" },
    { item: "Programme", by: "Senior Citizens" },
    { item: "3rd Bible Reading", by: "Edavaka Mission" },
    { item: "Programme", by: "Yuvajana Sakhyam" },
    { item: "Christmas Message", by: "Chief Guest" },
    { item: "Carol 6", by: "Choir", ref: "carol6" },
    { item: "Offertory", by: "Choir" },
    { item: "Programme – Street Play", by: "Sunday School", ref: "streetPlay" },
    { item: "Carol 7", by: "Choir", ref: "carol7" },
    { item: "Carol 8", by: "Choir", ref: "carol8" },
    { item: "Santa Claus", by: "D2D Carol Team" },
    { item: "Vote of Thanks", by: "Choir Master" },
    { item: "Silent Night", by: "Choir", ref: "silentNight" },
    { item: "Prayer & Benediction – Achen", by: "Clergy" },
    { item: "Christmas Wish – Feliz Navidad", by: "Choir", ref: "felizNavidad" },
    { item: "Fellowship Dinner", by: "Executive Committee" },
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
    carol1: { title: "", lyrics: "" },
    carol2: { title: "", lyrics: "" },
    carol3: { title: "", lyrics: "" },
    carol4: { title: "", lyrics: "" },
    carol5: { title: "", lyrics: "" },
    carol6: { title: "", lyrics: "" },
    carol7: { title: "", lyrics: "" },
    carol8: { title: "", lyrics: "" },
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
    felizNavidad: { title: "Feliz Navidad", lyrics: "" },
  },

  // Credits pages near the end of the book. Add, remove or rename freely.
  choir: {
    title: "The Choir",
    voices: [
      { part: "Soprano", names: ["Anie", "Priya Johnson", "Josna", "Josmi", "Reanna", "Liana", "Preethi", "Shruthi", "Mercy", "Hima", "Johana", "Miriam"] },
      { part: "Alto", names: ["Simmy", "Suma", "Susan"] },
      { part: "Tenor", names: ["Reny", "Ashly", "Abner", "Joel Philip"] },
      { part: "Bass", names: ["Adersh", "Nigel", "Fen Ninan", "Joel Jacob", "Nathan", "Rishon", "Reji", "Allen", "Alexis"] },
    ],
    rolesTitle: "Music & Leadership",
    roles: [
      { role: "Choir Master", names: ["Joel Jacob"] },
      { role: "Conductors", names: ["Ashley", "Nigel"] },
      { role: "Orchestration", names: ["Alexis"] },
      { role: "Keyboard", names: ["Alexis", "Nathan"] },
      { role: "Violin", names: ["Liana"] },
      { role: "Guitar", names: ["Fen Ninan"] },
      { role: "Bass Guitar", names: ["Nigel"] },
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
