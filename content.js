/*
 * All programme text lives here. Edit this file only - no other file needs to change.
 *
 * Lyrics: separate stanzas with a blank line. Put a line containing only --- to start a new page.
 * Any lyrics left as "" are skipped, so the book never shows an empty page.
 */
window.PROGRAM = {
  church: "Hyderabad St. Thomas Mar Thoma Church",
  title: "Christmas Carol Service",
  theme: "Dawn of Redemption",
  year: "2026",
  date: "Sunday, 20th December 2026",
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
    { item: "Opening Prayer", by: "Mr. Abraham Pappy" },
    { item: "Carol – Gloria in D major", by: "Parish Choir", ref: "carol1" },
    { item: "Welcome Address", by: "Mr. Gijo Mathew" },
    { item: "1st Bible Reading – Isaiah 11:1-5", by: "Edavaka Mission" },
    { item: "Carol – Rakshayin Kayoppu", by: "Parish Choir", ref: "carol2" },
    { item: "Carol – Vellicheru muthukal minnum", by: "Parish Choir", ref: "carol3" },
    { item: "Presidential Address", by: "Rev. Dr. T. Johnson" },
    { item: "2nd Bible Reading – John 1:1-5", by: "Mrs. Vincy Shaji" },
    { item: "Carol – Pulkootil Pookaalam", by: "Sevika Sangham", ref: "pulkootilPookaalam" },
    { item: "Carol – Shanta Rathri Sundara Rathri", by: "Senior Citizens", ref: "shantaRathri" },
    { item: "3rd Bible Reading – Luke 2:10-14", by: "Ms. Sneha Johnson" },
    { item: "Carol – Thaarangal Nirayaayi", by: "Parish Choir", ref: "carol4" },
    { item: "Carol – Carol of the Bells", by: "Parish Choir", ref: "carol5" },
    { item: "Street Play", by: "Sunday School", ref: "streetPlay" },
    { item: "Christmas Message", by: "Rev. Fr. Cyril Varghese" },
    { item: "Carol – Divi Nundi Bhuviki (Telugu)", by: "Parish Choir", ref: "carol6" },
    { item: "Offertory – Kraisthavare Vandanaykunarin", ref: "offertory" },
    { item: "Carol – Masiha aaya hai", by: "Young Families", ref: "masihaAayaHai" },
    { item: "Carol – Rakillikal kooki melle", by: "Parish Choir", ref: "carol7" },
    { item: "Carol – O thou that tellest", by: "Parish Choir", ref: "carol8" },
    { item: "Santa Claus", by: "D2D Carol Team" },
    { item: "Vote of Thanks", by: "Mr. Joel Varghese Jacob" },
    { item: "Silent Night", by: "Parish Choir", ref: "silentNight" },
    { item: "Prayer and Benediction", by: "Clergy" },
    { item: "Christmas Wish – Feliz Navidad", by: "Parish Choir", ref: "felizNavidad" },
  ],

  // P = Priest, C = Congregation. Each inner array is one page.
  kauma: {
    title: "Kauma",
    subtitle: "The Adoration",
    pages: [
      [
        ["P", "Glory be to the Father, the Son and the Holy Spirit."],
        ["C", "As it was in the beginning is now and ever shall be forever. Amen."],
        ["P", "Holy, Holy, Holy Lord God of Power and Might. Heaven and earth are full of Your glory. Hosanna in the Highest."],
        ["C", "Blessed is He who has come and is to come again in the name of the Lord. Hosanna in the highest."],
      ],
      [
        ["P", "Holy art Thou O God."],
        ["C", "Holy art Thou, Almighty Lord."],
        ["P", "Holy art Thou Immortal Lord."],
        ["C", "O Lord, the Messiah, who was crucified (+) for us, have mercy on us."],
      ],
      [
        ["P", "Lord, have mercy on us."],
        ["C", "Lord, have compassion and mercy on us."],
        ["P", "Lord, accept our prayers and worship and have mercy upon us."],
        ["C", "Glory be to You, O God."],
        ["P", "Glory be to You, Creator of all."],
        ["C", "Glory to You, O King, the Messiah, for You have compassion on Your sinful servants. Bless us O Lord."],
      ],
      [
        ["P", "Our Father in heaven… (Lord’s Prayer)"],
        ["C", "Hallowed be Your name. May Your Kingdom come. May Your will be done on earth as it is in heaven. Give us this day our daily bread. Forgive our sins as we forgive those who sin against us. Do not bring us to the time of trial, but deliver us from the evil one. For the Kingdom, the power, and the glory are Yours now and forever. Amen."],
      ],
    ],
  },

  lyrics: {
    openingHymn: {
      title: "Vishwasikale Va!",
      lyrics: `
Vishwasikale Vaa
Thushta Maanasarai
Vanniduka Vaa, Ningal
Bethlahemil
Vaa Vannu Kaanmin
Thrivishtapa Raajan

Ha Vegam Vannu Paadin
Ha Vegam Vannu Vazhthin
Vaa Vegam Vannu Vaazhthin
Karthave
---
Devadi Ma Devan
Shree Yeshu Karthaavu
Ee Loke Vannudichu
Kanyakayil
Rajaadhi Raajan
Srushtiyalla Jaathan

Ee Bhoomiyil Jaathan
Prabha Erum Raajan
Eesho Thampuranu
Sthothram Paadin
Paril Ullore
Vandanam Karettin

Malakhamarodu
Melam Koodi Paadin
Swarlokha Nivasikale Paadin
Mahonnathathil Daivathinu Sthothram`,
    },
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
    pulkootilPookaalam: {
      title: "Pulkootil Pookaalam",
      lyrics: `
Doore doore dooreya vaanil
Thaarakam kanthurannu
Mele raavil venprabhayode
Gaayakar aagatharaay
Ha ha ha ha hallelujah
Ha ga ha ha hallelujah
Haa le luuu ya

Sehathin sunuvaay naadhan
paaride vannu pirannu
poo paithalin punchiriyil
sneham poothulanju

Onnaamanaay namme maattaan
Randaam aadam vannu pirannu
Bethlaheil pulkkudathil
Daivam boojathanaay`,
    },
    shantaRathri: {
      title: "Shaantha Raathri, Sundhara Raathri",
      lyrics: `
Shaantha Raathri, Sundhara Raathri
Thaaram Theliyum Raathri
Dheva Geetham, Muzhangum Raathri
Daiva Soonuvin Raathri

Raathri Shobhitha Raathriyil
Lokam Urangum Velayil
Aadukal Maadukal Goshaalayil
Modhamode Thala Vanangi
Gabriyelin Vaarthayinnu
Sathyamaakum raathriyil..

Loka Jeevitha Paathayil
Thaaram Udhikkum Veedhiyil
Dhikkukal Thedi Vannidunnu
Njanikalaam Moovaravar
Ponnu Moor Kunthirikkam
Kaazhchaveikkum Raathriyil`,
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

---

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
    offertory: {
      title: "",
      lyrics: `
Christhavarae, vandanekkunarin
Kristhu kannyajaatham cheytha naalil
Bhaagyoadaye athbhuthamee sneham
Agocharamallo ithin marmmam
Vaane doothanmaar padi ithaadyam
Manushyavathaaram ghoashichivar

Kaaval kaakkum idayarum kaettu
Daivadootha swaram, bhayam vaenda
Nalla varttha kondu varunu njan
Ellavarkkumulloaru rakshakan
Innu janichu daiva vaagdattham
Onnupolum pizhaykka nishchayam

Doothaganam akasham muzhakki
Geetham paadi aartthu unnathatthil
Daivatthinu mahathwam bhoomiyil
Daivaprasadamullorkku saamam
Veendeduppin sneham doothanmaarkkum
Pandae ashcharyam geethavumathu
---
Aattidayar oadi Bethlaeminu
Kuttiyaai pultthozhutthil kandavar
Rakshakane ammayodu koode
Sookshmam dootha vaakyam ennarinju
Saakshichengum athbhutha kaazhchaye
Ghoshichoraadyam Yeshuve ivar

Christmas modam aattidayareppol
Prasthaavikkaam sthothra swaratthode
Nashtam theerkkum ee shishuvine naam
Thotti thottu kroosholam noakki kaan
Nishtayode pinchelka krupayaal
Nashta swargam veendum praapippolam

Geetham paadam rakshayin moadatthaal
Doothar madhye nilkkaam jayam kondu
Innu pirannavante mahathwam
Minnunnundallo nammude chuttum
Nithyam paadum rakshapettoar sthuthi
Nithyanaam swargeeya rajavinu`,
    },
    masihaAayaHai: {
      title: "Masiha Aaya Hai",
      lyrics: `
Masiha aaya hai
Jag me khushiyaa laaya hai
Saare jahaan me aaj
Ye paigaam aaya hai (2)
Masiha aaya hai jag mein khushiyaa laya hai

Bibi mariyam usey sulaane
Meethi lori gaati hai
Bade pyaar se usey sulaane
Kaandho pe sehlaati hai (2)
Masih ka raaj aaya hai
Taare ne batlaya hai (2)
Kyaa ?
---
Thokar maaro soot boot ko
Pehle dil ko saaf karo
Jo bhi hoga dushman apna
Pehle usko maaf karo (2)
Masih ka raaj aaya hai
Taare ne batlaya hai (2)
Kyaa ?

Nammude santhoshathal yeshuvin piravi lokam ariyatte
Oro veettilum hridayangalilum unniyeshu janikkyatte
Masih ka raaj aaya hai
Taare ne batlaya hai (2)
Kyaa ?`,
    },
    felizNavidad: {
      title: "Feliz Navidad",
      lyrics: `
Feliz Navidad
Feliz Navidad
Feliz Navidad
Próspero año y felicidad

I wanna wish you a merry Christmas
I wanna wish you a merry Christmas
I wanna wish you a merry Christmas
From the bottom of my heart`,
    },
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
---
Silent night, holy night,
Son of God, love's pure light;
Radiant beams from Thy holy face
With the dawn of redeeming grace,
Jesus, Lord, at Thy birth,
Jesus, Lord, at Thy birth.

Silent Night! Holy Night!
Wondrous star, lend thy light;
With the angels let us sing
Alleluia to our King:
“Christ the Saviour is born!
Christ the Saviour is born.”`,
    },
  },

  // Shown on the Achens page (header button), not in the book.
  achens: [
    {
      name: "Rev. Dr. T. Johnson",
      role: "Parish President · Presidential Address",
      // Put the photo in assets/ (e.g. assets/achen-1.jpg) and set its path here. Empty shows a placeholder.
      photo: "assets/achen-johnson.jpg",
      bio: `Christmas Greetings

Christmas reminds us that God’s greatest gift to humanity is His Son, Jesus Christ. The birth of Christ brings hope to the hopeless, light to those in darkness, and peace to a troubled world. As we celebrate His coming through carols and fellowship, may we also become messengers of His love and bearers of His light. May the joy of Christmas renew our faith, strengthen our relationships, and inspire us to share His love with everyone.`, // Brief description (plain text; blank lines start a new paragraph)
    },
    {
      name: "Rev. Fr. Cyril Varghese",
      role: "Vicar, St. Mary's Orthodox Syrian Church · Christmas Message",
      // Put the photo in assets/ (e.g. assets/achen-2.jpg) and set its path here. Empty shows a placeholder.
      photo: "assets/achen-cyril.jpeg",
      bio: "", // Brief description (plain text; blank lines start a new paragraph)
    },
  ],

  // Shown on the Credits page (header button), not in the book. Add, remove or rename freely.
  credits: {
    // Put the photo in assets/ (e.g. assets/choir.jpg) and set its path here. Empty shows a placeholder.
    photo: "assets/choir.jpg",
    photoCaption: "St. Thomas Mar Thoma Church Choir",
    sections: [
      {
        title: "Choir",
        groups: [
          { role: "Choir Master", names: ["Joel Jacob"] },
          { role: "Asst. Choir Master", names: ["Fen Ninan"] },
          { role: "Choir Secretary", names: ["Aaron T. Abraham"] },
          { role: "Choir Treasurer", names: ["Shorne Mathew John"] },
          { role: "Conductors", names: ["Joel Jacob", "Ashly George Varghese", "Nigel Ebby Varghese", "Johnson P."] },
          { role: "Soprano Solo", names: ["Preethi Anna Baby"] },
          { role: "Soprano", names: ["Anie Thomas", "Priya Johnson", "Josna K J", "Josmi K J", "Reanna Ann Abraham", "Liana Elsa Blesson", "Preethi Anna Baby", "Shruthi Maryam Baby", "Mercy S Philip", "Hima Mariam David", "Johanna Shinu"] },
          { role: "Alto", names: ["Simmy George", "Suma Fen", "Susan Thomas"] },
          { role: "Tenor", names: ["Reny Mathew", "Ashly George Varghese", "Abner Ninan Fen", "Abel Abraham", "Joel Mathew Philip"] },
          { role: "Bass", names: ["Adersh George Raju", "Nigel Ebby Varghese", "Fen Ninan", "Joel Jacob", "Nathan Mathew", "Rishon Abraham", "Allan Thomas", "Alexis Jacob Thomas", "Joseph KV"] },
        ],
      },
      {
        title: "Instruments",
        groups: [
          { role: "Orchestration", names: ["Alexis Jacob Thomas"] },
          { role: "Keyboard", names: ["Alexis Jacob Thomas", "Nathan Mathew"] },
          { role: "Violin", names: ["Liana Elsa Blesson", "Joel Jacob"] },
          { role: "Guitars", names: ["Fen Ninan", "Nigel Ebby Varghese"] },
        ],
      },
      {
        title: "Media",
        groups: [
          { role: "Audio, Video and Live", names: ["Shaji C Mathew", "Joel Shaji Mathew", "Aaron Shaji Mathew"] },
          { role: "Sound", names: ["Billy (Grace Audio)"] },
          { role: "Website", names: ["Joel Mathew Philip"] },
          { role: "Design", names: ["Sasha Cherian"] },
        ],
      },
      {
        title: "Compering",
        groups: [{ role: "", names: ["John Abraham", "Anjli Varghese", "Neha Mathew"] }],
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
