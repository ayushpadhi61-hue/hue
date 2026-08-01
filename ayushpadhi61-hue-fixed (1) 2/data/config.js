/**
 * ═══════════════════════════════════════════════════════════
 *  CONFIG.JS — Your Personal Story Data
 *  Edit ONLY this file to customize the entire website.
 *  No need to touch any other code!
 * ═══════════════════════════════════════════════════════════
 */

const CONFIG = {

  // ─── PERSONAL INFO ──────────────────────────────────────
  names: {
    person1: "Ayush",          // Your name
    person2: "Aastha",        // Their name
    nickname: "My Love",      // Pet name / nickname
    coupleTag: "A & A",       // Short couple tag
  },

  // ─── PASSWORD ───────────────────────────────────────────
  password: {
    correct: "ourday",                       // The password to unlock
    hint: "The day everything changed 💕",   // Hint text
  },

  // ─── DATES ──────────────────────────────────────────────
  dates: {
    firstMeeting: "2023-12-13T18:00:00",     // Countdown counts FROM this date
  },

  // ─── INTRO LINES ────────────────────────────────────────
  intro: {
    lines: [
      "Every story begins with a single hello...",
      "And ours became unforgettable...",
    ],
  },

  // ─── HERO ───────────────────────────────────────────────
  hero: {
    heading: "Every Moment With You Matters",
    subtext: "A journey through our most beautiful memories",
    cta: "Let's Relive It",
  },

  // ─── BACKGROUND MUSIC ──────────────────────────────────
  music: {
    src: "assets/audio/background-music.mp3",
    title: "Our Song",
  },

  // ─── TIMELINE ───────────────────────────────────────────
  timeline: [
    {
      date: "December 13, 2023",
      title: "The Day We Met",
      description: "A chance encounter that changed everything. I still remember the way you smiled.",
      photo: "assets/images/image.png",
    },
    {
      date: "August 2, 2024",
      title: "Our First Date",
      description: "Coffee turned into dinner, dinner turned into stargazing. Time stopped that night.",
      photo: "assets/images/image copy.png",
    },
    {
      date: "October 31, 2024 ",
      title: "First DIWALI Together",
      description: "Matching sweaters, terrible cooking, perfect company. Best holiday ever.",
      photo: "assets/images/image copy 2.png",
    },
    {
      date: "February 14, 2024",
      title: "Valentine's Day",
      description: "You surprised me with handwritten letters. I cried. Don't tell anyone.",
      photo: "assets/images/image copy 3.png",
    },
    {
      date: "December 13, 2024",
      title: "One Year Anniversary",
      description: "365 days of laughter, growth, and more love than I ever imagined possible.",
      photo: "assets/images/image copy 4.png",
    },
  ],

  // ─── PHOTO GALLERY ─────────────────────────────────────
  gallery: [
    { src: "", caption: "Our favorite sunset", date: "Jul 2023" },
    { src: "assets/images/gallery-2.jpg", caption: "Beach day adventures", date: "Aug 2023" },
    { src: "assets/images/gallery-3.jpg", caption: "Silly selfies", date: "Sep 2023" },
    { src: "assets/images/gallery-4.jpg", caption: "Coffee dates", date: "Oct 2023" },
    { src: "assets/images/gallery-5.jpg", caption: "Rainy day walks", date: "Nov 2023" },
    { src: "assets/images/gallery-6.jpg", caption: "Holiday magic", date: "Dec 2023" },
    { src: "assets/images/gallery-7.jpg", caption: "New Year together", date: "Jan 2024" },
    { src: "assets/images/gallery-8.jpg", caption: "Spring blossoms", date: "Mar 2024" },
  ],

  // ─── MEMORY CARDS ──────────────────────────────────────
  memoryCards: [
    { title: "First Laugh", icon: "😂", photo: "assets/images/memory-1.jpg" },
    { title: "Road Trip", icon: "🚗", photo: "assets/images/memory-2.jpg" },
    { title: "Movie Night", icon: "🎬", photo: "assets/images/memory-3.jpg" },
    { title: "Cooking Disaster", icon: "👨‍🍳", photo: "assets/images/memory-4.jpg" },
    { title: "Stargazing", icon: "🌟", photo: "assets/images/memory-5.jpg" },
    { title: "Dancing in Rain", icon: "🌧️", photo: "assets/images/memory-6.jpg" },
  ],

  // ─── HIDDEN LOVE LETTERS ───────────────────────────────
  letters: [
    {
      trigger: "star",
      icon: "⭐",
      title: "A Letter Written Under Stars",
      content: "Every night I look up at the stars and think of you. Each one reminds me of a moment we've shared — bright, beautiful, and infinite. You are my favorite constellation, the one I'll never stop searching for in the sky.",
    },
    {
      trigger: "moon",
      icon: "🌙",
      title: "A Moonlit Confession",
      content: "If the moon could speak, it would tell you how many nights I've whispered your name to it. You are the calm in my chaos, the light in my darkest hours. I love you more than all the moonlit nights combined.",
    },
    {
      trigger: "flower",
      icon: "🌸",
      title: "A Garden of Words",
      content: "If I could plant a flower for every time you made me smile, I'd have an endless garden. You bloom in every corner of my life, making even the ordinary extraordinary.",
    },
    {
      trigger: "heart",
      icon: "❤️",
      title: "From My Heart",
      content: "My heart knew you before my mind did. It skipped the moment I saw you, raced when you spoke, and found its home when you held my hand. You are my heartbeat's favorite rhythm.",
    },
    {
      trigger: "camera",
      icon: "📷",
      title: "A Snapshot of Us",
      content: "Every photo of us tells a story, but my favorite moments are the ones no camera could capture — the stolen glances, the quiet giggles, the way your hand finds mine in the dark.",
    },
  ],

  // ─── VOICE NOTES ───────────────────────────────────────
  voiceNotes: [
    { src: "assets/audio/voicenote-1.mp3", title: "Good Morning Message", duration: "0:32" },
    { src: "assets/audio/voicenote-2.mp3", title: "I Miss You", duration: "0:45" },
    { src: "assets/audio/voicenote-3.mp3", title: "Our Song", duration: "1:20" },
  ],

  // ─── VIDEOS ─────────────────────────────────────────────
  videos: [
    {
      src: "assets/video/our-moments.mp4",
      thumbnail: "assets/images/video-thumb.jpg",
      title: "Our Moments Together",
    },
  ],

  // ─── QUIZ ───────────────────────────────────────────────
  quiz: {
    title: "How Well Do You Know Us?",
    questions: [
      {
        question: "Where did we first meet?",
        options: ["Coffee shop", "Park", "Through friends", "CLASSES"],
        correct: 3,
      },
      {
        question: "What was our first movie together?",
        options: ["Auron Mein Kahan Dhum Tha", "La La Land", "Titanic", "Up"],
        correct: ,
      },
      {
        question: "What's my favorite thing about you?",
        options: ["Your smile", "Your laugh", "Your eyes", "Everything"],
        correct: 3,
      },
      {
        question: "What food do we always order together?",
        options: ["Pizza", "PANI PURI", "Pasta", "Burger"],
        correct: 1,
      },
      {
        question: "What's our song?",
        options: ["Perfect - Ed Sheeran", "All of Me - John Legend", "KINA CHAIR", "A Thousand Years"],
        correct: 3,
      },
      {
        question: "What do I love doing most with you?",
        options: ["Traveling", "Cooking", "Just talking", "Everything"],
        correct: 3,
      },
      {
        question: "What's my pet name for you?",
        options: ["Soniyaa", "Love", "Sunshine", "My love"],
        correct: 1,
      },
      {
        question: "What's our favorite season?",
        options: ["Spring", "Summer", "Autumn", "Winter"],
        correct: 2,
      },
      {
        question: "How many times have I said 'I love you' today?",
        options: ["Not enough", "A hundred", "Lost count", "All of the above"],
        correct: 3,
      },
      {
        question: "Will I love you forever?",
        options: ["Yes", "Absolutely", "Without a doubt", "All of the above"],
        correct: 3,
      },
    ],
    messages: {
      perfect: "You know us better than anyone! 💕 We're soulmates for real.",
      great: "So close to perfect! You really do know me well 🥰",
      good: "Not bad! But I think we need more date nights 😉",
      okay: "Hmm, have you been paying attention? 😜 More cuddle time needed!",
      low: "We clearly need to spend more time together! 😂❤️",
    },
  },

  // ─── COUNTDOWN ──────────────────────────────────────────
  countdown: {
    label: "Since We First Met",
    targetDate: "2023-06-15T18:00:00",
  },

  // ─── 100 REASONS ────────────────────────────────────────
  reasons: [
    "Your smile lights up my entire world",
    "You make even ordinary days feel magical",
    "The way you laugh at my terrible jokes",
    "Your kindness to everyone around you",
    "How you always know what to say",
    "Your passion for the things you love",
    "The way you hold my hand",
    "Your courage and strength",
    "How you make me want to be better",
    "Your beautiful mind",
    "The way you see beauty in everything",
    "Your patience with my flaws",
    "How safe I feel with you",
    "Your creativity and imagination",
    "The way you care about others",
    "Your determination and drive",
    "How you always support my dreams",
    "The comfort of your presence",
    "Your sense of humor",
    "The way you dance when no one's watching",
    "Your thoughtful surprises",
    "How you remember the little things",
    "Your warm hugs",
    "The way your eyes sparkle",
    "Your gentle voice",
    "How you make every place feel like home",
    "Your adventurous spirit",
    "The way you sing along to songs",
    "Your intelligence and wisdom",
    "How you inspire me daily",
    "Your contagious energy",
    "The way you listen — really listen",
    "Your resilience through tough times",
    "How you celebrate my victories",
    "Your authenticity",
    "The way you say my name",
    "Your empathy and understanding",
    "How you make mundane tasks fun",
    "Your beautiful soul",
    "The way you love unconditionally",
    "Your morning texts",
    "How you always find a reason to smile",
    "Your grace under pressure",
    "The way you treat strangers with kindness",
    "Your loyalty",
    "How you make me feel understood",
    "Your taste in music",
    "The way you look at the sunset",
    "Your willingness to grow",
    "How you never give up on us",
    "Your infectious optimism",
    "The way you comfort me",
    "Your honesty",
    "How you make every photo beautiful",
    "Your playful side",
    "The way you snuggle up",
    "Your generosity",
    "How you challenge me to think differently",
    "Your sense of style",
    "The way you appreciate small gestures",
    "Your curiosity about the world",
    "How you turn problems into adventures",
    "Your warmth",
    "The way you forgive",
    "Your devotion",
    "How you make every goodbye hard",
    "Your cooking (even the experiments)",
    "The way you tell stories",
    "Your gentleness",
    "How you make even silence comfortable",
    "Your spontaneity",
    "The way you worry about the people you love",
    "Your faith in me",
    "How you light up when you're excited",
    "Your integrity",
    "The sound of your laughter",
    "How you always choose love",
    "Your peaceful energy",
    "The way you doodle when you're thinking",
    "Your romantic gestures",
    "How you remember our anniversaries",
    "Your bedtime voice",
    "The way you get excited about food",
    "Your compassion",
    "How you stay true to yourself",
    "Your morning sleepy face",
    "The way you defend the people you love",
    "Your perspective on life",
    "How you make winter feel warm",
    "Your thoughtfulness",
    "The way you get lost in books",
    "Your bravery",
    "How you make my heart race still",
    "Your ability to find joy anywhere",
    "The way you cherish memories",
    "Your grace",
    "How every day with you is a gift",
    "Your unwavering love",
    "The way you complete my sentences",
    "Simply because you're you — and that's more than enough",
  ],

  // ─── COMPLIMENTS ────────────────────────────────────────
  compliments: [
    "You are the most beautiful soul I've ever known ✨",
    "Your smile could power entire cities 💡",
    "You make the world a better place just by existing 🌍",
    "If beauty were time, you'd be an eternity ⏳",
    "You're not just my person — you're my favorite person 💕",
    "The universe got it right when it made you 🌟",
    "You're the plot twist I always needed in my story 📖",
    "My heart does a little dance every time I see you 💃",
    "You're proof that angels exist on earth 👼",
    "If I had to choose again, I'd choose you. Every single time 💍",
    "You are my today and all of my tomorrows 🌅",
    "Your kindness is a light that never dims 🕯️",
    "Being loved by you is my greatest achievement 🏆",
    "You are the reason I believe in magic ✨",
    "Every love song suddenly makes sense because of you 🎵",
  ],

  // ─── CONSTELLATION MEMORIES ────────────────────────────
  constellation: [
    { x: 15, y: 20, label: "First Hello", memory: "The moment our eyes met", date: "Jun 2023" },
    { x: 35, y: 40, label: "First Date", memory: "Coffee that lasted 5 hours", date: "Jul 2023" },
    { x: 55, y: 15, label: "First Kiss", memory: "Under the streetlight", date: "Aug 2023" },
    { x: 75, y: 45, label: "First Trip", memory: "Lost but happy together", date: "Oct 2023" },
    { x: 25, y: 65, label: "First 'I Love You'", memory: "In the middle of a random Tuesday", date: "Nov 2023" },
    { x: 60, y: 70, label: "Moving In", memory: "Two lives becoming one", date: "Mar 2024" },
    { x: 85, y: 25, label: "Our Spot", memory: "The bench by the lake", date: "May 2024" },
    { x: 45, y: 85, label: "This Moment", memory: "Right here, right now, loving you", date: "Today" },
  ],

  // ─── SCRAPBOOK PAGES ───────────────────────────────────
  scrapbook: [
    {
      type: "photo",
      src: "assets/images/scrapbook-1.jpg",
      caption: "The one where it all began",
      decoration: "tape",
    },
    {
      type: "ticket",
      title: "Movie Night 🎬",
      subtitle: "Two tickets to paradise",
      date: "Sep 14, 2023",
      decoration: "pin",
    },
    {
      type: "quote",
      text: "I love you not because of who you are, but because of who I am when I am with you.",
      author: "— Roy Croft",
      decoration: "hearts",
    },
    {
      type: "photo",
      src: "assets/images/scrapbook-2.jpg",
      caption: "Adventures with you > everything else",
      decoration: "washi",
    },
    {
      type: "quote",
      text: "In all the world, there is no heart for me like yours.",
      author: "— Maya Angelou",
      decoration: "stars",
    },
    {
      type: "photo",
      src: "assets/images/scrapbook-3.jpg",
      caption: "My favorite view is you",
      decoration: "tape",
    },
  ],

  // ─── RANDOM MEMORIES ───────────────────────────────────
  randomMemories: [
    { photo: "assets/images/random-1.jpg", quote: "Remember this?", memory: "The day we got lost and found our favorite cafe" },
    { photo: "assets/images/random-2.jpg", quote: "This made me smile", memory: "When you surprised me with flowers at work" },
    { photo: "assets/images/random-3.jpg", quote: "I'll never forget", memory: "Our first dance in the kitchen at midnight" },
    { photo: "assets/images/random-4.jpg", quote: "My heart ♥", memory: "The look you gave me when I said I love you" },
    { photo: "assets/images/random-5.jpg", quote: "Us being us", memory: "That time we laughed until we cried" },
  ],

  // ─── FINAL ENDING ──────────────────────────────────────
  ending: {
    letter: [
      "My Dearest Love,",
      "",
      "If you've made it this far, I hope you're smiling.",
      "I hope you felt every ounce of love I poured into this.",
      "",
      "You are my favorite hello and my hardest goodbye.",
      "You are the reason my heart beats a little faster",
      "and the reason my smile lasts a little longer.",
      "",
      "Thank you for choosing me.",
      "Thank you for loving me.",
      "Thank you for being you.",
      "",
      "I love you more than words on any screen could ever say.",
      "But I'll never stop trying to show you.",
      "",
      "Forever and always,",
      "Yours ❤️",
    ],
    closingMessage: "Thank you for being the best part of my story.",
  },
};

// Make config globally accessible
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}

