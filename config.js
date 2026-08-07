// DigiMemo Configuration
// Edit this file to customize the content, styles, music, and layout of your interactive story!

const websiteData = {
  // Global Web App Settings
  title: "I'm Really Sorry... 🥺",
  subtitle: "A little message from my heart",
  songUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3", // Replace with a cute background music MP3 url
  musicAutoplay: false,
  
  // Theme styling (Soft apologies pastel theme: lavender & blush pink)
  primaryColor: "#a29bfe", // Soft lavender
  secondaryColor: "#ff85a2", // Soft blush pink
  accentColor: "#ff7675", // Soft red
  
  // Choose default global character theme: "bunny", "bear", "kitten", "panda", "hamster"
  characterTheme: "panda", 

  // Card background styling (can use glassmorphism gradients)
  cardGradient: "linear-gradient(135deg, rgba(255, 255, 255, 0.8), rgba(240, 240, 255, 0.85))",

  // Website flow pages
  // Each page will be rendered dynamically inside the story container.
  // Available expressions: "happy", "sad", "excited", "shy", "crying", "hugging", "blushing"
  // Types: "story" (standard message), "letter" (interactive envelope), "photos" (scrapbook), "question" (runaway NO button)
  pages: [
    {
      type: "story",
      character: "panda",
      expression: "sad",
      bubbleText: "Hi... 🥺",
      message: "I am writing this because... I wanted to say I am really, really sorry for what happened.",
      buttonText: "What's this? 🥺"
    },
    {
      type: "story",
      character: "panda",
      expression: "crying",
      bubbleText: "I feel so bad... 😭",
      message: "I never ever meant to hurt your feelings. You are the most important person to me, and seeing you upset breaks my heart.",
      buttonText: "Go on... ❤️"
    },
    {
      type: "letter",
      character: "panda",
      expression: "shy",
      bubbleText: "For you ✉️",
      message: "Please open this small envelope. I put my whole heart into writing this for you.",
      envelopeLabel: "Tap to read my apology 💖",
      letterContent: "To my favorite person,\n\nI want to sincerely apologize for my mistakes. Sometimes I act silly or speak without thinking, but please know that I cherish you more than anything in this world.\n\nI value our bond so much, and I promise to be more thoughtful, patient, and understanding going forward. Thank you for always being so wonderful to me.\n\nCan we make up? 🥺💕",
      buttonText: "One more thing... 🌟"
    },
    {
      type: "photos",
      character: "panda",
      expression: "hugging",
      bubbleText: "Our happy days 📸",
      message: "Looking at these beautiful memories of us always reminds me of how much your smile means to me.",
      photos: [
        {
          url: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=800",
          caption: "Holding hands 💕"
        },
        {
          url: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=800",
          caption: "Laughing together 😊"
        },
        {
          url: "https://images.unsplash.com/photo-1507504038482-7621c51871fe?q=80&w=800",
          caption: "Our sweet adventures ✈️"
        }
      ],
      buttonText: "Finally... 🥺"
    },
    {
      type: "question",
      character: "panda",
      expression: "shy",
      bubbleText: "Do you forgive me? 🥺",
      message: "Please say yes... I really want to see you smile again!",
      yesButtonText: "Yes, I forgive you! 🥰",
      noButtonText: "No! 😤",
      noRunawayCount: 6, // Number of times the NO button runs away before becoming clickable
      noRunawayDialogues: [
        "Wait, please? 🥺",
        "I promise to buy you ice cream! 🍦",
        "Pretty please with a cherry on top? 🍒",
        "Don't be mad at me... 😭",
        "I'll clean your room! 🧹",
        "Okay, last chance! 🥺"
      ],
      noClickSadResponse: "Fine, you clicked No... But I'm still going to keep trying to make it up to you! 🥺❤️"
    }
  ],

  // Final Celebration/Ending Screen
  ending: {
    character: "panda",
    expression: "excited",
    bubbleText: "Yay! 🎉❤️",
    message: "Thank you for forgiving me! You've made me the happiest panda in the universe. I promise to cherish you every single day. Let's go grab some ice cream! 🍦💕",
    replayButtonText: "Replay ❤️",
    screenshotButtonText: "Save Memo 📸"
  }
};
