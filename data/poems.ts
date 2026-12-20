/**
 * ─────────────────────────────────────────────────────────────
 *  KAVITHAIGAL — 10 original Tanglish poems, written for her.
 * ─────────────────────────────────────────────────────────────
 *  Edit freely:
 *   • title  → shown in script font above the poem
 *   • theme  → small English label
 *   • lines  → each string is typed out one by one
 *   • emoji  → decoration on the selector chip
 *  You can add or remove poems; the section adapts automatically.
 */
export type Poem = {
  title: string;
  theme: string;
  emoji: string;
  lines: string[];
};

export const poems: Poem[] = [
  {
    title: "Un Sirippu",
    theme: "Her Beautiful Smile",
    emoji: "🌸",
    lines: [
      "Un sirippu oru chinna mazhai thuli maadhiri...",
      "Adhu vizhundha idathula ellam pookkal pookudhu.",
      "Naan romba sogamaa irundha naal kooda,",
      "Nee oru thadava siricha podhum —",
      "En vaanam muzhusum vaanavil aagidum. 🌈",
    ],
  },
  {
    title: "Un Kangal",
    theme: "Her Eyes",
    emoji: "✨",
    lines: [
      "Un kangalukkulla oru amaidhiyaana kadal irukku,",
      "Adhula moozhgi poga dhaan naan dhinamum aasai padren.",
      "Vaarthaiye illaama nee paakura andha oru paarvai,",
      "Aayiram kavidhaigal sollidum enakku...",
      "Naan kathukitta mudhal mozhi — un kangal dhaan. 💗",
    ],
  },
  {
    title: "Nee Pakkathula",
    theme: "Her Presence",
    emoji: "🫶",
    lines: [
      "Nee pakkathula irundha, nerame theriyaadhu,",
      "Nee illaadha oru nimisham, oru yugam maadhiri neelum.",
      "Un kural ketta podhe en manasu amaidhiyaagum,",
      "Un kaiya pidicha podhe en bayam ellam karainjidum.",
      "Nee irukkura idam dhaan, en veedu. 🏡",
    ],
  },
  {
    title: "Nee Romba Special",
    theme: "How Special She Is",
    emoji: "👑",
    lines: [
      "Indha ulagathula kodi kodi per irukkalaam,",
      "Aana en idhayam therinjedutha ore peyar — nee dhaan.",
      "Kadavul ellarukkum oru varam kudupaaraam,",
      "Enakku avar kudutha andha varam... nee.",
      "Adhanaala dhaan dhinamum avarukku nandri solren. 💗",
    ],
  },
  {
    title: "Un Pirandhanaal",
    theme: "Her Birthday",
    emoji: "🎂",
    lines: [
      "Indha naal vaanam konjam adhigamaa minnudhu,",
      "Natchathirangal ellam unakkaaga mattum paadudhu.",
      "Nee pirandha andha oru nodila,",
      "En vaazhkaiyoda kadhai ezhudha aarambichiduchu —",
      "Enakke theriyaama. Happy Birthday, en uyire! 🎂",
    ],
  },
  {
    title: "En Santhosham",
    theme: "My Happiness Because Of Her",
    emoji: "☀️",
    lines: [
      "Kaalaila ezhundhadhum un message paatha podhum,",
      "Andha naal muzhusum enakku oru thiruvizha dhaan.",
      "Yaaraavadhu 'Edhukku ivlo sirikkura?' nu kettaa,",
      "En ella badhilum oru peyarla dhaan mudiyudhu —",
      "Nee. Eppovum, nee mattum dhaan. ✨",
    ],
  },
  {
    title: "Endrendrum",
    theme: "Forever Love",
    emoji: "♾️",
    lines: [
      "Kaalam maaralaam, kaatru kooda maaralaam,",
      "Mudi narachaalum, kai konjam nadungunaalum,",
      "Un kaiya pidichukittu nadakkanum ngra andha aasai",
      "Konjam kooda kuraiyaadhu — sathiyama.",
      "Indha jenmam mattum illa, ezhu jenmamum nee dhaan. 💞",
    ],
  },
  {
    title: "Ninaivugal",
    theme: "Beautiful Memories",
    emoji: "📖",
    lines: [
      "Naama pesuna ovvoru night call-um,",
      "Naama serndhu siricha ovvoru nimishamum,",
      "En manasukulla oru diary-la pathirama irukku.",
      "Vayasaana apram adha thirumbi padikkum podhu kooda,",
      "Ovvoru pakkathulayum un sirippu dhaan irukkum. 💌",
    ],
  },
  {
    title: "Saadharana Naatkal",
    theme: "How She Makes Ordinary Days Special",
    emoji: "☔",
    lines: [
      "Oru saadharana tea kooda,",
      "Nee koodave kudicha adhu special aagidum.",
      "Oru saadharana mazhai naal kooda,",
      "Nee pakkathula irundha adhu kavidhai aagidum.",
      "Nee thottadhu ellam azhagaagudhu — ennaiyum serthu. 💗",
    ],
  },
  {
    title: "Iruvathi Naalu, Disambar",
    theme: "Why December 24 Is My Favourite Date",
    emoji: "🗓️",
    lines: [
      "Calendar-la munnooru-arubathu-anju naal irukku,",
      "Aana enakku pudicha thethi ondre ondru dhaan —",
      "Iruvathi naalu, Disambar.",
      "Kulirkaala iravula oru sooriyan udhicha naal adhu...",
      "Kadavul indha ulagathukku nee-nu oru kavidhai anuppina naal. 24.12 ❤️",
    ],
  },
];
