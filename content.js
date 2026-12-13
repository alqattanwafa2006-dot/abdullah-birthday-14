/* =====================================================================
   ✏️  EDIT EVERYTHING HERE
   All names, texts, the song, colours and optional files live in this
   one file. Change a value, save, re-upload, and the site updates.
   Tip: keep the quotes "" around each text.
   ===================================================================== */

window.BIRTHDAY = {
  recipient: "Abdullah",
  nickname: "Al Halteet",
  sender: "Wafa",
  dateLabel: "14 DECEMBER",
  sealLetter: "A",

  colors: {
    burgundy: "#490D25",
    navy: "#111C35",
    ivory: "#FFF6ED",
    gold: "#C8A66A",
    silver: "#C9CED8"
  },

  /* ---------- Scene 1 — the envelope ---------- */
  intro: {
    date: "14 DECEMBER 🎂",
    line: "Someone has a little surprise for you, Abdullah...",
    tap: "Tap to open your surprise 🤍"
  },

  /* ---------- Scene 2 — the first letter ---------- */
  letter: {
    from: "From: Wafa",
    to: "To: Abdullah",
    title: "Happy Birthday, Abdullah 🤍",
    body: "Before you start your new chapter, here's a little something made just for you.",
    button: "Open your birthday wish →"
  },

  /* ---------- Scene 3 — favourite things ---------- */
  cardsTitle: "A Little World Called Abdullah",
  cardsSubtitle: "Five little things that make you, you. Tap each card.",
  cards: [
    {
      id: "cr7",
      kicker: "No. 01 · The Champion",
      title: "Cristiano Ronaldo — CR7",
      action: "SIUUU!",
      hint: "Tap the ball!",
      message: "Keep chasing your goals like a champion. May this year bring you victories worth celebrating. ⚽🤍"
    },
    {
      id: "coffee",
      kicker: "No. 02 · The Ritual",
      title: "V60 Coffee",
      action: "Brew a cup ☕",
      hint: "Tap to brew",
      message: "عسى أيامك كلها راحة بال، وحلاوتها مثل قهوتك المفضلة ☕🤍"
    },
    {
      id: "watch",
      kicker: "No. 03 · The Dream Watch",
      title: "Steel & Navy",
      action: "Set the time ⌚",
      hint: "Tap the watch",
      message: "May every moment bring you closer to your dreams. ⌚"
    },
    {
      id: "car",
      kicker: "No. 04 · The Dream Car",
      title: "Silver Lines, Navy Nights",
      action: "Turn on the lights",
      hint: "Tap the car",
      message: "One day, inshallah. May all your big dreams become your reality. 🏎️🤍"
    },
    {
      id: "from",
      kicker: "No. 05 · The Series",
      title: "FROM",
      action: "Knock on the door 🚪",
      hint: "Tap the door",
      message: "May your new chapter have fewer plot twists than FROM 😂🤍"
    }
  ],
  cardsContinue: "Continue →",

  /* ---------- Scene 4 — wishes ---------- */
  wishesTitle: "Things I Wish for You",
  wishesTap: "Tap to reveal a wish ✨",
  wishes: [
    "راحة بال ما تفارق قلبك 🤍",
    "أحلام تتحقق وحدة ورا الثانية ✨",
    "ضحكة من قلبك ما تغيب عنك",
    "نجاحات تفتخر فيها وتفرح فيها أحبابك",
    "وجبر من ربي أجمل من كل اللي تتمناه 🤍"
  ],
  wishesContinue: "There's one more thing →",

  /* ---------- Scene 5 — the birthday letter ----------
     Each empty line starts a new paragraph. */
  birthdayLetterTitle: "Your Birthday Letter",
  birthdayLetter: `عبدالله،

كل عام وانت بألف خير يارب، عسى عمرك مديد بطاعة الرحمن وربي يحقق لك كل اللي بخاطرك ويسعدك 🤍

انت من الناس اللي الله زرع فيهم قبول وصفات حسنة وروح وقلب طيب. عرفتك إنسان معدنه ذهب وقلبك رحيم، عسى الله لا يغير عليك وتكون دايماً مصدر أثر وسبب سعادة يارب 🤍

وبقولك شي، أنا فخورة وايد فيك وباللي وصلت له، وواثقة فيك إنك قدها وما بتوقف لين تحقق أحلامك.

وإذا جربت توقف أنا برفسك أوردي 😂🤍

عساها تكون بداية خير يارب، سنة مليئة بجبر من ربي وطيبة خاطر والعوض الجميل 🤍

Enjoy your day and your new chapter 🤍`,
  letterContinue: "Next →",

  /* ---------- Final scene — the song (starts playing on its own) ----------
     To make the Play button work, put an audio file you are allowed to use
     (e.g. song.mp3) in the same folder and write its name in audioSrc,
     e.g.  audioSrc: "song.mp3"
     While audioSrc is empty, a "Listen to the song" link is shown instead. */
  song: {
    sectionTitle: "A Song You Love 🎶",
    title: "شرطان الذهب",
    artist: "Rashed Al Majed — راشد الماجد",
    audioSrc: "song.mp3",
    /* Optional: a photo you have (e.g. "rashed.jpg") shown in the middle of the record */
    photo: "",
    link: "https://www.youtube.com/results?search_query=%D8%B1%D8%A7%D8%B4%D8%AF+%D8%A7%D9%84%D9%85%D8%A7%D8%AC%D8%AF+%D8%B4%D8%B1%D8%B7%D8%A7%D9%86+%D8%A7%D9%84%D8%B0%D9%87%D8%A8",
    linkLabel: "Listen to the song ↗",
    note: "Some songs just have a special place. 🤍"
  },

  /* ---------- Scene 7 — make a wish ---------- */
  finale: {
    lead: "One last thing, Abdullah...",
    instruction: "Close your eyes, make a wish, and tap the candle. 🎂",
    title: "Happy Birthday, Al Halteet! 😂🤍",
    line: "May your next chapter be everything your heart has been hoping for.",
    signature: "With all my best wishes, Wafa 🤍",
    toSong: "One more surprise 🎶",
    replay: "↺ Replay the surprise"
  },

  /* Optional photos: add image files to the folder and list them here,
     e.g. photos: ["us1.jpg", "us2.jpg"]. They appear under the letter. */
  photos: []
};
