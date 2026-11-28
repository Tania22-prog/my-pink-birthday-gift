 // DigiMemo Configuration
const websiteData = {
  title: "Happy Birthday, My Love! 🎂💗",
  subtitle: "A little birthday surprise made with all my love 🎀",

  songUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
  musicAutoplay: false,

  // Pink romantic scrapbook theme
  primaryColor: "#FFB6C1",
  secondaryColor: "#FF85A2",
  accentColor: "#FF5C8A",
  characterTheme: "bunny",

  cardGradient: "linear-gradient(135deg, rgba(255,235,243,0.95), rgba(255,255,255,0.95))",

  pages: [
    {
      type: "story",
      character: "bunny",
      expression: "excited",
      bubbleText: "Hiiii, Birthday Star! 🎀",
      message: "Someone very special is celebrating today! And I have prepared a little surprise just for you. Are you ready? 💗",
      buttonText: "Open your surprise! 🎁"
    },
    {
      type: "story",
      character: "bunny",
      expression: "blushing",
      bubbleText: "It's YOUR special day! 🥰",
      message: "Happy Birthday to the most wonderful person in my life! I wish I could be beside you right now, holding your hand and making you smile. You deserve all the happiness in the world! ❤️",
      buttonText: "Our beautiful memories 📸"
    },
    {
      type: "photos",
      character: "bunny",
      expression: "hugging",
      bubbleText: "Our little world 💕",
      message: "Every picture tells a story, but my favourite story will always be the one where I found you.",
      photos: [
        {
          url: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=800",
          caption: "My favourite person 💗"
        },
        {
          url: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=800",
          caption: "Beautiful memories 🥰"
        },
        {
          url: "https://images.unsplash.com/photo-1507504038482-7621c51871fe?q=80&w=800",
          caption: "Our little adventures ✨"
        }
      ],
      buttonText: "A letter for you 💌"
    },
    {
      type: "letter",
      character: "bunny",
      expression: "shy",
      bubbleText: "Something from my heart 💌",
      message: "I have written something special just for you. Open this little envelope!",
      envelopeLabel: "Open your birthday letter 💗",
      letterContent: "To my favourite person, ❤️\n\nHAPPY BIRTHDAY, MY LOVE! 🎂\n\nToday is all about celebrating YOU. I wish you endless happiness, good health, success and beautiful moments.\n\nThank you for every smile, every laugh and every precious memory we share. You make my world more beautiful just by being in it.\n\nNo matter how many birthdays pass, I hope I get to celebrate many more of yours by your side.\n\nYou deserve all the happiness in this world.\n\nI LOVE YOU SO MUCH! 💗\n\nForever yours,\nYour favourite person 🎀",
      buttonText: "One last surprise! 🎉"
    },
    {
      type: "question",
      character: "bunny",
      expression: "blushing",
      bubbleText: "One little question... 🥺",
      message: "Will you promise to make many more beautiful memories with me?",
      yesButtonText: "YES, ALWAYS! 💗",
      noButtonText: "Let me think 🙈",
      noRunawayCount: 6,
      noRunawayDialogues: [
        "Please say yes! 🥺",
        "Think about our memories! 💕",
        "I'll bring you chocolates! 🍫",
        "Pretty please! 🎀",
        "One more hug? 🐰",
        "I know you want to say yes! ❤️"
      ],
      noClickSadResponse: "I'll keep making you smile anyway! 💗"
    }
  ],

  ending: {
    character: "bunny",
    expression: "excited",
    bubbleText: "HAPPY BIRTHDAY, MY LOVE! 🎂",
    message: "May your life always be filled with love, laughter and endless happiness. Thank you for being my favourite person. Here's to many more birthdays and beautiful memories together! I LOVE YOU! 💗🎀",
    replayButtonText: "Relive our memories 💕",
    screenshotButtonText: "Save our memory 📸"
  }
};
