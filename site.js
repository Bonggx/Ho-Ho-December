/* page content, routing, next buttons, photo wall, charades tool */
const LI = (a) => "<ul>" + a.map((x) => `<li>${x}</li>`).join("") + "</ul>";
const BEE =
  "Mnemonic Rhythm Conscientious Bureaucracy Entrepreneur Pharaoh Questionnaire Maintenance Occurrence Embarrassment Liaison Millennium Silhouette Surveillance Idiosyncrasy Cemetery Fluorescent Hierarchy Mischievous Pneumonia Rendezvous Acquaintance Camaraderie Dilemma Gauge Harass Judgment Kaleidoscope Necessary Accommodate".split(
    " ",
  );
const WORDS = [
  "Jollof rice",
  "Owambe",
  "Okada",
  "Agbada",
  "Suya",
  "Danfo bus",
  "Gele",
  "Nollywood",
  "Ankara",
  "Small chops",
  "Santa Claus",
  "Christmas tree",
  "Karaoke",
  "Limbo",
  "Spelling bee",
  "Secret Santa",
  "Zobo",
  "Pounded yam",
  "Generator",
  "NEPA light",
  "Lagos traffic",
  "Moi moi",
  "Puff puff",
  "Wedding photographer",
  "Bridesmaid",
  "Selfie",
  "Chin chin",
  "Jingle bells",
  "Dancing",
  "Haircut",
];
const MISSIONS = [
  "Selfie with the oldest item in the house",
  "Make someone laugh out loud in the kitchen",
  "Teach a guest a dance move",
  "Swap an accessory for 30 mins",
  "Recreate a dramatic Nollywood stare, photo proof",
  "Find 3 guests who share your birth month",
  "Serve a drink in your best waiter voice",
  "Get someone’s most embarrassing story",
  "Group photo of 5 in a silly pose",
];
/* ---- the games list ---- */
const MEMO = `<div class="memo"><b>Memory Mode: ON</b><p>Snap it, film it, share it! Make as many memories as you can tonight. Every laugh, limbo and off-key note goes into our memory keep.</p></div>`;
/* ===== MEMORY UPLOAD: Google Drive folder and its QR code ===== */
const DRIVE_LINK =
  "https://drive.google.com/drive/folders/1WoOsDNZzkKRbylCboCplqJ4gxRB3Vtro";
/* ===== PRESENTATIONS: Google Drive folder ===== */
const PRESENT_LINK =
  "https://drive.google.com/drive/folders/1UIItFQY92cFp6s5TdoJIE_9yPSJReQut?usp=drive_link";
const QR_SVG = `<svg xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" viewBox="0 0 41 41"><path fill="#fff" d="M0 0h41v41h-41z"/><path class="qrline" stroke="#3a1d5c" d="M2 2.5h7m1 0h2m1 0h1m3 0h1m2 0h2m4 0h1m5 0h7m-37 1h1m5 0h1m1 0h1m1 0h1m1 0h1m1 0h3m3 0h3m1 0h1m3 0h1m1 0h1m5 0h1m-37 1h1m1 0h3m1 0h1m1 0h1m1 0h3m1 0h1m1 0h1m1 0h1m1 0h2m1 0h4m1 0h1m1 0h1m1 0h3m1 0h1m-37 1h1m1 0h3m1 0h1m4 0h1m3 0h1m1 0h1m1 0h3m2 0h2m2 0h1m1 0h1m1 0h3m1 0h1m-37 1h1m1 0h3m1 0h1m1 0h2m1 0h2m2 0h1m1 0h3m1 0h1m2 0h1m1 0h1m1 0h1m1 0h1m1 0h3m1 0h1m-37 1h1m5 0h1m2 0h3m3 0h1m1 0h2m1 0h4m6 0h1m5 0h1m-37 1h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7m-22 1h1m6 0h1m2 0h4m-29 1h1m2 0h10m3 0h1m1 0h1m1 0h2m1 0h2m1 0h4m2 0h1m1 0h3m-36 1h1m1 0h1m1 0h1m2 0h2m1 0h1m2 0h1m5 0h1m4 0h2m4 0h5m-36 1h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h2m3 0h1m3 0h5m1 0h2m1 0h1m2 0h1m2 0h1m-35 1h1m1 0h2m3 0h1m2 0h1m1 0h2m1 0h2m3 0h1m1 0h1m1 0h2m1 0h2m2 0h4m-33 1h6m3 0h1m2 0h1m2 0h2m2 0h2m3 0h1m1 0h2m1 0h2m1 0h1m-36 1h2m1 0h1m2 0h2m2 0h1m1 0h6m3 0h2m2 0h4m2 0h2m2 0h1m-34 1h1m2 0h1m2 0h5m1 0h1m1 0h1m1 0h1m5 0h4m1 0h1m1 0h5m-34 1h3m1 0h2m2 0h1m3 0h1m1 0h3m2 0h2m2 0h2m3 0h1m1 0h3m-34 1h2m1 0h5m5 0h3m2 0h1m1 0h1m2 0h1m4 0h3m1 0h3m-36 1h1m2 0h2m2 0h1m3 0h2m2 0h3m1 0h1m2 0h1m2 0h2m3 0h1m1 0h1m-34 1h3m1 0h1m1 0h2m2 0h1m1 0h1m1 0h2m1 0h1m2 0h1m1 0h3m2 0h4m2 0h1m2 0h1m-29 1h1m4 0h1m10 0h2m1 0h1m3 0h1m1 0h1m2 0h1m-37 1h2m1 0h1m1 0h3m4 0h1m2 0h1m1 0h1m5 0h2m1 0h7m1 0h1m-33 1h3m2 0h6m6 0h1m2 0h2m2 0h3m3 0h1m1 0h2m-36 1h1m5 0h1m2 0h1m1 0h1m1 0h1m1 0h4m2 0h3m2 0h4m1 0h1m1 0h1m2 0h1m-36 1h1m2 0h2m1 0h1m1 0h1m2 0h1m1 0h1m1 0h2m1 0h2m1 0h1m1 0h1m1 0h1m3 0h5m-34 1h3m2 0h1m6 0h1m1 0h4m1 0h1m2 0h1m1 0h1m1 0h2m1 0h3m-33 1h1m1 0h2m3 0h1m1 0h2m2 0h2m1 0h1m2 0h5m2 0h3m3 0h1m1 0h1m-35 1h2m1 0h1m2 0h1m1 0h1m3 0h3m1 0h4m1 0h2m2 0h3m4 0h2m1 0h2m-37 1h1m1 0h3m4 0h1m1 0h1m1 0h1m1 0h1m2 0h1m1 0h1m2 0h1m2 0h5m2 0h2m1 0h1m-37 1h1m1 0h1m3 0h1m1 0h1m3 0h2m2 0h1m3 0h1m1 0h4m1 0h6m1 0h2m-28 1h2m1 0h2m1 0h3m2 0h1m5 0h1m2 0h1m3 0h1m1 0h3m-37 1h7m1 0h2m1 0h1m2 0h2m3 0h1m2 0h3m1 0h1m1 0h1m1 0h1m1 0h1m3 0h1m-37 1h1m5 0h1m1 0h1m3 0h1m1 0h6m3 0h1m1 0h4m3 0h1m2 0h1m-36 1h1m1 0h3m1 0h1m1 0h3m3 0h1m4 0h1m3 0h2m2 0h6m2 0h1m-36 1h1m1 0h3m1 0h1m1 0h1m2 0h1m4 0h1m1 0h1m1 0h1m1 0h2m5 0h2m5 0h1m-37 1h1m1 0h3m1 0h1m3 0h1m1 0h2m1 0h2m1 0h1m3 0h3m7 0h3m1 0h1m-37 1h1m5 0h1m4 0h4m1 0h2m1 0h2m1 0h2m2 0h1m1 0h1m3 0h5m-37 1h7m1 0h2m1 0h6m1 0h1m1 0h1m2 0h2m1 0h1m1 0h4m1 0h1m2 0h1"/></svg>`;
const DUMP =
  `<p>Made a memory? Don’t leave it on your phone! Scan the code (or tap the button) and drop your photos and videos into our shared folder. They feed the Year’s Recap.</p><div class="qr">${QR_SVG}<p>Scan me with your phone camera</p></div><div class="cta"><a class="btn" href="${DRIVE_LINK}" target="_blank" rel="noopener">Open the folder</a></div>` +
  LI([
    "Scan the code, or tap Open the folder",
    "Tap the + button in Google Drive and choose Upload",
    "Pick your photos and videos and send them",
    "Keep doing it all night, the more the merrier",
  ]);
ART.memories = () =>
  svg(
    "0 0 640 600",
    txt(320, 56, 40, "Scan. Drop. Done.", "#b0185f") +
      `<rect x="50" y="110" width="220" height="400" rx="36" fill="#fffaf6" stroke="${PL}" stroke-width="6"/><rect x="108" y="124" width="104" height="14" rx="7" fill="${PL}"/>` +
      `<g fill="${PL}"><rect x="95" y="190" width="46" height="46" rx="6"/><rect x="179" y="190" width="46" height="46" rx="6"/><rect x="95" y="274" width="46" height="46" rx="6"/><rect x="179" y="282" width="18" height="18"/><rect x="207" y="300" width="18" height="18"/><rect x="155" y="262" width="14" height="14"/><rect x="155" y="330" width="14" height="14"/></g><g fill="#fffaf6"><rect x="107" y="202" width="22" height="22" rx="3"/><rect x="191" y="202" width="22" height="22" rx="3"/><rect x="107" y="286" width="22" height="22" rx="3"/></g>` +
      `<rect x="84" y="190" width="152" height="10" rx="5" fill="#ff9ec7" opacity=".85"><animate attributeName="y" values="190;330;190" dur="2.4s" repeatCount="indefinite"/></rect>` +
      txt(160, 440, 30, "SCAN ME") +
      `<path d="M360,380 L432,380 L454,352 L580,352 L580,540 L360,540Z" fill="#ffc9a8" stroke="${PL}" stroke-width="5"/>` +
      [
        [372, "#ff9ec7", 0],
        [436, "#cdb4ff", 0.9],
        [496, "#fff1a8", 1.8],
      ]
        .map(
          (c) =>
            `<g transform="translate(${c[0]} 90)"><g>${mv("0,0;0,300;0,300", "2.7s", c[2] + "s", "0;.6;1")}${op("0;1;1;0", "0;.08;.64;.72", "2.7s", c[2] + "s")}<rect width="84" height="70" rx="8" fill="${c[1]}" stroke="${PL}" stroke-width="4"/><circle cx="24" cy="24" r="9" fill="#fffaf6"/><path d="M8,62 L34,36 L50,52 L62,42 L78,62Z" fill="${PL}" opacity=".5"/></g></g>`,
        )
        .join("") +
      `<rect x="360" y="400" width="220" height="140" rx="14" fill="#fff1a8" stroke="${PL}" stroke-width="5"/>` +
      txt(470, 480, 30, "MEMORIES"),
  );
const multMarkup = () =>
  `<div class="mrush" id="mrush"><div class="mtop"><span id="mt">0.0s</span><span id="mp"></span></div><div class="mq" id="mq">Ready?</div><div class="mrow"><input id="ma" inputmode="numeric" autocomplete="off" placeholder="Answer" disabled><button class="btn alt" id="mok" disabled>Enter</button></div><div class="mrow"><input id="mn" maxlength="20" placeholder="Player name"><button class="btn" id="mgo">Start</button><button class="btn alt" id="mset" disabled>Next question set</button></div><p class="status" id="mm">Type your name and tap Start. You get 10 questions of your own.</p><h3 class="rh">Time board</h3><ol class="mboard" id="mb"></ol><p class="status" id="mm2"></p><button class="btn alt small" id="mclr">Clear board</button></div>`;
/* ---- the games list ---- */
const GAMES = [
  {
    id: "bee",
    t: "Bee-Have or Bee-Gone",
    sum: "Tap a number, reveal a word, spell it in 30 seconds.",
    art: "bee",
    stack: 1,
    bee: 1,
    html: `<p>Rule: tap a number to reveal the word, then spell it aloud within 30 seconds, one try. Miss it and you sit down. Last speller standing wins. Only one box can be open at a time. Opened numbers get a tick for everyone, even after a refresh.</p><div class="beebar"><div id="bt" class="bt">Tap a number to start</div><div class="brow"><button class="btn alt small" id="bend">End round early</button><button class="btn alt small" id="breset">Reset board</button></div></div><div class="tbar"><i id="tfill"></i></div><div class="bword" id="bword"></div><p class="status" id="bm"></p><div class="grid gbee">${BEE.map((w, i) => `<button class="c bx">${i + 1}</button>`).join("")}</div>`,
  },
  {
    id: "mult",
    t: "Multiply and Shout",
    sum: "Race the clock through your own 10 multiplication questions.",
    art: "mult",
    mult: 1,
    html:
      LI([
        "Type your name and tap Start",
        "You get your own 10 multiplication questions, different for every player",
        "A wrong answer adds 5 seconds to your time",
        "Fastest total time wins. Tap Next question set for the next player",
      ]) + multMarkup(),
  },
  {
    id: "limbo",
    t: "Mind Your Tush: The Low-Down Limbo",
    sum: "Lean back and shimmy under a lowering bar.",
    art: "limbo",
    html: LI([
      "Two people hold the stick, the bar drops after every round",
      "Lean back and go under, no hands, no knees",
      "Touch the stick or the floor and you’re out",
      "Lowest tush standing wins bragging rights",
    ]),
  },
  {
    id: "poll",
    t: "Who Is Most Likely To…",
    sum: "Tap who fits the question best and watch the bars climb.",
    art: "likely",
    poll: 1,
    html: `<p>Add 4 to 10 names and press Start game. Then press Start voting on each question: everyone taps the friend who fits best and the bars grow live. Results for every question are listed underneath.</p>`,
  },
  {
    id: "bowl",
    t: "Bowl Me Over",
    sum: "Toss balls over your shoulder into your partner’s bowl.",
    art: "bowl",
    html: LI([
      "Teams of two: one sits at the table (the thrower), the partner stands behind with a bowl (the catcher)",
      "The thrower tosses balls over their shoulder, one at a time, without looking back",
      "The catcher can only move the bowl and their hands, feet stay put",
      "60 seconds per pair, most balls in the bowl wins",
      "Round 2: swap roles",
    ]),
  },
  {
    id: "tea",
    t: "Spill the Tea",
    sum: "Guess who wrote each fun fact in the basket.",
    art: "tea",
    html: LI([
      "Everyone writes one fun fact about themselves and drops it in the basket, no names",
      "Pass the basket. Pick one at a time and read it out loud",
      "The group guesses who wrote it, then the writer owns up",
      "1 point for every right guess, and the writer scores if nobody guesses",
      "Most points wins",
    ]),
  },
  {
    id: "ribbon",
    t: "Blind Date With a Spoon",
    sum: "Blindfolded, scoop ribbons into a bowl with a spoon.",
    art: "ribbon",
    html: LI([
      "Ribbons are spread across the table, an empty bowl sits at the end",
      "One player is blindfolded and holds a spoon",
      "Scoop ribbons into the bowl, one at a time, for 60 seconds",
      "The crowd may shout directions but nobody touches the table",
      "Count the ribbons: the highest score wins",
    ]),
  },
  {
    id: "cups",
    t: "Cup-a-Wahala",
    sum: "Grab a cup when the music stops, or you’re out.",
    art: "cups",
    html: LI([
      "Arrange the cups in the middle, always one fewer than the players",
      "Music plays and everyone dances around the cups",
      "When the music stops, grab a cup",
      "Whoever has no cup is out, then remove one cup",
      "Repeat until one winner remains",
    ]),
  },
  {
    id: "colors",
    t: "Colour Me Confused",
    sum: "Touch any cup except the colour the host calls.",
    art: "colors",
    html: LI([
      "Arrange cups of different colours on the table, one colour per cup",
      "Everyone stands around the table",
      "The host calls a colour, say “Pink!”",
      "Everyone must touch a cup of any other colour, and fast: the host counts to 3",
      "Touch the called colour, or freeze, and you’re out",
      "The calls get quicker each round. Last one standing wins",
    ]),
  },
  {
    id: "charades",
    t: "Don’t Look Now",
    sum: "Describe the word on screen while your friend guesses.",
    art: "charades",
    charades: 1,
    html:
      `<p>This is closer to “Heads Up” than classic charades, since nobody acts: they only describe. The guesser stands with their back to the screen.</p>` +
      LI([
        "Pick a guesser. They turn their back to the screen",
        "Everyone else taps <b>Tap to display word</b> and sees the word",
        "Describe it with words only. Never say the word itself",
        "The guesser has 60 seconds. Tap +1 for each correct guess, then Next word",
        "Highest score after everyone has had a turn wins",
      ]),
  },
  {
    id: "present",
    t: "Presentation Time",
    sum: "Three minutes each to share your presentation.",
    art: "present",
    html:
      `<p class="big">3 mins each</p><p>Presentations will play from the Google Drive folder below.</p><div class="cta"><a class="btn" href="${PRESENT_LINK}" target="_blank" rel="noopener">Open the presentations folder</a></div>` +
      LI(["Bell rings at 2:30, wrap up by 3:00", "Applause is mandatory"]),
  },
  {
    id: "pick",
    t: "Secret Santa: Pick a Number",
    sum: "Draw a number, open the matching gift.",
    art: "pick",
    html: LI([
      "Numbers go in the bowl, each guest draws one",
      "The number matches a gift on the table",
      "Open in number order, one steal allowed per gift",
      "No peeking at the label, no trading in secret",
    ]),
  },
  {
    id: "missions",
    t: "9 In-House Missions",
    sum: "Nine in-house missions to complete all night.",
    all: 1,
    stack: 1,
    html: `<div class="grid g3" id="missions">${MISSIONS.map((m, i) => `<div class="c"><b>${i + 1}.</b> ${m}</div>`).join("")}</div><p class="song">Proof by photo. Most missions done wins.</p>`,
  },
  {
    id: "karaoke",
    t: "Karaoke Nostalgia Hour",
    sum: "Sing a throwback favourite to close the night.",
    art: "karaoke",
    html: LI([
      'Hop on this YouTube playlist - <a href="https://youtube.com/playlist?list=PLRkB2r3NNP40&si=tiFzqmxns2cmfxQ7" target="_blank" rel="noopener">https://youtube.com/playlist?list=PLRkB2r3NNP40&si=tiFzqmxns2cmfxQ7</a>',
      "Pick a song, grab the mic, give it your all",
      "No scoring, pure vibes, backup dancers welcome",
      "Group chorus on the final song",
    ]),
  },
];
const PAGES = [
  {
    id: "plans",
    t: "The Plan",
    blocks: [
      {
        k: "Game Social",
        h: "Order of Events",
        html: LI([
          "<b>8:30pm</b> Arrival and setting (10 mins)",
          "<b>8:40pm</b> Briefing and introduction (20 mins)",
          "<b>9:00pm</b> Secret Santa announcement (5 mins)",
          "<b>9:05pm</b> Games proper",
        ]),
      },
      {
        k: "8:30–8:40pm",
        h: "Arrival and Setting",
        html:
          `<p class="big">10 mins</p>` +
          LI([
            "Drinks, small chops, find a seat",
            "Prepare to pause on your phone addiction",
            "Playlist on, vibes up",
          ]),
      },
      {
        k: "8:40–9:00pm · 20 mins",
        h: "Briefing and Introduction",
        art: "briefing",
        html:
          LI([
            "Minimal use of phones, emergencies excepted",
            "The host’s word is final",
            "One voice at a time, respect the mic",
            "Everybody plays, no spectators",
            "No spoiling answers or gifts",
            "Be a sport, win or lose",
            "Forfeits are fun, never mean",
            "Drink responsibly?🌚",
            "Keep the noise neighbour-friendly",
            "Clean as you go",
          ]) + MEMO,
      },
    ],
  },
  {
    id: "santa",
    t: "Secret Santa",
    blocks: [
      {
        k: "9:00–9:05pm",
        h: "Secret Santa Announcement",
        art: "santa",
        html: `<p class="big">Drop your gift!</p><p>Everybody puts their gift on the table. Wrapped, unlabelled, no shaking, no peeking.</p>`,
      },
    ],
  },
  { id: "order", t: "Game list", custom: "order" },
  ...GAMES.map((g) => ({ id: g.id, t: g.t, game: g })),
  { id: "recap", t: "Year’s Recap", custom: "recap" },
  {
    id: "dump",
    t: "Snap It, Send It",
    blocks: [
      {
        k: "After the recap · memory drop zone",
        h: "Snap It, Send It",
        art: "memories",
        html: DUMP,
      },
    ],
  },
];
const href = (id) => (id === "home" ? "index.html" : "page.html?p=" + id);
const blk = (b) =>
  `<section class="blk${b.stack ? " stack" : ""}"><div class="txt"><p class="k">${b.k}</p><h2>${b.h}</h2>${b.html}</div>${b.art ? `<div class="art">${ART[b.art]()}</div>` : ""}</section>`;
const header = () =>
  `<header><a class="logo" href="index.html">Ho-Ho-Ho!</a><nav><a href="${href("plans")}">Plan</a><a href="${href("order")}">Game list</a><a href="${href("recap")}">Recap</a><a href="${href("dump")}">Upload</a></nav></header>`;
const footer = () => `<footer>© 2026 Bong. All rights reserved.</footer>`;
function home() {
  document.body.innerHTML =
    `<div class="hero home"><div class="cf" id="cf"></div><div class="tx"><p class="k">Game Night · 30th Dec · Aberdeen, Scotland.</p>
  <h1><span style="--i:0">Ho-</span><span style="--i:1">Ho-</span><span style="--i:2">Ho,</span><br><span style="--i:3">Let</span> <span style="--i:4">the</span> <span style="--i:5">Games</span> <span style="--i:6">Go!</span></h1>
  <p class="sub">Secret Santa · Games · Karaoke · Chaos</p>
  <div class="cta"><a class="btn" href="${href("plans")}">Start the night</a></div>
  <div class="cta"><a class="btn alt" href="${href("plans")}">The Plan</a><a class="btn alt" href="${href("santa")}">Secret Santa</a><a class="btn alt" href="${href("order")}">Game List</a><a class="btn alt" href="${href("recap")}">Year’s Recap</a><a class="btn alt" href="${href("dump")}">Snap It, Send It</a></div>
  <p class="pill">Dress: festive. Ego: left at the door.</p></div>${ART.cover()}</div>` +
    footer();
  confetti(document.getElementById("cf"));
}
function orderPage() {
  const rows = GAMES.map(
    (g, i) =>
      `<tr><td>${g.all ? "All night" : i + 1 - GAMES.slice(0, i).filter((x) => x.all).length}</td><td><a href="${href(g.id)}">${g.t}</a></td><td>${g.sum}</td></tr>`,
  ).join("");
  return `<section class="blk stack"><div class="txt"><p class="k">Games proper · warm-up, then peak, then finale</p><h2>Game list</h2><p>Tap a game to open its page and read the full rules.</p><div style="overflow-x:auto"><table><tr><th>#</th><th>Game</th><th>In one line</th></tr>${rows}</table></div></div></section>`;
}
/* ===== YEAR'S RECAP ===== */
const RECAP_VIDEO = "video/recap.mp4.mov";
const POSTER =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720"><rect width="1280" height="720" fill="#fff1a8"/><circle cx="640" cy="360" r="110" fill="#ff9ec7" stroke="#3a1d5c" stroke-width="8"/><path d="M605,300 L605,420 L710,360Z" fill="#3a1d5c"/></svg>`,
  );
function recapPage() {
  return `<section class="blk stack"><div class="txt"><p class="k">Our memory keep</p><h2>Year’s Recap</h2><div class="vid"><video controls playsinline preload="metadata" poster="${POSTER}"><source src="${RECAP_VIDEO}" type="video/mp4"></video></div></div></section>`;
}
function recapPage() {
  return `<section class="blk stack"><div class="txt"><p class="k">Ear to Ear Grins?</p><h2>Year’s Recap</h2><div class="vid"><video controls playsinline preload="metadata" poster="${POSTER}"><source src="${RECAP_VIDEO}" type="video/mp4"></video></div></div></section>`;
}
function initBee() {
  const $ = (id) => document.getElementById(id),
    boxes = [...document.querySelectorAll(".bx")],
    fill = $("tfill"),
    T = 30,
    db = getDB();
  let online = !!db,
    done = new Set(),
    act = null,
    mine = -1,
    arm = false,
    was = false;
  const locked = () => !!act && act.endsAt > Date.now();
  const lsGet = () => {
    try {
      return JSON.parse(localStorage.getItem("bee_local") || "{}");
    } catch (e) {
      return {};
    }
  };
  const lsSet = () => {
    try {
      localStorage.setItem(
        "bee_local",
        JSON.stringify({ done: [...done], act }),
      );
    } catch (e) {}
  };
  function paint() {
    const L = locked();
    boxes.forEach((b, i) => {
      const d = done.has(i);
      b.classList.toggle("done", d);
      b.classList.toggle("live", L && act.i === i);
      b.textContent = d ? i + 1 + " ✓" : String(i + 1);
      b.disabled = d || L;
    });
    $("bend").disabled = !L;
    $("bword").textContent = L && mine === act.i ? BEE[act.i] : "";
    if (!L) fill.style.width = "0%";
  }
  function goLocal() {
    online = false;
    const l = lsGet();
    (l.done || []).forEach((x) => done.add(x));
    if (!act && l.act && l.act.endsAt > Date.now()) act = l.act;
    lsSet();
    $("bm").textContent =
      "Online board unavailable, so ticks are saved on this device only.";
    paint();
  }
  setInterval(() => {
    const L = locked();
    if (L) {
      was = true;
      const ms = act.endsAt - Date.now();
      $("bt").textContent =
        (mine === act.i
          ? "Spell it! "
          : "Box " + (act.i + 1) + " is in play: ") +
        Math.ceil(ms / 1000) +
        "s";
      fill.style.width = (ms / (T * 1000)) * 100 + "%";
    } else if (was) {
      was = false;
      mine = -1;
      paint();
      $("bt").textContent =
        done.size >= boxes.length
          ? "All 30 words done!"
          : "Time’s up! Tap the next number.";
    }
  }, 250);
  boxes.forEach(
    (b, i) =>
      (b.onclick = () => {
        if (done.has(i) || locked()) return;
        done.add(i);
        act = { i, endsAt: Date.now() + T * 1000 };
        mine = i;
        paint();
        if (online) {
          db.doc("bee/" + i)
            .set({ t: Date.now() })
            .catch(goLocal);
          db.doc("beestate/now").set(act).catch(goLocal);
        } else lsSet();
      }),
  );
  $("bend").onclick = () => {
    if (!locked()) return;
    act = { i: act.i, endsAt: Date.now() };
    mine = -1;
    if (online) db.doc("beestate/now").set(act).catch(goLocal);
    else lsSet();
    paint();
  };
  $("breset").onclick = () => {
    if (!arm) {
      arm = true;
      $("breset").textContent = "Tap again to clear all ticks";
      setTimeout(() => {
        arm = false;
        $("breset").textContent = "Reset board";
      }, 4000);
      return;
    }
    arm = false;
    $("breset").textContent = "Reset board";
    done = new Set();
    act = null;
    mine = -1;
    if (online)
      db.collection("bee")
        .get()
        .then((s) =>
          Promise.all(s.docs.map((d) => db.doc("bee/" + d.id).delete())),
        )
        .then(() => db.doc("beestate/now").delete())
        .catch(goLocal);
    else lsSet();
    paint();
    $("bt").textContent = "Board reset. Tap a number to start.";
  };
  if (online) {
    db.collection("bee").onSnapshot((s) => {
      done = new Set(s.docs.map((d) => +d.id));
      paint();
    }, goLocal);
    db.doc("beestate/now").onSnapshot((s) => {
      const x = s.exists ? s.data() : null;
      act = x && x.endsAt > Date.now() ? { i: x.i, endsAt: x.endsAt } : null;
      paint();
    }, goLocal);
  } else goLocal();
  paint();
}
function initMult() {
  const $ = (id) => document.getElementById(id),
    N = 10,
    PEN = 5,
    db = getDB();
  let qs = [],
    i = 0,
    t0 = 0,
    pen = 0,
    wrong = 0,
    tm = null,
    running = false,
    finished = false,
    board = [],
    prev = new Set(),
    arm = false,
    online = !!db;
  const rnd = () => 2 + Math.floor(Math.random() * 11);
  const lsLoad = () => {
    try {
      return JSON.parse(localStorage.getItem("mult_board") || "[]");
    } catch (e) {
      return [];
    }
  };
  const lsSave = () => {
    try {
      localStorage.setItem("mult_board", JSON.stringify(board));
    } catch (e) {}
  };
  function mkSet() {
    const out = [],
      used = new Set();
    let g = 0;
    while (out.length < N && g++ < 3000) {
      const a = rnd(),
        b = rnd(),
        k = Math.min(a, b) + "x" + Math.max(a, b);
      if (used.has(k) || prev.has(k)) continue;
      used.add(k);
      out.push([a, b]);
    }
    prev = used;
    return out;
  }
  function draw() {
    const ol = $("mb");
    ol.textContent = "";
    if (!board.length) {
      const li = document.createElement("li");
      li.textContent = "No scores yet.";
      ol.appendChild(li);
      return;
    }
    board
      .slice()
      .sort((x, y) => x.t - y.t)
      .forEach((r) => {
        const li = document.createElement("li");
        li.textContent =
          r.n +
          ": " +
          Number(r.t).toFixed(1) +
          "s" +
          (r.w ? " (" + r.w + " wrong)" : "");
        ol.appendChild(li);
      });
  }
  function goLocal() {
    online = false;
    board = lsLoad();
    draw();
    $("mm2").textContent =
      "Online board unavailable, so scores are saved on this device only.";
  }
  const show = () => {
    $("mq").textContent = qs[i][0] + " × " + qs[i][1];
    $("mp").textContent = i + 1 + " / " + N;
  };
  const tick = () => {
    $("mt").textContent = ((Date.now() - t0) / 1000 + pen).toFixed(1) + "s";
  };
  function start() {
    if (running || finished) return;
    qs = mkSet();
    i = 0;
    pen = 0;
    wrong = 0;
    t0 = Date.now();
    running = true;
    $("ma").disabled = $("mok").disabled = false;
    $("mgo").disabled = true;
    $("mn").disabled = true;
    $("ma").value = "";
    $("ma").focus();
    $("mm").textContent = "Go go go! Wrong answer = +5 seconds.";
    show();
    tm = setInterval(tick, 100);
  }
  function finish() {
    clearInterval(tm);
    running = false;
    finished = true;
    tick();
    const total = (Date.now() - t0) / 1000 + pen;
    const name = ($("mn").value.trim() || "Player " + (board.length + 1)).slice(
      0,
      20,
    );
    const rec = { n: name, t: total, w: wrong, ts: Date.now() };
    if (online)
      db.collection("mult")
        .add(rec)
        .catch(() => {
          goLocal();
          board.push(rec);
          lsSave();
          draw();
        });
    else {
      board.push(rec);
      lsSave();
      draw();
    }
    $("ma").disabled = $("mok").disabled = true;
    $("mset").disabled = false;
    $("mq").textContent = "Done!";
    $("mm").textContent =
      name +
      " finished in " +
      total.toFixed(1) +
      "s. Tap Next question set for the next player.";
  }
  function submit() {
    if (!running) return;
    const v = parseInt($("ma").value, 10);
    if (isNaN(v)) return;
    if (v === qs[i][0] * qs[i][1]) {
      i++;
      $("ma").value = "";
      if (i >= N) finish();
      else show();
    } else {
      pen += PEN;
      wrong++;
      $("ma").value = "";
      $("mm").textContent = "Wrong! +5 seconds.";
      const r = $("mrush");
      r.classList.remove("shake");
      void r.offsetWidth;
      r.classList.add("shake");
    }
  }
  $("mgo").onclick = start;
  $("mok").onclick = submit;
  $("ma").onkeydown = (e) => {
    if (e.key === "Enter") submit();
  };
  $("mset").onclick = () => {
    if (running) return;
    finished = false;
    $("mn").disabled = false;
    $("mn").value = "";
    $("mgo").disabled = false;
    $("mset").disabled = true;
    $("mq").textContent = "Ready?";
    $("mp").textContent = "";
    $("mt").textContent = "0.0s";
    $("mm").textContent =
      "Next player: type your name and tap Start. You get 10 brand new questions.";
    $("mn").focus();
  };
  $("mclr").onclick = () => {
    if (!arm) {
      arm = true;
      $("mclr").textContent = "Tap again to clear the board";
      setTimeout(() => {
        arm = false;
        $("mclr").textContent = "Clear board";
      }, 4000);
      return;
    }
    arm = false;
    $("mclr").textContent = "Clear board";
    board = [];
    draw();
    if (online)
      db.collection("mult")
        .get()
        .then((s) =>
          Promise.all(s.docs.map((d) => db.doc("mult/" + d.id).delete())),
        )
        .catch(goLocal);
    else lsSave();
  };
  draw();
  if (online)
    db.collection("mult").onSnapshot((s) => {
      board = s.docs.map((d) => d.data());
      draw();
    }, goLocal);
  else goLocal();
}
function initCharades() {
  const w = WORDS.slice().sort(() => Math.random() - 0.5);
  let i = 0,
    shown = false,
    score = 0,
    tm = null;
  const $ = (id) => document.getElementById(id),
    set = () => {
      $("cw").textContent = shown ? w[i % w.length] : "Tap to display word";
      $("cs").textContent = score;
    };
  $("cshow").onclick = () => {
    shown = true;
    set();
  };
  $("cnext").onclick = () => {
    i++;
    shown = false;
    set();
  };
  $("cplus").onclick = () => {
    score++;
    set();
  };
  $("ctime").onclick = () => {
    clearInterval(tm);
    let t = 60;
    $("ct").textContent = t + "s";
    tm = setInterval(() => {
      t--;
      $("ct").textContent = t > 0 ? t + "s" : "Time’s up!";
      if (t <= 0) clearInterval(tm);
    }, 1000);
  };
  set();
}
const charadesMarkup = () =>
  `<section class="blk stack"><div class="txt"><p class="k">Play it here</p><div class="play"><div id="cw" class="cw">Tap to display word</div><div class="cta"><button class="btn" id="cshow">Tap to display word</button><button class="btn alt" id="cnext">Next word</button><button class="btn alt" id="ctime">Start 60s timer</button></div><p class="big" id="ct" style="font-size:44px"></p><p>Score: <b id="cs">0</b> <button class="btn" id="cplus" style="padding:4px 16px">+1</button></p></div></div></section>`;
function page(id) {
  const idx = PAGES.findIndex((p) => p.id === id),
    p = PAGES[idx];
  if (!p) return home();
  const gi = GAMES.findIndex((g) => g.id === id),
    nth =
      gi < 0
        ? 0
        : GAMES[gi].all
          ? "All night"
          : gi + 1 - GAMES.slice(0, gi).filter((x) => x.all).length;
  let body;
  if (p.custom === "order") body = orderPage();
  else if (p.custom === "recap") body = recapPage();
  else if (p.game) {
    const g = p.game;
    body = blk({
      k: g.all ? "Runs all night" : "Game " + nth,
      h: g.t,
      html: g.html + (g.poll ? `<div id="pollbox"></div>` : ""),
      art: g.art,
      stack: g.stack,
    });
    if (g.poll)
      body =
        body.replace('<div id="pollbox"></div>', "") +
        `<section class="blk poll"><div class="txt">${pollMarkup()}</div></section>`;
    if (g.charades) body += charadesMarkup();
  } else body = p.blocks.map(blk).join("");
  const nx = PAGES[idx + 1],
    pv = PAGES[idx - 1],
    nextTxt =
      p.game && nx && nx.game ? "Next game →" : nx ? "Next →" : "Back to start";
  document.title = p.t + " · Ho-Ho-Ho";
  document.body.innerHTML =
    header() +
    body +
    `<div class="nextbar"><a class="btn alt" href="${pv ? href(pv.id) : "index.html"}">← Back</a><a class="btn" href="${nx ? href(nx.id) : "index.html"}">${nextTxt}</a></div>` +
    footer();
  if (p.game && p.game.poll) initPoll();
  if (p.game && p.game.bee) initBee();
  if (p.game && p.game.mult) initMult();
  if (p.game && p.game.charades) initCharades();
  window.scrollTo(0, 0);
}
const pg = document.body.dataset.page;
pg === "home" ? home() : page(new URLSearchParams(location.search).get("p"));
