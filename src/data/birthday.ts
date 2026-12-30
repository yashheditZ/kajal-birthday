export type CelebrationImage = {
  src: string;
  width: number;
  height: number;
  caption: string;
  note: string;
  alt: string;
};

const portrait = (
  file: string,
  width: number,
  height: number,
  caption: string,
  note: string,
  alt: string,
): CelebrationImage => ({
  src: `/images/${file}`,
  width,
  height,
  caption,
  note,
  alt,
});

export const birthdayExperience = {
  recipientName: "Kajal Ji",
  introTitle: {
    first: "A Special Day.",
    second: "For Kajal Ji.",
  },
  heroMessage: "Today is all about celebrating someone truly special.",
  hindiWish:
    "आपकी मुस्कुराहट यूँ ही बनी रहे। जन्मदिन की ढेर सारी शुभकामनाएँ, काजल जी! ❤️",
  editorialHeading: "A little more of your lovely light.",
  editorialMessage:
    "Today, the world gets to celebrate the kindness, grace, and beauty you bring into every room.",
  memoryHeading: "Some moments stay with us.",
  memoryMessage:
    "A quiet little pause in the middle of a beautiful story — and a reminder of how much joy one person can bring.",
  galleryHeading: "Little moments, much love.",
  galleryMessage:
    "Eight photographs, eight little pieces of your story. Every one kept close, just for today.",
  letterHeading: "Some wishes are best said slowly.",
  letterGreeting: "Dearest Kajal Ji,",
  letterParagraphs: [
    {
      language: "en",
      text: "Today is all about celebrating someone truly special. Your warmth, your grace, and the lovely way you make people feel matter more than words can say.",
    },
    {
      language: "hi",
      text: "आपकी ज़िंदगी हमेशा खुशियों, प्यार और खूबसूरत लम्हों से भरी रहे। आपकी मुस्कुराहट यूँ ही बनी रहे।",
    },
    {
      language: "en",
      text: "May the year ahead bring you laughter that lingers, gentle mornings, beautiful surprises, and all the happiness your heart can hold. You deserve to feel cherished today and always.",
    },
  ],
  letterSignoff: "With all our love",
  finaleMessage:
    "Kajal Ji, may every beautiful thing you give the world find its way back to you.",
  finaleHindi:
    "आपकी ज़िंदगी हमेशा खुशियों, प्यार और खूबसूरत लम्हों से भरी रहे। जन्मदिन की ढेर सारी शुभकामनाएँ!",
  audioSrc: "/audio/Dilruba-Dilnasheen.mp3",
  photos: {
    hero: portrait(
      "kajal-01.jpeg",
      1122,
      1402,
      "The birthday girl",
      "A little light, a beautiful smile, and all of today’s love.",
      "Kajal Ji in a red sari with gold jewelry, smiling among flowers and warm lights",
    ),
    editorial: portrait(
      "kajal-02.jpeg",
      1086,
      1448,
      "A moment of grace",
      "Every detail, every sparkle — unmistakably you.",
      "Kajal Ji wearing a yellow and pink traditional outfit with pearl and gold jewelry",
    ),
    memory: portrait(
      "kajal-06.jpeg",
      1086,
      1448,
      "A memory to keep close",
      "A lovely little moment, held gently in the frame.",
      "Kajal Ji in a pale outfit leaning on a stair rail",
    ),
    gallery: [
      portrait(
        "kajal-03.jpeg",
        1086,
        1448,
        "The beauty in the little moments",
        "A bright sari, a little glow, and a moment all your own.",
        "Kajal Ji seen from behind in an orange sari beside pink flowers and warm lights",
      ),
      portrait(
        "kajal-04.jpeg",
        1086,
        1448,
        "A celebration, remembered",
        "A day to hold close, with all the people and little details around it.",
        "Kajal Ji standing beside floral and balloon decorations with a farewell sign",
      ),
      portrait(
        "kajal-05.jpeg",
        1086,
        1448,
        "Every chapter, part of your story",
        "Every season, every chapter, part of the person we cherish.",
        "Kajal Ji standing in front of a hospital campus entrance",
      ),
      portrait(
        "kajal-07-green-sari.jpeg",
        960,
        1280,
        "Grace in green",
        "A graceful pause in emerald green.",
        "Kajal Ji in an emerald green sari leaning on a railing, with her hand resting against her cheek",
      ),
      portrait(
        "kajal-08-red-portrait.jpeg",
        720,
        1280,
        "A little portrait of you",
        "A close, quiet moment in rose red.",
        "Kajal Ji wearing a red outfit and earrings, photographed in close-up against a textured wall",
      ),
    ] satisfies CelebrationImage[],
  },
};
