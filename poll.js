/* poll.js: Firebase helpers (shared by the poll, spelling bee and maths game) + the live poll */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBIaivwIoITDPhTQt12WO6Qbv4kpd_wp18",
  authDomain: "ho-ho-ho-game-night.firebaseapp.com",
  projectId: "ho-ho-ho-game-night",
  appId: "1:76096501683:web:ce04abce5c4e557195bdc6",
};
/* ===================================== */
const MIN = 4,
  MAX = 10;
let _db;
function getDB() {
  if (_db !== undefined) return _db;
  try {
    _db = window.firebase
      ? (firebase.initializeApp(FIREBASE_CONFIG), firebase.firestore())
      : null;
  } catch (e) {
    _db = null;
  }
  return _db;
}
function getUid() {
  try {
    let u = localStorage.getItem("hhh");
    if (!u) {
      u = "g" + Math.random().toString(36).slice(2, 10);
      localStorage.setItem("hhh", u);
    }
    return u;
  } catch (e) {
    return "g" + Math.random().toString(36).slice(2, 10);
  }
}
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
<p class="status"><span id="st">Connecting…</span> <button class="btn alt small" id="jl" style="display:none">Jump to live question</button> · <span id="tot"></span></p>
<div class="join"><input id="nm" maxlength="24" placeholder="Type your name to join" aria-label="Your name"><button class="btn" id="add">Add name</button></div>
<p class="status" id="cnt2"></p><div id="msg" role="status"></div>
<p class="status" id="empty">No names yet. Add yours and tell your friends to do the same!</p>
<div class="chart" id="tiles"></div>
<div class="ctrl"><button class="btn" id="startgame">Start game</button><button class="btn" id="startvote">Start voting</button><button class="btn" id="endvote">End voting</button><button class="btn alt" id="nextq">Next question</button><button class="btn alt" id="ng">New game</button></div>
<h3 class="rh">Results so far</h3><ol class="res" id="results"></ol>`;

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
    db: getDB(),
    uid: getUid(),
    guests: [],
    votes: {},
    st: { started: false, q: 0, open: false },
    view: 0,
    nav: false,
    got: false,
    arm: false,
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
        "). Check your internet and your Firestore rules.",
    );
  const tally = (q) => {
    const c = {},
      v = S.votes[q] || {};
    for (const k in v) c[v[k]] = (c[v[k]] || 0) + 1;
    return c;
  };
  const nameOf = (id) => (S.guests.find((g) => g.id === id) || {}).name || "?";

  function mkCol(g) {
    const b = mk("button", "col"),
      del = mk("span", "del", "×"),
      tag = mk("span", "tag", "Most likely!"),
      cnt = mk("div", "cnt", "0"),
      w = mk("div", "barwrap"),
      bar = mk("div", "barv"),
      av = mk("div", "av"),
      nm = mk("div", "nm");
    del.setAttribute("role", "button");
    del.setAttribute("aria-label", "Remove name");
    del.title = "Remove name";
    del.onclick = (e) => {
      e.stopPropagation();
      if (!S.st.started)
        S.db
          .doc("guests/" + g.id)
          .delete()
          .catch(fail);
    };
    w.appendChild(bar);
    [del, tag, cnt, w, av, nm].forEach((x) => b.appendChild(x));
    b.onclick = () => vote(g.id);
    return { el: b, del, cnt, bar, av, nm };
  }

  function render() {
    const n = S.guests.length,
      full = n >= MAX,
      { started, open } = S.st,
      live = S.st.q;
    const canVote = !!S.db && started && open && S.view === live;
    const qn = $("qnav");
    qn.textContent = "";
    QUESTIONS.forEach((_, i) => {
      const b = mk(
        "button",
        "qp" +
          (i === S.view ? " on" : "") +
          (i === live && started ? " live" : ""),
        String(i + 1),
      );
      b.setAttribute("aria-label", "Question " + (i + 1));
      b.onclick = () => {
        S.view = i;
        S.nav = i !== live;
        render();
      };
      qn.appendChild(b);
    });
    const q = QUESTIONS[S.view];
    $("qtext").textContent =
      "Who is most likely to " + q.charAt(0).toLowerCase() + q.slice(1) + "?";
    $("st").textContent = !S.db
      ? "Online voting isn’t connected. Check your Firebase keys in poll.js."
      : !S.got
        ? "Connecting…"
        : !started
          ? "Step 1: add 4 to 10 names, then press Start game."
          : S.view !== live
            ? "You’re looking at question " +
              (S.view + 1) +
              ". The live question is " +
              (live + 1) +
              "."
            : open
              ? "Voting is OPEN. Tap a name to vote!"
              : "Voting is closed. Press Start voting to open question " +
                (live + 1) +
                ".";
    $("cnt2").textContent = started
      ? "Names are locked in."
      : n +
        " of " +
        MAX +
        " names. " +
        (n < MIN
          ? "Add at least " + MIN + " to start."
          : full
            ? "Full! You can start now."
            : "Ready to start! Up to " + (MAX - n) + " more can join.");
    $("nm").disabled = $("add").disabled = started || full;
    $("jl").style.display = S.nav && started ? "inline-block" : "none";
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
      o.el.disabled = !canVote;
      o.del.style.display = started ? "none" : "flex";
      o.cnt.textContent = v;
      o.bar.style.height = (v / scale) * 100 + "%";
      o.bar.style.background = COL[i % COL.length];
      o.av.textContent = (g.name || "?").charAt(0).toUpperCase();
      o.av.style.background = COL[i % COL.length];
      o.nm.textContent = g.name;
    });
    $("tot").textContent =
      tot + " vote" + (tot === 1 ? "" : "s") + " on this question";
    $("startgame").style.display = started ? "none" : "";
    $("startgame").disabled = !S.db || n < MIN || n > MAX;
    $("startgame").textContent = "Start game (" + n + " names)";
    $("startvote").style.display = started && !open ? "" : "none";
    $("startvote").textContent = "Start voting (Q" + (live + 1) + ")";
    $("endvote").style.display = started && open ? "" : "none";
    $("nextq").style.display = started ? "" : "none";
    $("nextq").disabled = open || live >= QUESTIONS.length - 1;
    $("nextq").textContent =
      live >= QUESTIONS.length - 1 ? "Last question" : "Next question";
    $("ng").textContent = S.arm ? "Tap again to clear everything" : "New game";
    const res = $("results");
    res.textContent = "";
    QUESTIONS.forEach((qq, i) => {
      const cc = tally(i);
      let mx = 0,
        ids = [];
      for (const id in cc) {
        if (cc[id] > mx) {
          mx = cc[id];
          ids = [id];
        } else if (cc[id] === mx) ids.push(id);
      }
      res.appendChild(
        mk(
          "li",
          "",
          qq +
            " → " +
            (mx
              ? ids.map(nameOf).join(" & ") +
                " (" +
                mx +
                " vote" +
                (mx === 1 ? "" : "s") +
                ")"
              : "no votes yet"),
        ),
      );
    });
  }

  function vote(p) {
    const { started, open, q: live } = S.st;
    if (!S.db) return say("Voting is offline in this view.");
    if (!started) return say("Press Start game first.");
    if (S.view !== live) return say("Jump to the live question to vote.");
    if (!open) return say("Voting is closed. Press Start voting.");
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
    if (S.st.started) return say("Names are locked. The game has started.");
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

  $("add").onclick = addGuest;
  $("nm").onkeydown = (e) => {
    if (e.key === "Enter") addGuest();
  };
  $("jl").onclick = () => {
    S.view = S.st.q;
    S.nav = false;
    render();
  };
  $("startgame").onclick = () => {
    if (S.guests.length >= MIN && S.guests.length <= MAX)
      state({ started: true, q: 0, open: false });
  };
  $("startvote").onclick = () => state({ open: true, q: S.st.q });
  $("endvote").onclick = () => state({ open: false });
  $("nextq").onclick = () => {
    if (!S.st.open && S.st.q < QUESTIONS.length - 1) {
      S.view = S.st.q + 1;
      S.nav = false;
      state({ q: S.st.q + 1, open: false });
    }
  };
  $("ng").onclick = () => {
    if (!S.arm) {
      S.arm = true;
      render();
      setTimeout(() => {
        S.arm = false;
        render();
      }, 4000);
      return;
    }
    S.arm = false;
    Promise.all([wipe("votes"), wipe("guests")])
      .then(() => state({ started: false, q: 0, open: false }))
      .then(() => {
        S.view = 0;
        S.nav = false;
        render();
      })
      .catch(fail);
  };

  render();
  if (S.db) {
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
      S.st = { started: !!x.started, q: x.q || 0, open: !!x.open };
      if (!S.nav) S.view = S.st.q;
      render();
    }, fail);
    setTimeout(() => {
      if (!S.got) {
        S.got = true;
        render();
      }
    }, 10000);
  }
}
