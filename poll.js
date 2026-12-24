/* poll.js: live "Who is most likely to…" bar chart (Firebase Firestore) */
/* ===== EDIT THESE TWO THINGS ===== */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBIaivwIoITDPhTQt12WO6Qbv4kpd_wp18",
  authDomain: "ho-ho-ho-game-night.firebaseapp.com",
  projectId: "ho-ho-ho-game-night",
  appId: "1:76096501683:web:ce04abce5c4e557195bdc6",
};
const HOST_KEY = "pick-a-secret-word"; // host opens: page.html?p=poll&host=pick-a-secret-word
/* ================================= */
const MIN = 4,
  MAX = 10;
const QUESTIONS = [
  "Show up late to their own wedding",
  "Cry at a Nollywood movie",
  "Text “on my way” while still in bed",
  "Win the spelling bee but lose the trophy",
  "Get lost with Google Maps",
  "Sleep through their own birthday",
  "Eat the last piece of small chops",
  "Become a Nollywood star",
  "Start a business and forget to open it",
  "Survive a zombie apocalypse",
];
const pollMarkup = () => `<div id="qnav"></div><div id="qtext"></div>
<p class="status"><span id="st">Connecting…</span> <button class="btn alt" id="jl" style="display:none;padding:4px 14px;font-size:14px">Jump to live question</button> · <span id="tot"></span></p>
<div class="join"><input id="nm" maxlength="24" placeholder="Add your name to join the game" aria-label="Your name"><button class="btn" id="add">Add me</button></div>
<p class="status" id="cnt2"></p><div id="msg" role="status"></div>
<p class="status" id="empty">No names yet. Add yours and tell your friends to do the same!</p>
<div class="chart" id="tiles"></div>
<div id="host"><button class="btn" id="start">Start voting</button><button class="btn alt" id="setlive">Make this the live question</button><button class="btn alt" id="nextq">Next question</button><button class="btn alt" id="rs">Reset all votes</button><button class="btn alt" id="ng">New game (clear names)</button></div>`;
function initPoll() {
  const COL = [
    "#ff9ec7",
    "#cdb4ff",
    "#ffc9a8",
    "#fff1a8",
    "#e6d4ff",
    "#ffd0e8",
    "#ffb88f",
    "#f0dcff",
    "#ffe3b0",
    "#ffa6a6",
  ];
  const S = {
    db: null,
    uid: null,
    owner: false,
    guests: [],
    votes: {},
    live: 0,
    view: 0,
    nav: false,
    got: false,
    started: false,
    arm: "",
  };
  const $ = (i) => document.getElementById(i),
    cols = {};
  const mk = (t, c, x) => {
    const e = document.createElement(t);
    if (c) e.className = c;
    if (x != null) e.textContent = x;
    return e;
  };
  const say = (t) => ($("msg").textContent = t || "");
  const vid = (q) => "q" + q + "_" + S.uid;
  const fail = (e) =>
    say(
      "That couldn’t be saved (" +
        ((e && e.message) || "no access") +
        "). Check your internet and try again.",
    );
  const tally = (q) => {
    const c = {},
      v = S.votes[q] || {};
    for (const k in v) c[v[k]] = (c[v[k]] || 0) + 1;
    return c;
  };
  function mkCol(g) {
    const b = mk("button", "col"),
      tag = mk("span", "tag", "Most likely!"),
      cnt = mk("div", "cnt", "0"),
      w = mk("div", "barwrap"),
      bar = mk("div", "barv"),
      av = mk("div", "av"),
      nm = mk("div", "nm");
    w.appendChild(bar);
    [tag, cnt, w, av, nm].forEach((x) => b.appendChild(x));
    b.onclick = () => vote(g.id);
    return { el: b, cnt, bar, av, nm };
  }
  function render() {
    const n = S.guests.length,
      full = n >= MAX,
      qn = $("qnav");
    qn.textContent = "";
    QUESTIONS.forEach((_, i) => {
      const b = mk(
        "button",
        "qp" +
          (i === S.view ? " on" : "") +
          (i === S.live && S.started ? " live" : ""),
        String(i + 1),
      );
      b.onclick = () => {
        S.view = i;
        S.nav = i !== S.live;
        render();
      };
      qn.appendChild(b);
    });
    const q = QUESTIONS[S.view];
    $("qtext").textContent =
      "Who is most likely to " + q.charAt(0).toLowerCase() + q.slice(1) + "?";
    $("st").textContent = !S.db
      ? "Live voting isn’t available in this view."
      : !S.got
        ? "Connecting…"
        : !S.started
          ? "Waiting for names. Voting starts when the host presses Start."
          : S.view === S.live
            ? "Live question. Tap a name to vote."
            : "Not the live question.";
    $("cnt2").textContent = S.started
      ? "Names are locked in."
      : n +
        " of " +
        MAX +
        " names in. " +
        (n < MIN
          ? "Need at least " + MIN + " before voting can start."
          : full
            ? "Full! No more names."
            : "Enough names to start. Up to " + (MAX - n) + " more can join.");
    $("nm").disabled = $("add").disabled = S.started || full;
    $("jl").style.display =
      S.nav && S.db && S.started ? "inline-block" : "none";
    const c = tally(S.view),
      mine = (S.votes[S.view] || {})[vid(S.view)];
    let max = 0,
      tot = 0;
    for (const k in c) {
      tot += c[k];
      if (c[k] > max) max = c[k];
    }
    const scale = Math.max(5, max),
      t = $("tiles");
    $("empty").style.display = n ? "none" : "block";
    for (const id in cols)
      if (!S.guests.some((g) => g.id === id)) {
        cols[id].el.remove();
        delete cols[id];
      }
    S.guests.forEach((g, i) => {
      let o = cols[g.id];
      if (!o) o = cols[g.id] = mkCol(g);
      if (o.el.parentNode !== t) t.appendChild(o.el);
      const v = c[g.id] || 0;
      o.el.className =
        "col" +
        (mine === g.id ? " me" : "") +
        (v === max && max > 0 ? " top" : "");
      o.el.disabled = !S.started;
      o.cnt.textContent = v;
      o.bar.style.height = (v / scale) * 100 + "%";
      o.bar.style.background = COL[i % COL.length];
      o.av.textContent = (g.name || "?").charAt(0).toUpperCase();
      o.av.style.background = COL[i % COL.length];
      o.nm.textContent = g.name;
    });
    $("tot").textContent =
      tot + " vote" + (tot === 1 ? "" : "s") + " on this question";
    $("host").style.display = S.owner ? "flex" : "none";
    $("start").disabled = S.started || n < MIN || n > MAX;
    $("start").textContent = S.started
      ? "Voting started"
      : "Start voting (" + n + " names)";
    $("setlive").disabled = $("nextq").disabled = !S.started;
    $("rs").textContent =
      S.arm === "v" ? "Tap again to wipe votes" : "Reset all votes";
    $("ng").textContent =
      S.arm === "g" ? "Tap again: clears names too" : "New game (clear names)";
  }
  function vote(p) {
    if (!S.db) return say("Voting is offline in this view.");
    if (!S.started) return say("Voting hasn’t started yet. Wait for the host.");
    const q = S.view;
    (S.votes[q] = S.votes[q] || {})[vid(q)] = p;
    render();
    S.db
      .doc("votes/" + vid(q))
      .set({ q, pick: p, t: Date.now() })
      .then(() => say(""))
      .catch(fail);
  }
  function addGuest() {
    const v = $("nm").value.trim().slice(0, 24);
    if (!v) return;
    if (!S.db) return say("Joining is offline in this view.");
    if (S.started) return say("Names are locked. The game has started.");
    if (S.guests.length >= MAX)
      return say("The game is full (max " + MAX + " names).");
    if (S.guests.some((g) => g.name.toLowerCase() === v.toLowerCase()))
      return say("That name is already in.");
    $("nm").value = "";
    S.db
      .collection("guests")
      .add({ name: v, t: Date.now() })
      .then(() => say(""))
      .catch(fail);
  }
  const state = (d) =>
    S.db.doc("state/live").set(d, { merge: true }).catch(fail);
  const wipe = (name) =>
    S.db
      .collection(name)
      .get()
      .then((s) =>
        Promise.all(s.docs.map((d) => S.db.doc(name + "/" + d.id).delete())),
      );
  function twoStep(k, fn) {
    if (S.arm !== k) {
      S.arm = k;
      render();
      setTimeout(() => {
        S.arm = "";
        render();
      }, 4000);
      return;
    }
    S.arm = "";
    fn();
  }
  function wire() {
    $("add").onclick = addGuest;
    $("nm").onkeydown = (e) => {
      if (e.key === "Enter") addGuest();
    };
    $("jl").onclick = () => {
      S.view = S.live;
      S.nav = false;
      render();
    };
    $("start").onclick = () => {
      if (S.guests.length >= MIN && S.guests.length <= MAX)
        state({ started: true, q: 0 });
    };
    $("setlive").onclick = () => state({ q: S.view });
    $("nextq").onclick = () => {
      const n = Math.min(QUESTIONS.length - 1, S.view + 1);
      S.view = n;
      state({ q: n });
    };
    $("rs").onclick = () =>
      twoStep("v", () => wipe("votes").then(render).catch(fail));
    $("ng").onclick = () =>
      twoStep("g", () =>
        Promise.all([wipe("votes"), wipe("guests")])
          .then(() => state({ started: false, q: 0 }))
          .catch(fail),
      );
  }
  function sub() {
    S.db.collection("guests").onSnapshot((s) => {
      S.got = true;
      S.guests = s.docs
        .map((d) => {
          const x = d.data() || {};
          return { id: d.id, name: String(x.name || ""), t: x.t || 0 };
        })
        .sort((a, b) => a.t - b.t)
        .slice(0, MAX);
      render();
    }, fail);
    S.db.collection("votes").onSnapshot((s) => {
      S.got = true;
      const v = {};
      s.docs.forEach((d) => {
        const x = d.data() || {};
        (v[x.q] = v[x.q] || {})[d.id] = x.pick;
      });
      S.votes = v;
      render();
    }, fail);
    S.db.doc("state/live").onSnapshot((s) => {
      S.got = true;
      const x = (s.exists && s.data()) || {};
      S.started = !!x.started;
      S.live = x.q || 0;
      if (!S.nav) S.view = S.live;
      render();
    }, fail);
    setTimeout(() => {
      if (!S.got) {
        S.got = true;
        render();
      }
    }, 10000);
  }
  wire();
  render();
  try {
    S.db = window.firebase
      ? (firebase.initializeApp(FIREBASE_CONFIG), firebase.firestore())
      : null;
    S.owner = new URLSearchParams(location.search).get("host") === HOST_KEY;
  } catch (e) {
    S.db = null;
  }
  try {
    S.uid = localStorage.getItem("hhh");
    if (!S.uid) {
      S.uid = "g" + Math.random().toString(36).slice(2, 10);
      localStorage.setItem("hhh", S.uid);
    }
  } catch (e) {
    S.uid = "g" + Math.random().toString(36).slice(2, 10);
  }
  render();
  if (S.db) sub();
}
