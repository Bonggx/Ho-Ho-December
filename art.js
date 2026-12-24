/* art.js: every illustration is an animated SVG built here */
const PL = "#3a1d5c";
const rot = (a, d, px, py, b = "0s", kt) =>
  `<animateTransform attributeName="transform" type="rotate" values="${a.map((x) => `${x} ${px} ${py}`).join(";")}"${kt ? ` keyTimes="${kt}"` : ""} dur="${d}" begin="${b}" repeatCount="indefinite"/>`;
const mv = (v, d, b = "0s", kt) =>
  `<animateTransform attributeName="transform" type="translate" values="${v}"${kt ? ` keyTimes="${kt}"` : ""} dur="${d}" begin="${b}" repeatCount="indefinite"/>`;
const op = (v, kt, d, b = "0s") =>
  `<animate attributeName="opacity" values="${v}" keyTimes="${kt}" dur="${d}" begin="${b}" repeatCount="indefinite"/>`;
const arm = (pts, skin, an = "") =>
  `<g>${an}<polyline points="${pts}" fill="none" stroke="${skin}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const svg = (vb, body, cls = "") =>
  `<svg ${cls ? `class="${cls}" ` : ""}viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" font-family="Fredoka,sans-serif">${body}</svg>`;
const txt = (x, y, s, t, c = PL, extra = "") =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="700" fill="${c}">${t}${extra}</text>`;
function P({
  x,
  y,
  s = 1,
  skin = "#8d5a3b",
  top = "#cdb4ff",
  hair = "#2b1b17",
  la,
  ra,
  hat,
  back,
  extra = "",
}) {
  la = la || arm("-34,-172 -48,-108", skin);
  ra = ra || arm("34,-172 48,-108", skin);
  const face = back
    ? `<circle cx="0" cy="-228" r="35" fill="${hair}"/>`
    : `<circle cx="0" cy="-228" r="34" fill="${skin}"/><path d="M-34,-230 A34,34 0 0 1 34,-230 Q0,-246 -34,-230Z" fill="${hair}"/><circle cx="-12" cy="-222" r="3.5" fill="${PL}"/><circle cx="12" cy="-222" r="3.5" fill="${PL}"/><path d="M-12,-210 Q0,-198 12,-210" fill="none" stroke="${PL}" stroke-width="3.5" stroke-linecap="round"/>`;
  const h = hat
    ? `<path d="M-36,-250 Q0,-340 42,-266 L36,-248 Z" fill="#ff9ec7"/><rect x="-40" y="-256" width="80" height="16" rx="8" fill="#fffaf6"/><circle cx="44" cy="-270" r="10" fill="#fffaf6"/>`
    : "";
  return `<g transform="translate(${x} ${y}) scale(${s})"><g><rect x="-26" y="-92" width="22" height="92" rx="9" fill="${PL}"/><rect x="4" y="-92" width="22" height="92" rx="9" fill="${PL}"/><ellipse cx="-16" cy="0" rx="19" ry="7" fill="#fffaf6" stroke="${PL}" stroke-width="3"/><ellipse cx="16" cy="0" rx="19" ry="7" fill="#fffaf6" stroke="${PL}" stroke-width="3"/><rect x="-38" y="-192" width="76" height="106" rx="28" fill="${top}" stroke="${PL}" stroke-width="3"/>${la}${ra}${face}${h}${extra}</g></g>`;
}
const gift = (x, y, w, h, c, r) =>
  `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="8" fill="${c}" stroke="${PL}" stroke-width="4"/><rect x="${x + w / 2 - 9}" y="${y - h}" width="18" height="${h}" fill="${r}" stroke="${PL}" stroke-width="3"/><ellipse cx="${x + w / 2 - 16}" cy="${y - h - 10}" rx="18" ry="12" fill="${r}" stroke="${PL}" stroke-width="3"/><ellipse cx="${x + w / 2 + 16}" cy="${y - h - 10}" rx="18" ry="12" fill="${r}" stroke="${PL}" stroke-width="3"/>`;
const note = (x, d, c) =>
  `<g transform="translate(${x} 0)"><g>${mv("0,520;30,90;-20,-40", "4s", d)}${op("0;1;1;0", "0;.15;.7;1", "4s", d)}<circle r="12" fill="${c}"/><rect x="9" y="-50" width="5" height="50" fill="${c}"/><path d="M14,-50 q26,8 16,32" fill="none" stroke="${c}" stroke-width="5"/></g></g>`;
const balloon = (x, y, c, d) =>
  `<g transform="translate(${x} ${y})"><g>${mv("0,0;0,-22;0,0", "3.5s", d)}<path d="M0,40 Q-14,90 0,130" fill="none" stroke="${PL}" stroke-width="2.5"/><ellipse rx="32" ry="40" fill="${c}" stroke="${PL}" stroke-width="3.5"/><path d="M-5,40 L5,40 L0,50Z" fill="${c}" stroke="${PL}" stroke-width="3"/><ellipse cx="-12" cy="-14" rx="6" ry="11" fill="#fffaf6" opacity=".7"/></g></g>`;
const MIC = `<rect x="24" y="-224" width="11" height="34" rx="5" fill="${PL}" transform="rotate(-12 28 -208)"/><circle cx="26" cy="-230" r="13" fill="#ff9ec7" stroke="${PL}" stroke-width="3"/>`;
const bubble = (x, y, w, t, s = 30) =>
  `<rect x="${x}" y="${y}" width="${w}" height="64" rx="32" fill="#fffaf6" stroke="${PL}" stroke-width="4"/>${txt(x + w / 2, y + 43, s, t, "#b0185f")}`;
const SK = ["#8d5a3b", "#5c3a24", "#a9714b"];

const ART = {
  cover: () =>
    svg(
      "0 0 800 700",
      `<ellipse cx="400" cy="620" rx="380" ry="24" fill="#e6d4ff"/>` +
        [
          [40, 150, "#ff9ec7", 0],
          [220, 70, "#cdb4ff", 0.6],
          [430, 110, "#ffc9a8", 1.1],
          [640, 60, "#fff1a8", 1.6],
          [760, 200, "#ff9ec7", 0.3],
        ]
          .map((a) => balloon(a[0], a[1], a[2], a[3] + "s"))
          .join("") +
        [
          [150, 0, "#ff9ec7"],
          [360, 0.3, "#cdb4ff"],
          [570, 0.6, "#ffc9a8"],
        ]
          .map(
            (p, i) =>
              `<g>${mv("0,0;0,-34;0,0", ".9s", p[1] + "s")}` +
              P({
                x: p[0],
                y: 610,
                s: 1.45,
                skin: SK[i],
                top: p[2],
                hat: i !== 1,
                la: arm(
                  "-34,-172 -76,-215 -96,-282",
                  SK[i],
                  rot([0, 16, 0], ".9s", -34, -172, p[1] + "s"),
                ),
                ra: arm(
                  "34,-172 76,-215 96,-282",
                  SK[i],
                  rot([0, -16, 0], ".9s", 34, -172, p[1] + "s"),
                ),
              }) +
              "</g>",
          )
          .join("") +
        gift(660, 620, 110, 90, "#fff1a8", "#ff9ec7") +
        gift(30, 620, 120, 110, "#cdb4ff", "#ff6fa8"),
      "cart",
    ),
  briefing: () =>
    svg(
      "0 0 640 600",
      `<ellipse cx="200" cy="565" rx="150" ry="16" fill="#e6d4ff"/>` +
        [0, 1, 2]
          .map(
            (i) =>
              `<circle cx="350" cy="190" r="10" fill="none" stroke="#b0185f" stroke-width="5"><animate attributeName="r" values="10;90" dur="2.4s" begin="${i * 0.8}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="2.4s" begin="${i * 0.8}s" repeatCount="indefinite"/></circle>`,
          )
          .join("") +
        P({
          x: 190,
          y: 560,
          s: 1.55,
          ra: arm(
            "34,-172 70,-165 36,-214",
            SK[0],
            rot([0, -6, 0], "2s", 34, -172),
          ),
          extra: MIC,
        }) +
        `<g><rect x="360" y="20" width="250" height="76" rx="38" fill="#fffaf6" stroke="${PL}" stroke-width="4"/><path d="M400,96 l-14,26 l40,-26Z" fill="#fffaf6" stroke="${PL}" stroke-width="4"/>${txt(485, 70, 38, "Listen up!", "#b0185f")}${mv("0,0;0,-8;0,0", "1.6s")}</g>` +
        `<g><rect x="500" y="250" width="40" height="68" rx="9" fill="#cdb4ff" stroke="${PL}" stroke-width="4"/>${mv("0,0;0,225;0,225", "3s", "0s", "0;.62;1")}${op("0;1;1;0;0", "0;.1;.62;.7;1", "3s")}</g><path d="M430,480 Q520,430 610,480" fill="none" stroke="${PL}" stroke-width="6"/><path d="M420,480 L620,480 L596,580 L444,580Z" fill="#ffc9a8" stroke="${PL}" stroke-width="5"/>${txt(520, 545, 26, "PHONES")}`,
    ),
  santa: () =>
    svg(
      "0 0 640 600",
      `<rect x="30" y="480" width="580" height="30" rx="10" fill="${PL}"/><rect x="70" y="510" width="22" height="70" fill="${PL}"/><rect x="550" y="510" width="22" height="70" fill="${PL}"/>` +
        [
          [60, "#ffc9a8", "#b48cff", 130, 120],
          [240, "#cdb4ff", "#ff9ec7", 160, 150],
          [450, "#fff1a8", "#ff9ec7", 120, 100],
        ]
          .map(
            (g, i) =>
              `<g>${mv("0,-460;0,0;0,-46;0,0;0,0", "4s", i * 0.9 + "s", "0;.28;.38;.48;1")}${op("0;1;1;0", "0;.05;.9;1", "4s", i * 0.9 + "s")}${gift(g[0], 480, g[3], g[4], g[1], g[2])}</g>`,
          )
          .join(""),
    ),
  bee: () =>
    svg(
      "0 0 700 190",
      `<path id="bp" d="M30,120 C170,10 310,170 470,70 C560,15 620,100 670,70" fill="none" stroke="#cdb4ff" stroke-width="5" stroke-dasharray="4 14" stroke-linecap="round"/><g><animateMotion dur="6s" repeatCount="indefinite" path="M30,120 C170,10 310,170 470,70 C560,15 620,100 670,70"/><ellipse cx="-4" cy="-18" rx="10" ry="18" fill="#e6d4ff" stroke="${PL}" stroke-width="2.5" transform="rotate(-20 -4 -4)"><animate attributeName="ry" values="18;6;18" dur=".25s" repeatCount="indefinite"/></ellipse><clipPath id="bc"><ellipse rx="28" ry="19"/></clipPath><ellipse rx="28" ry="19" fill="#fff1a8" stroke="${PL}" stroke-width="3.5"/><g clip-path="url(#bc)"><rect x="-12" y="-20" width="9" height="40" fill="${PL}"/><rect x="4" y="-20" width="9" height="40" fill="${PL}"/></g><circle cx="28" cy="-2" r="11" fill="${PL}"/><circle cx="31" cy="-5" r="3" fill="#fffaf6"/><path d="M-28,0 l-12,4 l12,4Z" fill="${PL}"/></g>`,
      "beeart",
    ),
  mult: () =>
    svg(
      "0 0 640 600",
      `<rect x="110" y="40" width="420" height="270" rx="28" fill="#fffaf6" stroke="${PL}" stroke-width="5"/>` +
        ["7 × 8", "6 × 9", "12 × 4", "5 × 11"]
          .map(
            (q, i) =>
              `<text x="320" y="190" text-anchor="middle" font-size="96" font-weight="700" fill="#6d2fb5" opacity="0">${q}<animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.03;.22;.25;1" dur="8s" begin="${i * 2}s" repeatCount="indefinite"/></text>`,
          )
          .join("") +
        txt(320, 270, 44, "= ?", "#b0185f") +
        `<rect x="298" y="338" width="44" height="22" rx="6" fill="${PL}"/><circle cx="320" cy="450" r="95" fill="#fffaf6" stroke="${PL}" stroke-width="8"/>` +
        [0, 90, 180, 270]
          .map(
            (a) =>
              `<line x1="320" y1="368" x2="320" y2="382" stroke="${PL}" stroke-width="5" transform="rotate(${a} 320 450)"/>`,
          )
          .join("") +
        `<line x1="320" y1="450" x2="320" y2="378" stroke="#b0185f" stroke-width="8" stroke-linecap="round">${rot([0, 360], "10s", 320, 450)}</line><circle cx="320" cy="450" r="10" fill="${PL}"/>` +
        txt(320, 582, 34, "Beat the clock!", "#b0185f"),
    ),
  limbo: () =>
    svg(
      "0 0 640 600",
      `<rect x="52" y="90" width="16" height="480" rx="8" fill="${PL}"/><rect x="572" y="90" width="16" height="480" rx="8" fill="${PL}"/><ellipse cx="60" cy="570" rx="34" ry="10" fill="${PL}"/><ellipse cx="580" cy="570" rx="34" ry="10" fill="${PL}"/><rect x="68" y="220" width="504" height="12" rx="6" fill="#b0185f"><animate attributeName="y" values="220;220;320;320;410;410;220" keyTimes="0;.31;.34;.64;.67;.97;1" dur="12s" repeatCount="indefinite"/></rect><g transform="translate(0 560) scale(1.3)"><g>${mv("-300,0;1000,0", "4s")}<g>${rot([0, 0, -80, -80, 0, 0], "4s", 0, 0, "0s", "0;.1;.2;.85;.95;1")}${P({ x: 0, y: 0, top: "#ff9ec7", la: arm("-34,-172 -70,-190 -86,-150", SK[0]), ra: arm("34,-172 70,-190 86,-150", SK[0]) })}</g></g></g>`,
    ),
  likely: () => {
    const pt = (s) =>
      arm(
        `${34 * s},-172 ${110 * s},-196`,
        SK[0],
        mv(`0,0;${6 * s},-6;0,0`, "1s"),
      );
    return svg(
      "0 0 520 190",
      P({ x: 60, y: 190, s: 0.55, ra: pt(1) }) +
        P({ x: 260, y: 190, s: 0.55, skin: SK[2], top: "#ffc9a8", hat: true }) +
        P({
          x: 460,
          y: 190,
          s: 0.55,
          skin: SK[1],
          top: "#fff1a8",
          la: pt(-1),
        }) +
        [3, 2, 1]
          .map(
            (n, i) =>
              `<text x="260" y="40" text-anchor="middle" font-size="46" font-weight="700" fill="#b0185f" opacity="0">${n}<animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.3;.33;1" dur="3s" begin="${i}s" repeatCount="indefinite"/></text>`,
          )
          .join(""),
      "demo-top",
    );
  },
  present: () =>
    svg(
      "0 0 640 600",
      `<rect x="190" y="40" width="430" height="270" rx="18" fill="#fffaf6" stroke="${PL}" stroke-width="5"/>` +
        [
          [90, "#ffc9a8"],
          [150, "#cdb4ff"],
          [120, "#ff9ec7"],
          [200, "#fff1a8"],
        ]
          .map(
            (b, i) =>
              `<rect x="${230 + i * 95}" width="62" rx="8" fill="${b[1]}" stroke="${PL}" stroke-width="3"><animate attributeName="height" values="0;${b[0]};${b[0]};0" keyTimes="0;.4;.9;1" dur="5s" begin="${i * 0.3}s" repeatCount="indefinite"/><animate attributeName="y" values="280;${280 - b[0]};${280 - b[0]};280" keyTimes="0;.4;.9;1" dur="5s" begin="${i * 0.3}s" repeatCount="indefinite"/></rect>`,
          )
          .join("") +
        `<rect x="396" y="310" width="18" height="40" fill="${PL}"/>` +
        P({
          x: 95,
          y: 560,
          s: 1.2,
          top: "#ffc9a8",
          ra: arm(
            "34,-172 90,-215 140,-250",
            SK[0],
            rot([0, -8, 0], "2s", 34, -172),
          ),
        }) +
        `<circle cx="470" cy="470" r="70" fill="#fffaf6" stroke="#ffd0e8" stroke-width="16"/><circle cx="470" cy="470" r="70" fill="none" stroke="#b0185f" stroke-width="16" stroke-linecap="round" stroke-dasharray="440" transform="rotate(-90 470 470)"><animate attributeName="stroke-dashoffset" values="0;440" dur="8s" repeatCount="indefinite"/></circle>${txt(470, 482, 36, "3:00")}`,
    ),
  pick: () =>
    svg(
      "0 0 640 600",
      `<ellipse cx="320" cy="440" rx="200" ry="30" fill="#e6d4ff" stroke="${PL}" stroke-width="5"/>` +
        [
          [250, "7", "#ffc9a8"],
          [330, "12", "#cdb4ff"],
          [390, "3", "#fff1a8"],
          [290, "9", "#ff9ec7"],
          [360, "5", "#ffc9a8"],
        ]
          .map(
            (n, i) =>
              `<g transform="translate(${n[0]} 460)"><g>${mv("0,40;0,-240;0,-330", `4s`, i * 0.8 + "s", "0;.7;1")}${op("0;1;1;0", "0;.15;.7;1", "4s", i * 0.8 + "s")}<circle r="38" fill="${n[2]}" stroke="${PL}" stroke-width="4"/><text y="13" text-anchor="middle" font-size="36" font-weight="700" fill="${PL}">${n[1]}</text></g></g>`,
          )
          .join("") +
        `<path d="M120,440 Q120,590 320,590 Q520,590 520,440 Q320,490 120,440Z" fill="#cdb4ff" stroke="${PL}" stroke-width="5"/>${txt(320, 555, 40, "PICK A NUMBER")}`,
    ),
  karaoke: () =>
    svg(
      "0 0 640 600",
      `<polygon points="320,0 130,570 510,570" fill="#fffaf6" opacity=".5"><animate attributeName="opacity" values=".35;.65;.35" dur="2.4s" repeatCount="indefinite"/></polygon><ellipse cx="320" cy="570" rx="230" ry="22" fill="#cdb4ff"/>` +
        [
          [70, "#b0185f"],
          [180, "#6d2fb5"],
          [470, "#b0185f"],
          [560, "#6d2fb5"],
          [120, "#ff6fa8"],
        ]
          .map((n, i) => note(n[0], i * 0.8 + "s", n[1]))
          .join("") +
        P({
          x: 320,
          y: 565,
          s: 1.5,
          top: "#ff9ec7",
          skin: SK[2],
          la: arm(
            "-34,-172 -76,-230 -92,-290",
            SK[2],
            rot([0, 14, 0], "1.4s", -34, -172),
          ),
          ra: arm("34,-172 62,-172 26,-214", SK[2]),
          extra: MIC,
        }),
    ),
  bowl: () =>
    svg(
      "0 0 640 600",
      `<ellipse cx="320" cy="572" rx="290" ry="18" fill="#e6d4ff"/>` +
        P({
          x: 470,
          y: 545,
          s: 1.15,
          skin: SK[1],
          top: "#ffc9a8",
          ra: arm(
            "34,-172 70,-215 66,-262",
            SK[1],
            rot([0, 4, 0], "1s", 34, -172),
          ),
        }) +
        `<path d="M505,238 Q546,305 587,238Z" fill="#ffc9a8" stroke="${PL}" stroke-width="4"/>` +
        `<rect x="130" y="410" width="260" height="30" rx="8" fill="#cdb4ff" stroke="${PL}" stroke-width="4"/><rect x="150" y="440" width="18" height="130" fill="${PL}"/><rect x="352" y="440" width="18" height="130" fill="${PL}"/>` +
        P({
          x: 260,
          y: 480,
          s: 1.15,
          top: "#ff9ec7",
          ra: arm(
            "34,-172 72,-215 40,-262",
            SK[0],
            rot([0, -14, 0], "0.9s", 34, -172),
          ),
        }) +
        `<rect x="130" y="400" width="260" height="14" fill="#cdb4ff" stroke="${PL}" stroke-width="4"/>` +
        [0, 0.9, 1.8]
          .map(
            (d, i) =>
              `<circle r="14" fill="${["#ff9ec7", "#fff1a8", "#cdb4ff"][i]}" stroke="${PL}" stroke-width="3"><animateMotion dur="2.7s" begin="${d}s" repeatCount="indefinite" path="M306,259 C340,70 520,70 546,245"/>${op("0;1;1;0", "0;.05;.95;1", "2.7s", d + "s")}</circle>`,
          )
          .join("") +
        `<text x="546" y="190" text-anchor="middle" font-size="44" font-weight="700" fill="#b0185f">+1${op("1;0;0", ".0;.4;1", ".9s")}</text>` +
        txt(260, 596, 22, "THROWER") +
        txt(470, 596, 22, "CATCHER"),
    ),
  tea: () =>
    svg(
      "0 0 640 600",
      [
        [170, "#ff9ec7", 0],
        [250, "#fff1a8", 0.8],
        [330, "#cdb4ff", 1.6],
      ]
        .map(
          (n) =>
            `<g transform="translate(${n[0]} 120)"><g>${mv("0,0;0,270;0,270", "2.4s", n[2] + "s", "0;.6;1")}${op("0;1;1;0", "0;.1;.62;.7", "2.4s", n[2] + "s")}<rect width="50" height="50" rx="6" fill="${n[1]}" stroke="${PL}" stroke-width="4" transform="rotate(12 25 25)"/><path d="M14,18 H36 M14,30 H30" stroke="${PL}" stroke-width="3" transform="rotate(12 25 25)"/></g></g>`,
        )
        .join("") +
        `<path d="M110,400 L430,400 L400,560 L140,560Z" fill="#ffc9a8" stroke="${PL}" stroke-width="5"/><path d="M125,450 H415 M132,500 H408 M180,400 V560 M270,400 V560 M360,400 V560" stroke="${PL}" stroke-width="3" fill="none" opacity=".4"/><path d="M140,400 Q270,260 400,400" fill="none" stroke="${PL}" stroke-width="6"/>${txt(270, 535, 34, "FUN FACTS", "#b0185f")}` +
        P({
          x: 530,
          y: 560,
          s: 1.2,
          top: "#cdb4ff",
          skin: SK[2],
          ra: arm(
            "34,-172 70,-230 50,-290",
            SK[2],
            rot([0, -8, 0], "1.6s", 34, -172),
          ),
        }) +
        `<g transform="translate(595 195)"><g>${rot([-10, 10, -10], "1.6s", 0, 0)}<rect x="-25" y="-25" width="50" height="50" rx="6" fill="#fff1a8" stroke="${PL}" stroke-width="4"/></g></g>` +
        bubble(170, 30, 320, "Who wrote this?", 34),
    ),
  ribbon: () => {
    const R = ["#ff9ec7", "#cdb4ff", "#fff1a8", "#ffc9a8", "#ff6fa8"];
    return svg(
      "0 0 640 600",
      `<ellipse cx="320" cy="580" rx="290" ry="16" fill="#e6d4ff"/>` +
        P({
          x: 240,
          y: 560,
          s: 1.25,
          top: "#cdb4ff",
          extra: `<rect x="-36" y="-236" width="72" height="20" rx="8" fill="${PL}"/>`,
          ra: `<g>${rot([-8, 12, -8], "2.4s", 34, -172)}<polyline points="34,-172 90,-120 150,-72" fill="none" stroke="${SK[0]}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><circle cx="158" cy="-66" r="14" fill="#fffaf6" stroke="${PL}" stroke-width="4"/></g>`,
        }) +
        `<rect x="150" y="470" width="470" height="30" rx="8" fill="#ffc9a8" stroke="${PL}" stroke-width="4"/><rect x="180" y="500" width="18" height="80" fill="${PL}"/><rect x="570" y="500" width="18" height="80" fill="${PL}"/>` +
        R.map(
          (c, i) =>
            `<path d="M${360 + i * 14},462 q16,-22 30,0 t30,0" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round" transform="rotate(${i * 9 - 14} ${390 + i * 14} 462)"/>`,
        ).join("") +
        `<path d="M520,440 Q555,510 590,440Z" fill="#cdb4ff" stroke="${PL}" stroke-width="4"/><g><path d="M0,0 q14,-16 28,0 t28,0" fill="none" stroke="#ff9ec7" stroke-width="8" stroke-linecap="round"/><animateMotion dur="3s" repeatCount="indefinite" path="M370,452 Q450,330 545,440"/>${op("0;1;1;0", "0;.1;.85;1", "3s")}</g>` +
        txt(320, 50, 40, "Blindfolded. Spoon only.", "#b0185f"),
    );
  },
  cups: () => {
    const cx = 320,
      cy = 390,
      rx = 230,
      ry = 80,
      N = 6;
    const path = (i) => {
      const a = (i * 2 * Math.PI) / N,
        x0 = cx + rx * Math.cos(a),
        y0 = cy + ry * Math.sin(a),
        x1 = cx - rx * Math.cos(a),
        y1 = cy - ry * Math.sin(a);
      return `M${x0},${y0} A${rx},${ry} 0 1 1 ${x1},${y1} A${rx},${ry} 0 1 1 ${x0},${y0}`;
    };
    const C = [
      "#ff9ec7",
      "#cdb4ff",
      "#ffc9a8",
      "#fff1a8",
      "#ff6fa8",
      "#e6d4ff",
    ];
    const out = 5,
      ox = cx + rx * Math.cos((out * 2 * Math.PI) / N),
      oy = cy + ry * Math.sin((out * 2 * Math.PI) / N);
    return svg(
      "0 0 640 600",
      `<ellipse cx="${cx}" cy="${cy}" rx="${rx + 30}" ry="${ry + 22}" fill="#e6d4ff"/>` +
        txt(
          320,
          60,
          38,
          "Music on…",
          "#6d2fb5",
          op("1;1;0;0", "0;.58;.6;1", "6s"),
        ) +
        txt(
          320,
          60,
          38,
          "STOP! Grab a cup!",
          "#b0185f",
          op("0;0;1;1;0", "0;.58;.6;.95;1", "6s"),
        ) +
        Array.from(
          { length: 5 },
          (_, i) =>
            `<g>${mv("0,0;0,0;0,-16;0,0;0,0", "6s", "0s", "0;.6;.66;.72;1")}<path d="M${cx - 70 + i * 35 - 14},${cy - 12} L${cx - 70 + i * 35 + 14},${cy - 12} L${cx - 70 + i * 35 + 10},${cy + 32} L${cx - 70 + i * 35 - 10},${cy + 32}Z" fill="${C[i]}" stroke="${PL}" stroke-width="3"/></g>`,
        ).join("") +
        Array.from(
          { length: N },
          (_, i) =>
            `<g>${i === out ? op("1;1;.15;.15;1", "0;.62;.7;.97;1", "6s") : ""}<animateMotion dur="6s" repeatCount="indefinite" path="${path(i)}" keyPoints="0;1;1" keyTimes="0;.6;1" calcMode="linear"/>${P({ x: 0, y: 0, s: 0.34, skin: SK[i % 3], top: C[i], hat: i % 2 === 0 })}</g>`,
        ).join("") +
        txt(
          ox,
          oy - 120,
          34,
          "OUT!",
          "#b0185f",
          op("0;0;1;1;0", "0;.64;.7;.95;1", "6s"),
        ),
    );
  },
  colors: () => {
    const C = [
        "#ff9ec7",
        "#cdb4ff",
        "#ffc9a8",
        "#fff1a8",
        "#a8d8ff",
        "#b8f0d0",
      ],
      N = ["PINK", "LILAC", "PEACH", "YELLOW", "BLUE", "MINT"],
      X = (i) => 70 + i * 100,
      calls = [0, 3, 1],
      H = [
        [2, 1, 0],
        [4, 2, 3],
        [5, 5, 4],
      ];
    const ph = (p, inner) =>
      `<g opacity="0">${inner}<animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.02;.3;.333;1" dur="9s" begin="${p * 3}s" repeatCount="indefinite"/></g>`;
    return svg(
      "0 0 640 600",
      `<rect x="30" y="540" width="580" height="26" rx="8" fill="${PL}"/>` +
        C.map(
          (c, i) =>
            `<path d="M${X(i) - 34},450 L${X(i) + 34},450 L${X(i) + 26},540 L${X(i) - 26},540Z" fill="${c}" stroke="${PL}" stroke-width="4"/>`,
        ).join("") +
        calls
          .map((c, p) =>
            ph(
              p,
              `<text x="${X(c)}" y="425" text-anchor="middle" font-size="36" font-weight="700" fill="#b0185f">NO!</text>`,
            ),
          )
          .join("") +
        calls
          .map((c, p) =>
            ph(p, bubble(110, 40, 420, "Touch anything but " + N[c] + "!", 30)),
          )
          .join("") +
        [0, 1, 2]
          .map(
            (k) =>
              `<g><animateTransform attributeName="transform" type="translate" values="${H[
                k
              ]
                .map((h) => X(h) + ",0")
                .concat(X(H[k][0]) + ",0")
                .join(
                  ";",
                )}" keyTimes="0;.333;.667;1" calcMode="discrete" dur="9s" repeatCount="indefinite"/><line x1="0" y1="260" x2="0" y2="425" stroke="${SK[k]}" stroke-width="18" stroke-linecap="round"/><circle cx="0" cy="432" r="26" fill="${SK[k]}"/></g>`,
          )
          .join(""),
    );
  },
  charades: () => {
    const W = ["JOLLOF", "OKADA", "OWAMBE"];
    return svg(
      "0 0 640 600",
      `<ellipse cx="320" cy="580" rx="290" ry="16" fill="#e6d4ff"/>` +
        `<rect x="250" y="30" width="370" height="170" rx="22" fill="#fffaf6" stroke="${PL}" stroke-width="5"/>` +
        W.map(
          (w, i) =>
            `<text x="435" y="135" text-anchor="middle" font-size="64" font-weight="700" fill="#6d2fb5" opacity="0">${w}<animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;${i / 3 + 0.001};${i / 3 + 0.03};${(i + 1) / 3 - 0.04};${(i + 1) / 3 - 0.02};1" dur="7.5s" repeatCount="indefinite"/></text>`,
        ).join("") +
        P({ x: 120, y: 560, s: 1.2, back: true, top: "#ff9ec7" }) +
        txt(120, 596, 22, "BACK TO SCREEN") +
        P({
          x: 370,
          y: 560,
          s: 0.85,
          skin: SK[1],
          top: "#fff1a8",
          ra: arm(
            "34,-172 80,-215 90,-270",
            SK[1],
            rot([0, -14, 0], ".8s", 34, -172),
          ),
        }) +
        P({
          x: 540,
          y: 560,
          s: 0.85,
          skin: SK[2],
          top: "#ffc9a8",
          la: arm(
            "-34,-172 -80,-215 -90,-270",
            SK[2],
            rot([0, 14, 0], ".8s", -34, -172, ".4s"),
          ),
        }) +
        `<g>${op("0;1;1;0", "0;.1;.9;1", "3s")}${bubble(250, 215, 250, "Spicy red rice!", 26)}</g>` +
        `<g>${op("0;1;1;0", "0;.1;.9;1", "3s", "1.5s")}${bubble(380, 285, 230, "Owambe food!", 26)}</g>`,
    );
  },
};
function confetti(el) {
  const C = ["#ff9ec7", "#b48cff", "#ffb48f", "#ffd966"];
  for (let i = 0; i < 30; i++) {
    const e = document.createElement("i");
    e.style.cssText = `left:${Math.random() * 98}%;animation-delay:-${(Math.random() * 7).toFixed(1)}s;animation-duration:${(5 + Math.random() * 4).toFixed(1)}s;background:${C[i % 4]}`;
    el.appendChild(e);
  }
}
