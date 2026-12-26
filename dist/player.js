import {
  teamLogo,
  a as t,
  b as k,
  c as y,
  d as N,
  e as R,
  f as E,
  g as v,
  h as pe,
  i as me,
  k as P,
  l as Le,
  m as fe,
  n as _e,
  o as L,
  p as Ae,
} from "./shared.js";
import { authCard, continueCard, gamesCard, homeCard, shopGrid } from "./account.js";
var se = ["#D4952B", "#4A7BA6", "#6E7A3A", "#8E3415", "#4A2F63", "#2E8B8B", "#C2577A", "#D7192F"],
  ae = [
    { id: "stork", name: "Laylak the Stork", unlock: null },
    { id: "camel", name: "Karvon the Camel", unlock: null },
    { id: "owl", name: "Boyqush the Owl", unlock: null },
    { id: "fox", name: "Tulki the Fox", unlock: null },
    { id: "cat", name: "Mushuk the Cat", unlock: null },
    { id: "robot", name: "Robo-7", unlock: null },
    { id: "leopard", name: "Qor the Snow Leopard", unlock: { level: 3 } },
    { id: "yeti", name: "Chilla the Mountain Yeti", unlock: { badge: "streak5" } },
    { id: "humo", name: "Humo the Golden Bird", unlock: { badge: "champion" } },
  ],
  he = [
    { id: "none", name: "Nothing", unlock: null },
    { id: "doppi", name: "Doppi", unlock: null },
    { id: "glasses", name: "Reading glasses", unlock: null },
    { id: "headphones", name: "Headphones", unlock: { badge: "streak3" } },
    { id: "bolt", name: "Lightning badge", unlock: { badge: "lightning" } },
    { id: "medal", name: "Team medal", unlock: { badge: "team_win" } },
    { id: "crown", name: "Crown", unlock: { badge: "podium" } },
    { id: "gradcap", name: "Graduation cap", unlock: { level: 5 } },
    { id: "halo", name: "Star halo", unlock: { badge: "perfect" } },
  ],
  D = {
    streak3: { name: "On fire", how: "3 correct answers in a row" },
    streak5: { name: "Unstoppable", how: "5 correct answers in a row" },
    lightning: { name: "Lightning", how: "fastest correct answer on a question" },
    podium: { name: "Podium", how: "finish in the top 3" },
    champion: { name: "Champion", how: "win a game" },
    perfect: { name: "Perfect game", how: "every answer correct (5+ questions)" },
    team_win: { name: "Team victory", how: "be on the winning team" },
    mvp: { name: "Team MVP", how: "top scorer of the winning team" },
  },
  Y = [0, 3, 8, 15, 25, 40, 60, 85, 115, 150, 200];
function oe(e) {
  let n = 1;
  for (let s = 0; s < Y.length; s++) e >= Y[s] && (n = s + 1);
  return n;
}
function ie(e, n) {
  return e.unlock
    ? e.unlock.level
      ? oe(n.xp || 0) >= e.unlock.level
      : e.unlock.badge
        ? (n.badges || []).includes(e.unlock.badge)
        : !1
    : !0;
}
function qe(e) {
  return e.unlock
    ? e.unlock.level
      ? `Reach level ${e.unlock.level}`
      : `Earn "${D[e.unlock.badge].name}": ${D[e.unlock.badge].how}`
    : "";
}
var u = {
  token: null,
  view: null,
  active: !1,
  exam: !1,
  away: !1,
  wasFull: !1,
  enteredFs: !1,
  lastCopy: 0,
  wm: null,
  gate: null,
  wmFor: "",
  fsRefused: !1,
};
function O(e) {
  if (u.token)
    try {
      fetch(`${Le}/rest/v1/rpc/arena_flag`, {
        method: "POST",
        keepalive: !0,
        headers: { "Content-Type": "application/json", apikey: fe, Authorization: `Bearer ${fe}` },
        body: JSON.stringify({ p_token: u.token, p_kind: e }),
      }).catch(() => {});
    } catch {}
}
var Pe = () => !!(document.fullscreenEnabled && document.documentElement.requestFullscreen),
  Me = () => window.matchMedia("(pointer: fine)").matches && !/Android|iPhone|iPad|iPod/i.test(navigator.userAgent),
  ot = () => !document.hidden && document.hasFocus();
function ge() {
  !u.active || u.away || ((u.away = !0), document.body.classList.add("veiled"), O("leave"));
}
function Ne() {
  u.away && ((u.away = !1), document.body.classList.remove("veiled"), u.active && O("back"));
}
function it(e, n) {
  let s = `${e}|${n}`;
  if (u.wm && u.wmFor === s) return u.wm;
  let i = document.createElement("canvas");
  ((i.width = 360), (i.height = 220));
  let o = i.getContext("2d");
  (o.translate(180, 110),
    o.rotate(-Math.PI / 8),
    (o.font = "600 17px Inter, system-ui, sans-serif"),
    (o.textAlign = "center"),
    (o.fillStyle = "rgba(160,160,170,0.13)"),
    o.fillText(`${e} \xB7 PIN ${n}`, 0, 0),
    o.fillText(new Date().toLocaleDateString(), 0, 24));
  let r = u.wm || t("div", { class: "watermark", "aria-hidden": "true" });
  return ((r.style.backgroundImage = `url(${i.toDataURL()})`), (u.wm = r), (u.wmFor = s), r);
}
function rt() {
  if (u.gate) return u.gate;
  let e = t(
    "button",
    {
      class: "btn gold",
      type: "button",
      onclick: async () => {
        try {
          (await document.documentElement.requestFullscreen({ navigationUI: "hide" }), (u.enteredFs = !0));
        } catch {
          ((u.fsRefused = !0), (u.exam = !1), be());
        }
      },
    },
    "Enter full screen",
  );
  return (
    (u.gate = t(
      "div",
      { class: "fsgate", role: "dialog", "aria-modal": "true", "aria-labelledby": "fsgate-h" },
      t(
        "div",
        { class: "fsgate-box card" },
        t("h2", { id: "fsgate-h", text: "Full screen is required" }),
        t("p", {
          text: "This test runs in full screen. Leaving full screen, switching tabs or apps, and pressing PrtScn are recorded and shown to your teacher.",
        }),
        e,
      ),
    )),
    u.gate
  );
}
function be() {
  let e = u.view;
  if ((document.body.classList.toggle("guarded", u.active), u.active)) {
    let s = it(e.me.name, e.pin);
    s.isConnected || document.body.append(s);
  } else u.wm && u.wm.isConnected && u.wm.remove();
  if (u.active && u.exam && !document.fullscreenElement) {
    let s = rt();
    s.isConnected || document.body.append(s);
  } else u.gate && u.gate.isConnected && u.gate.remove();
  u.active || ((u.away = !1), document.body.classList.remove("veiled"));
}
function H(e, n) {
  var i;
  let s = u.active;
  ((u.view = e),
    (u.token = n),
    (u.active = !!(e && e.state === "question" && !(e.pace === "self" && e.me && e.me.finished))),
    (u.exam = u.active && !!e.examMode && Pe() && Me() && !u.fsRefused),
    u.active && !s && ((u.wasFull = !!document.fullscreenElement), O("back"), ot() || ge()),
    !u.active &&
      s &&
      u.enteredFs &&
      document.fullscreenElement &&
      ((i = document.exitFullscreen) == null || i.call(document).catch(() => {}), (u.enteredFs = !1)),
    be());
}
var Re = () => Pe() && Me();
document.addEventListener("visibilitychange", () => {
  document.hidden ? ge() : document.hasFocus() && Ne();
});
window.addEventListener("blur", () => {
  setTimeout(() => {
    document.hasFocus() || ge();
  }, 0);
});
window.addEventListener("focus", () => {
  document.hidden || Ne();
});
window.addEventListener("pagehide", () => {
  u.active && !u.away && O("leave");
});
document.addEventListener("fullscreenchange", () => {
  (document.fullscreenElement ? (u.wasFull = !0) : u.active && u.exam && u.wasFull && ((u.wasFull = !1), O("fs_exit")), be());
});
document.addEventListener("keyup", (e) => {
  var n;
  if (u.active && (e.key === "PrintScreen" || e.code === "PrintScreen")) {
    O("printscreen");
    try {
      (n = navigator.clipboard) == null || n.writeText(" ").catch(() => {});
    } catch {}
  }
});
var lt = (e) => {
  var n;
  u.active &&
    ((e.target && e.target.closest && e.target.closest("input, textarea")) ||
      ((e.type === "selectstart" || e.type === "contextmenu") &&
        e.target &&
        (n = e.target.nodeType === 1 ? e.target : e.target.parentElement) != null &&
        n.closest(".hlable")) ||
      (e.preventDefault(),
      (e.type === "copy" || e.type === "cut") && Date.now() - u.lastCopy > 3e3 && ((u.lastCopy = Date.now()), O("copy"))));
};
for (let e of ["copy", "cut", "contextmenu", "selectstart", "dragstart"]) document.addEventListener(e, lt);
var ke = [
  ["c1", "Yellow"],
  ["c2", "Blue"],
  ["c3", "Pink"],
];
function Fe(e) {
  let n = `arena:ann:${e}`,
    s;
  try {
    s = JSON.parse(localStorage.getItem(n) || "{}") || {};
  } catch {
    s = {};
  }
  ((s.hl = s.hl || {}), (s.x = s.x || {}), (s.r = s.r || {}));
  let i = () => {
    try {
      localStorage.setItem(n, JSON.stringify(s));
    } catch {}
  };
  return {
    hl: (o) => s.hl[o] || [],
    setHl: (o, r) => {
      (r.length ? (s.hl[o] = r) : delete s.hl[o], i());
    },
    crossed: (o) => s.x[o] || [],
    isCrossed: (o, r) => (s.x[o] || []).includes(r),
    toggleCross: (o, r) => {
      let l = new Set(s.x[o] || []);
      (l.has(r) ? l.delete(r) : l.add(r), (s.x[o] = [...l]), s.x[o].length || delete s.x[o], i());
    },
    uncross: (o, r) => {
      s.x[o] && ((s.x[o] = s.x[o].filter((l) => l !== r)), s.x[o].length || delete s.x[o], i());
    },
    flagged: (o) => !!s.r[o],
    toggleFlag: (o) => {
      (s.r[o] ? delete s.r[o] : (s.r[o] = 1), i());
    },
    flaggedList: () =>
      Object.keys(s.r)
        .map(Number)
        .sort((o, r) => o - r),
    clear: () => {
      s = { hl: {}, x: {}, r: {} };
      try {
        localStorage.removeItem(n);
      } catch {}
    },
  };
}
function ct(e) {
  let n = [],
    s = document.createTreeWalker(e, NodeFilter.SHOW_TEXT),
    i = 0,
    o;
  for (; (o = s.nextNode());) (n.push([o, i]), (i += o.nodeValue.length));
  return n;
}
function Ie(e, n) {
  if (!n.length) return;
  let s = [...n].map((i, o) => ({ ...i, i: o })).sort((i, o) => i.s - o.s);
  for (let [i, o] of ct(e)) {
    let r = o + i.nodeValue.length,
      l = s.filter((p) => p.s < r && p.e > o);
    if (!l.length) continue;
    let c = document.createDocumentFragment(),
      d = o;
    for (let p of l) {
      let m = Math.max(p.s, o),
        b = Math.min(p.e, r);
      m > d && c.append(i.nodeValue.slice(d - o, m - o));
      let w = t(
        "mark",
        { class: `hl ${p.c}${p.n ? " noted" : ""}`, "data-h": String(p.i), tabindex: "0" },
        i.nodeValue.slice(m - o, b - o),
      );
      (p.n && w.setAttribute("aria-label", `highlighted, note: ${p.n}`), c.append(w), (d = b));
    }
    (d < r && c.append(i.nodeValue.slice(d - o)), i.replaceWith(c));
  }
}
function F(e, n, s, i, { readOnly: o = !1 } = {}) {
  return (
    e.classList.add("hlable"),
    (e.dataset.hlkey = s),
    (e._raw = n),
    (e._store = i),
    (e._ro = o),
    e.replaceChildren(N(n)),
    Ie(e, i.hl(s)),
    e
  );
}
function re(e) {
  (e.replaceChildren(N(e._raw)), Ie(e, e._store.hl(e.dataset.hlkey)));
}
function dt(e, n) {
  let s = document.createRange();
  (s.selectNodeContents(e), s.setEnd(n.startContainer, n.startOffset));
  let i = s.toString().length;
  return [i, i + n.toString().length];
}
function Oe(e, n, s, i, o) {
  let r = e._store,
    l = e.dataset.hlkey,
    c = [];
  for (let d of r.hl(l)) {
    if (d.e <= n || d.s >= s) {
      c.push(d);
      continue;
    }
    (d.s < n && c.push({ ...d, e: n }), d.e > s && c.push({ ...d, s, n: d.s < n ? "" : d.n }));
  }
  return (
    c.push({ s: n, e: s, c: i, n: o || "" }),
    r.setHl(
      l,
      c.sort((d, p) => d.s - p.s),
    ),
    re(e),
    c.findIndex((d) => d.s === n && d.e === s)
  );
}
var C = null,
  M = null,
  $ = null;
function S() {
  (C == null || C.remove(),
    M == null || M.remove(),
    (C = M = null),
    document.querySelectorAll("mark.hl.on").forEach((e) => e.classList.remove("on")));
}
function le(e, n, s = !1) {
  document.body.append(e);
  let i = e.offsetWidth,
    o = e.offsetHeight,
    r = n.left + n.width / 2 - i / 2 + scrollX;
  r = Math.max(8 + scrollX, Math.min(r, scrollX + innerWidth - i - 8));
  let l = s || n.top < o + 70 ? n.bottom + 10 + scrollY : n.top - o - 10 + scrollY;
  ((e.style.left = `${r}px`), (e.style.top = `${l}px`));
}
var B = (e, n, s, i = "") =>
  t("button", { type: "button", class: i, title: n, "aria-label": n, onmousedown: (o) => o.preventDefault(), onclick: s }, e);
function ut(e, n, s, i) {
  S();
  let o = (r) => {
    var l;
    (Oe(e, n, s, r), (l = getSelection()) == null || l.removeAllRanges(), S());
  };
  ((C = t(
    "div",
    { class: "hlbar", role: "toolbar", "aria-label": "Highlight" },
    ke.map(([r, l]) => B("", `Highlight ${l.toLowerCase()}`, () => o(r), `sw ${r}`)),
    B(t("u", { text: "U" }), "Underline", () => o("ln")),
    t("span", { class: "sep" }),
    B("\u270E Note", "Highlight and add a note", () => {
      var c;
      let r = e.textContent.slice(n, s);
      (c = getSelection()) == null || c.removeAllRanges();
      let l = Oe(e, n, s, "c1");
      xe(e, l, r, i);
    }),
  )),
    le(C, i));
}
function pt(e, n, s) {
  S();
  let i = e._store,
    o = e.dataset.hlkey,
    r = i.hl(o),
    l = r[n];
  if (!l) return;
  e.querySelectorAll(`mark[data-h="${n}"]`).forEach((d) => d.classList.add("on"));
  let c = (d) => {
    ((r[n] = { ...l, c: d }), i.setHl(o, r), re(e), S());
  };
  ((C = t(
    "div",
    { class: "hlbar", role: "toolbar", "aria-label": "Edit highlight" },
    ke.map(([d, p]) => B("", `Make it ${p.toLowerCase()}`, () => c(d), `sw ${d}`)),
    B(t("u", { text: "U" }), "Underline instead", () => c("ln")),
    t("span", { class: "sep" }),
    B(l.n ? "\u270E Edit note" : "\u270E Note", l.n ? "Edit the note" : "Add a note", () =>
      xe(e, n, e.textContent.slice(l.s, l.e), s),
    ),
    B("\u{1F5D1}", "Remove this highlight", () => {
      (r.splice(n, 1), i.setHl(o, r), re(e), S());
    }),
  )),
    C.querySelectorAll(".sw").forEach((d, p) => d.setAttribute("aria-pressed", String(ke[p][0] === l.c))),
    le(C, s));
}
function xe(e, n, s, i) {
  S();
  let o = e._store,
    r = e.dataset.hlkey,
    l = o.hl(r),
    c = l[n];
  if (!c) return;
  let d = t("textarea", { "aria-label": "Your note", maxlength: "500", placeholder: "Type a note for yourself\u2026" });
  d.value = c.n || "";
  let p = (m) => {
    let b = o.hl(r);
    (b[n] && ((b[n] = { ...b[n], n: m }), o.setHl(r, b), re(e)), S());
  };
  ((M = t(
    "div",
    { class: "notepop", role: "dialog", "aria-label": "Note" },
    t("div", { class: "quote", text: `\u201C${s.trim()}\u201D` }),
    d,
    t(
      "div",
      { class: "row" },
      t("button", { type: "button", class: "btn ghost small", onclick: () => p("") }, c.n ? "Delete note" : "Cancel"),
      t("button", { type: "button", class: "btn small", onclick: () => p(d.value.trim().slice(0, 500)) }, "Save note"),
    ),
  )),
    d.addEventListener("keydown", (m) => {
      (m.key === "Escape" && S(), m.key === "Enter" && (m.ctrlKey || m.metaKey) && p(d.value.trim().slice(0, 500)));
    }),
    le(M, i, !0),
    d.focus());
}
var Be = 0;
function mt() {
  (clearTimeout(Be),
    (Be = setTimeout(() => {
      var r;
      let e = getSelection();
      if (!e || e.isCollapsed || !e.rangeCount) return;
      let n = e.getRangeAt(0),
        s =
          (r = n.commonAncestorContainer.nodeType === 1 ? n.commonAncestorContainer : n.commonAncestorContainer.parentElement) ==
          null
            ? void 0
            : r.closest(".hlable");
      if (!s || s._ro) return;
      let [i, o] = dt(s, n);
      o - i < 1 || !n.toString().trim() || ut(s, i, o, n.getBoundingClientRect());
    }, 250)));
}
document.addEventListener("selectionchange", mt);
document.addEventListener("click", (e) => {
  var i, o;
  if (e.target.closest(".hlbar, .notepop")) return;
  let n = e.target.closest("mark.hl"),
    s = n == null ? void 0 : n.closest(".hlable");
  if (n && s && (((i = getSelection()) == null ? void 0 : i.isCollapsed) ?? !0)) {
    let r = Number(n.dataset.h),
      l = s._store.hl(s.dataset.hlkey)[r];
    if (s._ro) {
      l != null && l.n && je(n, l.n);
      return;
    }
    if (l != null && l.n && !C) {
      xe(s, r, s.textContent.slice(l.s, l.e), n.getBoundingClientRect());
      return;
    }
    pt(s, r, n.getBoundingClientRect());
    return;
  }
  ((C && (o = getSelection()) != null && o.isCollapsed) || (M && !e.target.closest(".notepop"))) && S();
});
document.addEventListener("keydown", (e) => {
  var n, s;
  (e.key === "Escape" && S(),
    (e.key === "Enter" || e.key === " ") &&
      (s = (n = e.target).matches) != null &&
      s.call(n, "mark.hl") &&
      (e.preventDefault(), e.target.click()));
});
function je(e, n) {
  ($ == null || $.remove(),
    ($ = t("div", { class: "notetip", role: "tooltip", text: n })),
    le($, e.getBoundingClientRect()),
    setTimeout(() => {
      ($ == null || $.remove(), ($ = null));
    }, 3e3));
}
document.addEventListener("mouseover", (e) => {
  var o, r;
  let n = (r = (o = e.target).closest) == null ? void 0 : r.call(o, "mark.hl.noted");
  if (!n || C || M) return;
  let s = n.closest(".hlable"),
    i = s == null ? void 0 : s._store.hl(s.dataset.hlkey)[Number(n.dataset.h)];
  i != null && i.n && je(n, i.n);
});
document.addEventListener("mouseout", (e) => {
  var n, s;
  (s = (n = e.target).closest) != null && s.call(n, "mark.hl.noted") && $ && ($.remove(), ($ = null));
});
var Ue = S;
var T = document.getElementById("main"),
  Ce = document.getElementById("top-right"),
  He = "arena:profile";
function ft() {
  try {
    return {
      name: "",
      avatar: { c: "stork", a: "none", col: se[0] },
      xp: 0,
      badges: [],
      games: 0,
      applied: [],
      ...JSON.parse(localStorage.getItem(He) || "{}"),
    };
  } catch {
    return { name: "", avatar: { c: "stork", a: "none", col: se[0] }, xp: 0, badges: [], games: 0, applied: [] };
  }
}
var f = { ...ft(), xp: 0, balance: 0, badges: [], games: 0, shop: [], history: [], loaded: !1 },
  old = { name: f.name, avatar: f.avatar },
  saveT = null,
  // Save the nickname and picture to the account shortly after a change.
  de = () => {
    (clearTimeout(saveT), (saveT = setTimeout(saveLook, 700)));
  },
  ht = new URLSearchParams(location.search),
  a = {
    pin: (ht.get("pin") || "").replace(/\D/g, "").slice(0, 6),
    lobby: null,
    team: null,
    view: null,
    joined: !1,
    token: null,
    selected: null,
    lastState: null,
    lastQ: -1,
    stopTimer: null,
    kicked: !1,
    step: "pin",
    unlisten: null,
    ticked: -1,
    idx: 0,
    navOpen: !1,
    picks: {},
    fb: null,
    busyUntil: 0,
    working: !1,
    confirmSubmit: !1,
    pend: null,
  },
  K = (e) => `arena:token:${e}`,
  A = {
    get(e) {
      try {
        return localStorage.getItem(e);
      } catch {
        return null;
      }
    },
    set(e, n) {
      try {
        localStorage.setItem(e, n);
      } catch {}
    },
    del(e) {
      try {
        localStorage.removeItem(e);
      } catch {}
    },
  },
  q = _e({ persist: !1 }),
  acct = _e({ persist: !0, key: "arena-student" }),
  ue = (e) => `arena:picks:${e}:${uid}`;
// Which account is signed in on this phone. Unchecked choices and highlights are stored per account, so a shared phone never mixes them.
var uid = "",
  owner = (e) => `arena:owner:${e}`;
function gt() {
  try {
    a.picks = JSON.parse(A.get(ue(a.pin)) || "{}") || {};
  } catch {
    a.picks = {};
  }
}
function U() {
  A.set(ue(a.pin), JSON.stringify(a.picks));
}
async function saveLook() {
  if (!saveT) return;
  (clearTimeout(saveT), (saveT = null));
  let e = await L(acct, "arena_save_look", { p_name: f.name, p_avatar: f.avatar });
  e.error && v(e.error);
}
function applyMe(e) {
  f = {
    ...f,
    name: e.nickname || f.name || old.name || "",
    avatar: e.nickname ? e.avatar : { ...e.avatar, ...old.avatar },
    xp: e.earned,
    balance: e.balance,
    badges: e.badges,
    games: e.games,
    shop: e.shop,
    history: e.history,
    active: e.active,
    loaded: !0,
  };
}
async function loadMe() {
  let e = await L(acct, "arena_me");
  return (e.data && applyMe(e.data), e);
}
async function signOut() {
  (await saveLook(), await acct.auth.signOut({ scope: "local" }));
  try {
    localStorage.removeItem(He);
  } catch {}
  location.href = "/";
}
// After signing in (or on opening the page while signed in): load the account, then carry on to the game or the home screen.
// `auto` is false when another phone took over the game, so two phones don't keep taking it from each other.
async function enter(auto = !0) {
  k(T, t("p", { class: "muted", text: "Loading your account\u2026" }));
  let { data: e } = await acct.auth.getSession();
  if (!e.session) return ((uid = ""), (a.step = "auth"), z());
  uid = e.session.user.id;
  let n = await loadMe();
  if (n.error) {
    k(
      T,
      t(
        "div",
        { class: "card join-card" },
        t("h1", { text: "Your account didn't load" }),
        t("p", { class: "muted", text: n.error }),
        t("div", { class: "acct-actions" }, [
          t("button", { class: "btn", type: "button", onclick: enter }, "Try again"),
          t("button", { class: "btn ghost", type: "button", onclick: signOut }, "Sign out"),
        ]),
      ),
    );
    return;
  }
  let s = f.active;
  if (s && auto && (s.pin === a.pin || (!a.pin && s.running)) && (await resume())) return;
  if (openShop) return ((openShop = !1), (j = "p"), (a.step = f.name ? "avatar" : "name"), z());
  ((a.step = "pin"), z(), a.pin.length === 6 && !(s && s.pin === a.pin) && Qe());
}
async function resume() {
  return ((a.pin = f.active.pin), await yt());
}
async function buy(e) {
  await saveLook();
  let n = await L(acct, "arena_buy", { p_item: e.id });
  if (n.error) return v(n.error);
  (applyMe(n.data), v(`${e.name} is yours!`), G());
}
var openShop = new URLSearchParams(location.search).get("view") === "shop";
var We = (e) => new Promise((n) => setTimeout(n, e)),
  h = Fe(`${a.pin}:`),
  I = A.get("arena:hideclock") === "1",
  Ge = (e) => String(e || "").replace(/\s*·.*$/, ""),
  bt = (e) => {
    let n = Math.max(0, Math.ceil(e / 1e3));
    return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;
  };
async function Qe() {
  let e = await L(q, "arena_lobby_info", { p_pin: a.pin });
  if (e.error) return $e(e.error);
  if (!e.data.ok) return $e("No game with that PIN. Check the number on the screen.");
  ((a.lobby = e.data), (a.step = f.name ? "avatar" : "name"), z());
}
var _ = null,
  kt = () =>
    !!(_ && _.pin === a.pin && a.view && a.view.pace === "self" && a.view.state === "question" && _.total === a.view.total);
function V(e) {
  (e.questions
    ? (_ = { pin: e.pin, total: e.total, list: e.questions })
    : e.pace === "self" && e.state === "question" && _ && _.pin === e.pin && _.total === e.total && (e.questions = _.list),
    (e._at = performance.now()),
    (a.view = e));
}
var Se = "arena_answer_lite",
  W = null,
  we = !1;
function x() {
  return a.token
    ? W
      ? ((we = !0), W)
      : ((W = xt().finally(() => {
          ((W = null), we && ((we = !1), x()));
        })),
        W)
    : Promise.resolve();
}
async function xt() {
  let e = await L(q, "arena_player_state", { p_token: a.token, p_lite: kt() });
  if (e.data && e.data.kicked) return wt();
  if (e.error)
    return e.error === "Please join again."
      ? (H(null, null),
        A.del(K(a.pin)),
        (a.token = null),
        (a.joined = !1),
        (a.step = "pin"),
        v("This game ended or was opened on another phone."),
        enter(!1))
      : v(e.error);
  if (
    e.data.pace === "self" &&
    e.data.state === "question" &&
    !e.data.questions &&
    !(_ && _.pin === e.data.pin && _.total === e.data.total)
  ) {
    let n = await L(q, "arena_player_state", { p_token: a.token, p_lite: !1 });
    n.data && !n.error && (e.data = n.data);
  }
  (V(e.data), !(performance.now() < a.busyUntil || a.working) && g());
}
function Xe() {
  a.unlisten && a.unlisten();
  let e;
  a.unlisten = Ae(
    q,
    a.pin,
    (n) => {
      let s = a.view;
      if (s && s.pace === "self" && n.state === s.state) {
        s.me.finished &&
          !a.pend &&
          (a.pend = setTimeout(
            () => {
              ((a.pend = null), x());
            },
            1500 + Math.random() * 1500,
          ));
        return;
      }
      if (!s || n.state !== s.state || n.q !== s.qIndex) {
        (clearTimeout(a.stagger), (a.stagger = setTimeout(x, Math.random() * 800)));
        return;
      }
      (s.state === "question" || s.state === "lobby") &&
        ((s.answeredCount = n.answered), (s.playerCount = n.players), clearTimeout(e), (e = setTimeout(g, 120)));
    },
    (n) => {
      n ? x() : a.joined && (Ce.textContent = "Reconnecting\u2026");
    },
  );
}
function wt() {
  ((a.kicked = !0),
    (a.joined = !1),
    A.del(K(a.pin)),
    H(null, null),
    a.unlisten && a.unlisten(),
    k(
      T,
      t(
        "div",
        { class: "screen center" },
        t("h2", { text: "You were removed from this game" }),
        t("p", { class: "muted", text: "Ask your teacher if this was a mistake." }),
      ),
    ));
}
document.addEventListener("visibilitychange", () => {
  document.hidden || x();
});
var De = 0;
setInterval(
  () => {
    if (!a.joined || document.hidden) return;
    De++;
    let e = a.view;
    ((e && e.pace === "self" && e.state === "question" && e.me && e.me.finished) || De % 2 === 0) && x();
  },
  5e3 + Math.floor(Math.random() * 1e3),
);
var X = null;
function $e(e) {
  X ? (X.textContent = e) : v(e);
}
function chip() {
  k(
    Ce,
    f.loaded
      ? t(
          "button",
          {
            class: "me chip",
            type: "button",
            "aria-label": `${f.balance} XP. Open my picture and shop`,
            onclick: () => {
              ((a.step = f.name ? "avatar" : "name"), z());
            },
          },
          y(P(f.avatar, 34)),
          t("span", { class: "score", text: `${E(f.balance)} XP` }),
        )
      : null,
  );
}
function z() {
  if ((chip(), a.step === "auth")) return k(T, authCard(acct, enter, a.pin));
  if (a.step === "games") {
    return k(
      T,
      gamesCard(f, () => {
        ((a.step = "pin"), z());
      }),
    );
  }
  if (a.step === "pin") {
    a.lobby = null;
    X = t("p", { class: "err", role: "alert" });
    let e = t("input", {
      id: "pin",
      class: "pin-input",
      inputmode: "numeric",
      autocomplete: "off",
      maxlength: "6",
      value: a.pin,
      placeholder: "000000",
    });
    k(
      T,
      f.active ? continueCard(f.active, resume) : null,
      t(
        "form",
        {
          class: "card join-card rise",
          onsubmit: (n) => {
            if ((n.preventDefault(), (a.pin = e.value.replace(/\D/g, "").slice(0, 6)), a.pin.length !== 6))
              return $e("The PIN has 6 digits.");
            ((X.textContent = ""), Qe());
          },
        },
        t("h1", { text: "Join a game" }),
        t("p", { class: "muted", text: "Type the PIN shown on your teacher's screen." }),
        t("div", { class: "field" }, t("label", { for: "pin", text: "Game PIN" }), e),
        X,
        t("button", { class: "btn gold", type: "submit", style: { width: "100%" } }, "Next"),
      ),
      homeCard(f, {
        look: () => {
          ((a.step = f.name ? "avatar" : "name"), z());
        },
        games: () => {
          ((a.step = "games"), z());
        },
        signOut,
      }),
    );
    return;
  }
  if (a.step === "name") {
    let e = t("p", { class: "err", role: "alert" }),
      n = t("input", { id: "nick", maxlength: "16", autocomplete: "nickname", value: f.name, placeholder: "e.g. Aziz_07" });
    (k(
      T,
      t(
        "form",
        {
          class: "card join-card rise",
          onsubmit: (s) => {
            s.preventDefault();
            let i = n.value.trim();
            if (!i) {
              e.textContent = "Please type a nickname.";
              return;
            }
            ((f.name = i), de(), (a.step = "avatar"), z());
          },
        },
        t("h1", { text: "Your nickname" }),
        t("p", { class: "muted", text: "This is what everyone sees on the leaderboard. Keep it friendly." }),
        t("div", { class: "field" }, t("label", { for: "nick", text: "Nickname (max 16 characters)" }), n),
        e,
        t("button", { class: "btn gold", type: "submit", style: { width: "100%" } }, "Next"),
      ),
    ),
      n.focus());
    return;
  }
  G();
}
var j = "c";
var plain = (e) => ({ c: e.c, a: e.a, col: e.col }),
  picked = null;
function G() {
  chip();
  let e = oe(f.xp),
    n = Y[e] ?? null,
    s = Y[e - 1] ?? 0,
    i = n ? Math.round(((f.xp - s) / (n - s)) * 100) : 100,
    o = t("div", { class: "lockmsg hidden", role: "status" }),
    r = t("div", { class: "big-avatar" }, y(P(f.avatar, 108))),
    l =
      j === "p"
        ? shopGrid(f, picked, {
            pick: (p) => {
              (p.owned ? ((f.avatar = { ...plain(f.avatar), p: p.id }), (picked = null), de()) : (picked = p.id), G());
            },
            buy,
          })
        : j === "col"
          ? t(
              "div",
              { class: "grid-pick" },
              se.map((p) => {
                let m = t("button", {
                  class: "swatch",
                  type: "button",
                  "aria-label": `Colour ${p}`,
                  "aria-pressed": String(!f.avatar.p && f.avatar.col === p),
                  onclick: () => {
                    ((f.avatar = { ...plain(f.avatar), col: p }), de(), G());
                  },
                });
                return ((m.style.background = p), m);
              }),
            )
          : t(
              "div",
              { class: "grid-pick" },
              (j === "c" ? ae : he).map((p) => {
                let m = ie(p, f),
                  b = j === "c" ? { ...plain(f.avatar), c: p.id } : { ...plain(f.avatar), a: p.id },
                  w = !f.avatar.p && (j === "c" ? f.avatar.c === p.id : f.avatar.a === p.id);
                return t(
                  "button",
                  {
                    class: `pick${m ? "" : " locked"}`,
                    type: "button",
                    "aria-pressed": String(w),
                    "aria-label": `${p.name}${m ? "" : " (locked)"}`,
                    onclick: () => {
                      if (!m) {
                        ((o.textContent = `\u{1F512} ${p.name}: ${qe(p)}.`), o.classList.remove("hidden"));
                        return;
                      }
                      ((f.avatar = b), de(), G());
                    },
                  },
                  y(P(b, 64)),
                  m ? null : t("span", { class: "lock", "aria-hidden": "true", text: "\u{1F512}" }),
                );
              }),
            ),
    c =
      a.lobby && a.lobby.mode === "teams" && a.lobby.teamPick === "choose"
        ? t(
            "div",
            { class: "field" },
            t("label", { text: "Choose your team" }),
            t(
              "div",
              { class: "teams-pick" },
              a.lobby.teams.map((p) =>
                t(
                  "button",
                  {
                    type: "button",
                    "aria-pressed": String(a.team === p.id),
                    onclick: () => {
                      ((a.team = p.id), G());
                    },
                  },
                  teamLogo(p, "md"),
                  p.name,
                ),
              ),
            ),
          )
        : null,
    d = (p, m) =>
      t(
        "button",
        {
          type: "button",
          role: "tab",
          "aria-selected": String(j === p),
          onclick: () => {
            ((j = p), G());
          },
        },
        m,
      );
  k(
    T,
    t(
      "div",
      { class: "card join-card builder rise" },
      t(
        "div",
        { class: "preview" },
        r,
        t(
          "div",
          {},
          t("h2", { text: f.name }),
          t(
            "button",
            {
              class: "btn ghost small",
              type: "button",
              onclick: () => {
                ((a.step = "name"), z());
              },
            },
            "Change nickname",
          ),
        ),
      ),
      t(
        "div",
        { class: "level" },
        t(
          "div",
          {},
          t("b", { text: `Level ${e}` }),
          t("span", { class: "muted", text: n ? `  \xB7  ${f.xp} of ${n} XP earned` : `  \xB7  ${f.xp} XP earned (top level)` }),
        ),
        t("div", { class: "xpbar", role: "img", "aria-label": `${i}% to the next level` }, t("i", { style: { width: `${i}%` } })),
      ),
      t("div", { class: "tabs", role: "tablist" }, d("c", "Character"), d("a", "Extras"), d("col", "Colour"), d("p", "Shop")),
      l,
      o,
      c,
      a.lobby
        ? t("button", { class: "btn gold", type: "button", disabled: !!c && !a.team, onclick: yt }, `Join game ${a.pin}`)
        : t(
            "button",
            {
              class: "btn gold",
              type: "button",
              onclick: () => {
                ((a.step = "pin"), z());
              },
            },
            "Done",
          ),
    ),
  );
}
var ye = !1;
async function yt() {
  if (ye) return;
  ye = !0;
  clearTimeout(saveT);
  saveT = null;
  let e = await L(acct, "arena_join_account", { p_pin: a.pin, p_name: f.name, p_avatar: f.avatar, p_team: a.team });
  if (((ye = !1), e.error)) {
    v(e.error);
    return !1;
  }
  h = Fe(`${a.pin}:${uid}`);
  ((a.token = e.data.token),
    (a.joined = !0),
    e.data.resumed ? gt() : ((a.picks = {}), U(), h.clear()),
    (a.idx = 0),
    (a.lastState = null),
    (_ = null),
    A.set(K(a.pin), a.token),
    A.set(owner(a.pin), uid),
    Xe(),
    x());
  e.data.resumed && v("Welcome back! Your answers are saved. The clock kept running.", 5e3);
  return !0;
}
function vt(e) {
  let n = e.me;
  k(
    Ce,
    t(
      "div",
      { class: "me" },
      t("span", { class: "avatar" }, y(P(n.avatar, 34))),
      t("span", { text: n.name }),
      t("span", { class: "score", text: E(n.score) }),
    ),
  );
}
function g() {
  let e = a.view;
  if (!e || a.kicked) {
    H(null, null);
    return;
  }
  (H(e, a.token), vt(e));
  let n = a.lastState !== e.state || a.lastQ !== e.qIndex;
  (n && Ue(),
    document.body.classList.toggle("exam", e.pace === "self" && e.state === "question" && !e.me.finished),
    n && a.stopTimer && (a.stopTimer(), (a.stopTimer = null)),
    n && e.state === "question" && (a.selected = null),
    e.pace === "self" && e.state === "question"
      ? e.me.finished
        ? Ft(e, n)
        : Nt(e, n)
      : e.state === "lobby"
        ? Ct(e, n)
        : e.state === "question"
          ? ce(e)
          : e.state === "reveal" || e.state === "leaderboard"
            ? Tt(e, n)
            : e.state === "final" && Lt(e, n),
    (a.lastState = e.state),
    (a.lastQ = e.qIndex));
}
function $t(e, n) {
  let s = e.teams.find((i) => i.id === n);
  return s ? s.name : "";
}
function Te(e, n) {
  let s = e.teams.find((i) => i.id === n);
  return s ? t("span", { class: "badge-pill" }, teamLogo(s, "sm"), `Team ${s.name}`) : null;
}
function Ct(e, n) {
  k(
    T,
    t(
      "div",
      { class: `screen center${n ? " rise" : ""}` },
      t("div", { class: "big-avatar" }, y(P(e.me.avatar, 140))),
      t("h1", { text: "You're in!" }),
      e.mode === "teams" ? Te(e, e.me.team) : null,
      t("p", {
        class: "muted",
        text: `${e.playerCount} ${e.playerCount === 1 ? "player has" : "players have"} joined. Waiting for your teacher to start\u2026`,
      }),
      e.pace === "self"
        ? t(
            "p",
            { class: "card explain", style: { maxWidth: "420px" } },
            t("b", { text: "How this game works: " }),
            `go at your own speed. Tap an answer, then Next: you'll see right or wrong straight away. You can go back to questions you skipped. You have ${Math.round(e.timeLimitMs / 6e4)} minutes. Explanations come at the end.`,
          )
        : null,
      t(
        "p",
        { class: "card explain", style: { maxWidth: "420px" } },
        t("b", { text: "Exam tools: " }),
        "select words to highlight them or add a note, tap ABC to cross out answers you've ruled out",
        e.pace === "self" ? ", and mark questions for review." : ".",
      ),
      t(
        "div",
        { class: "card rules", style: { maxWidth: "420px" } },
        t("b", { text: "\u{1F6E1} Fair play is on" }),
        t("p", {
          text: "While the questions are open, your teacher sees if you switch to another tab or app, minimise the window, or press PrtScn. Copying is turned off, and your nickname is printed faintly on the questions.",
        }),
        e.examMode && Re()
          ? t("p", { text: "This is an exam: the test opens in full screen. Leaving full screen is recorded too." })
          : null,
      ),
    ),
  );
}
function ce(e) {
  let n = e.question,
    s = e.myChoice,
    i = t("div", { class: "timerbar" }, t("i")),
    o = t("span"),
    r = Ve(n, n.index, {
      chosen: s || a.selected,
      locked: !!s,
      onPick: (c) => {
        ((a.selected = c), ce(e));
      },
      redraw: () => ce(e),
    }),
    l = s
      ? t(
          "div",
          { class: "card lockin", style: { padding: "14px", textAlign: "center" } },
          t("b", { text: `Locked in: ${s}` }),
          t("div", { class: "muted", text: `${e.answeredCount} of ${e.playerCount} answered. Waiting for the others\u2026` }),
        )
      : t(
          "button",
          { class: "btn gold lockin", type: "button", disabled: !a.selected, onclick: () => St(n.index) },
          a.selected ? `Lock in ${a.selected}` : "Choose an answer",
        );
  (k(
    T,
    t("div", { class: "qhead" }, t("span", { text: `Question ${n.index + 1} of ${n.total}` }), o),
    i,
    n.passage ? F(t("div", { class: "passage" }), n.passage, `${n.index}p`, h) : null,
    t(
      "div",
      { class: "qrow" },
      t("span", { class: "qnum", text: String(n.index + 1) }),
      t("span", { class: "muted", style: { fontSize: ".85rem" }, text: "Select text to highlight it" }),
      Ke(() => ce(e)),
    ),
    F(t("p", { class: "stem" }), n.stem, `${n.index}s`, h),
    r,
    l,
  ),
    a.stopTimer && a.stopTimer(),
    (a.stopTimer = pe(Math.max(0, e.remainingMs - (performance.now() - (e._at || performance.now()))), e.timeLimitMs, (c, d) => {
      let p = Math.ceil(c / 1e3);
      ((o.textContent = `${p} s`),
        c <= 0 &&
          a.ticked !== n.index &&
          ((a.ticked = n.index), setTimeout(() => L(q, "arena_tick", { p_pin: a.pin }).then(x), 1200 + Math.random() * 800)),
        (i.firstChild.style.transform = `scaleX(${d})`),
        i.classList.toggle("low", p <= 10));
    })));
}
var ve = !1;
async function St(e) {
  if (!a.selected || ve) return;
  ve = !0;
  let n = await L(q, Se, { p_token: a.token, p_q_index: e, p_choice: a.selected });
  if (((ve = !1), n.error === "too late")) v("Time was up before your answer arrived.");
  else if (!(n.error === "already answered" || n.error === "closed")) {
    if (n.error) {
      v(n.error);
      return;
    }
  }
  n.data && n.data.view ? (V(n.data.view), g()) : x();
}
function Tt(e, n) {
  let s = e.me,
    i = e.question,
    o = s.lastCorrect === !0 ? "ok" : s.lastCorrect === !1 ? "no" : "none",
    r = o === "ok" ? "Correct!" : o === "no" ? "Not quite" : "Time's up";
  n && o === "ok" && s.streak >= 3 && me(1600);
  let l = i.options.find((c) => c.id === i.answer);
  k(
    T,
    t(
      "div",
      { class: `result-hero ${o}${n ? " pop" : ""}` },
      t("h2", { text: r }),
      t("div", { class: "pts", text: o === "ok" ? `+${E(s.lastGain)} points` : "+0 points" }),
      s.streak >= 2 ? t("div", { text: `\u{1F525} ${s.streak} in a row` }) : null,
    ),
    t(
      "div",
      { class: "statrow" },
      t("div", { class: "card stat" }, t("b", { text: R(s.rank) }), t("span", { text: `of ${e.playerCount} players` })),
      t("div", { class: "card stat" }, t("b", { text: E(s.score) }), t("span", { text: "total points" })),
    ),
    s.nextName
      ? t("p", { class: "muted", style: { textAlign: "center" }, text: `${E(s.gapToNext)} points behind ${s.nextName}` })
      : t("p", { class: "muted", style: { textAlign: "center" }, text: s.rank === 1 ? "You're in first place!" : "" }),
    e.mode === "teams"
      ? t(
          "div",
          { class: "card stat", style: { marginBottom: "12px" } },
          t("b", { text: E((e.teams.find((c) => c.id === s.team) || {}).score) }),
          t("span", {
            text: `Team ${$t(e, s.team)} \xB7 ${R([...e.teams].sort((c, d) => d.score - c.score).findIndex((c) => c.id === s.team) + 1)} place`,
          }),
        )
      : null,
    t(
      "div",
      { class: "card explain" },
      t("b", { text: `Answer: ${i.answer}` }),
      l ? t("span", {}, " \xB7 ", N(l.text)) : null,
      i.explanation ? t("p", { style: { margin: "8px 0 0" }, text: i.explanation }) : null,
    ),
    t("p", {
      class: "muted",
      style: { textAlign: "center" },
      text: e.state === "leaderboard" ? "Look at the big screen for the leaderboard!" : "Get ready for the next question\u2026",
    }),
  );
}
var finals = {};
// Reload the account once per finished game and show what is new since before the game.
function Et(e) {
  let n = `${e.pin}:${e.title}`;
  if (finals[n]) return finals[n];
  let s = (finals[n] = { fresh: [], unlocked: [] });
  if (!f.loaded) return s;
  let i = { xp: f.xp, badges: f.badges };
  loadMe().then((o) => {
    o.error ||
      ((s.fresh = f.badges.filter((r) => !i.badges.includes(r))),
      (s.unlocked = [...ae, ...he].filter((r) => r.unlock && !ie(r, i) && ie(r, f))),
      g());
  });
  return s;
}
function Lt(e, n) {
  let s = e.me,
    i = Et(e);
  n && s.rank <= 3 && me();
  let o = oe(f.xp);
  k(
    T,
    t(
      "div",
      { class: `screen center${n ? " rise" : ""}`, style: { flex: "0" } },
      t("div", { class: "big-avatar" }, y(P(s.avatar, 120))),
      t("h1", { text: `${R(s.rank)} place` }),
      t("p", { class: "muted", text: `${E(s.score)} points \xB7 ${s.correct} of ${e.total} correct` }),
    ),
    e.mode === "teams"
      ? t(
          "p",
          { style: { textAlign: "center" } },
          Te(e, s.team),
          " ",
          t("b", { text: R([...e.teams].sort((r, l) => l.score - r.score).findIndex((r) => r.id === s.team) + 1) + " place" }),
        )
      : null,
    t(
      "div",
      { class: "card stat", style: { margin: "10px 0" } },
      t("b", { text: `+${e.xpGain} XP` }),
      t("span", {
        text: f.loaded
          ? `${e.xpGain ? "" : "The top 8 places earn XP. "}You have ${E(f.balance)} XP to spend \xB7 Level ${o}${i.unlocked.length ? " \xB7 new items unlocked!" : ""}`
          : "Sign in before your next game to earn XP.",
      }),
    ),
    e.badges.length
      ? t(
          "div",
          {},
          t("h3", { text: "Badges this game", style: { margin: "10px 0" } }),
          t(
            "div",
            { class: "unlock-list" },
            e.badges.map((r) =>
              t(
                "div",
                { class: "card unlock-item" },
                t("span", { class: "badge-pill", text: D[r].name }),
                t("span", { class: "muted", text: D[r].how }),
                i.fresh.includes(r) ? t("b", { text: "NEW" }) : null,
              ),
            ),
          ),
        )
      : null,
    i.unlocked.length
      ? t(
          "div",
          {},
          t("h3", { text: "Unlocked!", style: { margin: "14px 0 10px" } }),
          t(
            "div",
            { class: "unlock-list" },
            i.unlocked.map((r) => {
              let l = ae.includes(r);
              return t(
                "div",
                { class: `card unlock-item${n ? " pop" : ""}` },
                y(P(l ? { ...plain(s.avatar), c: r.id } : { ...plain(s.avatar), a: r.id }, 56)),
                t("b", { text: r.name }),
              );
            }),
          ),
        )
      : null,
    e.pace === "self" && e.questions ? It(e) : null,
    t(
      "button",
      {
        class: "btn gold",
        type: "button",
        style: { marginTop: "16px" },
        onclick: () => {
          (A.del(K(a.pin)), A.del(ue(a.pin)), h.clear(), a.unlisten && a.unlisten(), (location.href = "/"));
        },
      },
      "Play another game",
    ),
    f.loaded
      ? t(
          "button",
          {
            class: "btn ghost",
            type: "button",
            style: { marginTop: "10px" },
            onclick: () => {
              (A.del(K(a.pin)), A.del(ue(a.pin)), h.clear(), a.unlisten && a.unlisten(), (location.href = "/?view=shop"));
            },
          },
          "Spend XP in the shop",
        )
      : null,
  );
}
var J = (e) => Object.fromEntries((e.myAnswers || []).map((n) => [n.i, n]));
function Ye(e, n, s) {
  (a.stopTimer && a.stopTimer(),
    (a.stopTimer = pe(Math.max(0, e.remainingMs - (performance.now() - (e._at || performance.now()))), e.timeLimitMs, (i, o) => {
      n.textContent = bt(i);
      let r = i <= 6e4;
      (n.classList.toggle("low", r),
        s && ((s.firstChild.style.transform = `scaleX(${o})`), s.classList.toggle("low", r)),
        i <= 0 &&
          a.ticked !== "self" &&
          ((a.ticked = "self"),
          Je()
            .then(() => We(1600 + Math.random() * 800))
            .then(() => L(q, "arena_tick", { p_pin: a.pin }))
            .then(x)));
    })));
}
async function Je() {
  let e = a.view ? J(a.view) : {};
  for (let [n, s] of Object.entries(a.picks)) {
    if (e[n]) continue;
    let i = await L(q, Se, { p_token: a.token, p_q_index: Number(n), p_choice: s });
    if (
      (i.data && i.data.view && V(i.data.view), i.error === "too late" || i.error === "closed" || i.error === "already submitted")
    )
      break;
  }
  ((a.picks = {}), U());
}
var _t =
    '<svg viewBox="0 0 14 18" aria-hidden="true"><path d="M1 1h12v16l-6-4.5L1 17z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  At =
    '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 8l4-4 4 4" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  qt =
    '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 17l1-4 9-9 3 3-9 9zM12 5l3 3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M2 19h16" stroke="#E8C84A" stroke-width="2.5"/></svg>',
  Q = !1;
function Ke(e) {
  return t(
    "button",
    {
      type: "button",
      class: "xotoggle",
      "aria-pressed": String(Q),
      title: "Cross out answer choices you've ruled out",
      "aria-label": Q ? "Stop crossing out answers" : "Cross out answers",
      onclick: () => {
        ((Q = !Q), e());
      },
    },
    "ABC",
  );
}
function Ve(e, n, { chosen: s, locked: i, onPick: o, redraw: r, status: l }) {
  return t(
    "div",
    { class: "opts", role: "radiogroup", "aria-label": "Answer choices" },
    e.options.map((c) => {
      let d = s === c.id,
        p = h.isCrossed(n, c.id),
        m = ["opt"],
        b = l && l(c.id, d);
      (b ? m.push(b) : d && m.push("sel"), p && !i && m.push("struck"));
      let w = t(
        "button",
        {
          class: m.join(" "),
          type: "button",
          role: "radio",
          "aria-checked": String(d),
          "data-id": c.id,
          disabled: i,
          "aria-label": p ? `${c.id}, crossed out` : null,
          onclick: () => {
            (h.isCrossed(n, c.id) && h.uncross(n, c.id), o(c.id));
          },
        },
        t("span", { class: "L", text: c.id }),
        t("span", { class: "tx" }, N(c.text)),
      );
      if (!Q || i) return w;
      let ee = p
        ? t(
            "button",
            {
              type: "button",
              class: "xo undo",
              "aria-label": `Undo cross-out of ${c.id}`,
              onclick: () => {
                (h.uncross(n, c.id), r());
              },
            },
            "Undo",
          )
        : t(
            "button",
            {
              type: "button",
              class: "xo",
              "aria-label": `Cross out ${c.id}`,
              onclick: () => {
                (h.toggleCross(n, c.id), s === c.id && !i && a.picks[n] === c.id && (delete a.picks[n], U()), r());
              },
            },
            c.id,
          );
      return t("div", { class: "optline" }, w, ee);
    }),
  );
}
function ze(e, n, s) {
  let i = e.me,
    o = t(
      "button",
      {
        type: "button",
        class: "hidebtn",
        "aria-pressed": String(I),
        onclick: () => {
          ((I = !I), A.set("arena:hideclock", I ? "1" : "0"), g());
        },
      },
      I ? "Show" : "Hide",
    );
  return (
    I && s.classList.add("sr"),
    t(
      "header",
      { class: "xbar" },
      t("div", { class: "xbar-l" }, t("b", { text: Ge(e.title) || "Practice" }), t("span", { text: n })),
      t(
        "div",
        { class: "xbar-c" },
        I ? t("span", { class: "muted", style: { fontSize: ".8rem" }, text: "Timer hidden" }) : null,
        s,
        o,
      ),
      t(
        "div",
        { class: "xbar-r" },
        t(
          "button",
          {
            type: "button",
            class: "toolbtn",
            title: "How to highlight",
            onclick: () =>
              v(
                "Select any words in the passage or question to highlight them, underline them or add a note. Tap a highlight to change or remove it.",
                5200,
              ),
          },
          y(qt),
          t("span", { class: "lbl", text: "Highlights & Notes" }),
        ),
        t("span", { class: "sr", text: `${i.name}, ${E(i.score)} points` }),
      ),
    )
  );
}
function Pt(e, n, s) {
  let i = n[s];
  return i ? (i.correct ? "ok" : "no") : a.picks[s] ? "picked" : "";
}
function Ze(e, n) {
  let s = e.questions;
  return t(
    "div",
    { class: "qnav", role: "navigation", "aria-label": "Questions" },
    s.map((i, o) => {
      let r = n[o],
        l = h.flagged(o),
        c = r ? (r.correct ? ", correct" : ", wrong") : a.picks[o] ? ", chosen, not checked" : ", not answered";
      return t(
        "button",
        {
          type: "button",
          class: `${Pt(e, n, o)}${o === a.idx ? " cur" : ""}${l ? " flagd" : ""}`,
          "aria-label": `Question ${o + 1}${c}${l ? ", marked for review" : ""}`,
          "aria-current": o === a.idx ? "true" : null,
          disabled: a.working,
          onclick: () => Z(o),
        },
        String(o + 1),
      );
    }),
  );
}
function Mt(e, n) {
  return t(
    "div",
    { class: "gridpop", id: "gridpop", role: "dialog", "aria-label": "All questions" },
    t("h3", { text: Ge(e.title) || "Questions" }),
    t(
      "div",
      { class: "legend" },
      t("span", {}, t("i", { class: "cur" }), "Current"),
      t("span", {}, t("i"), "Unanswered"),
      t("span", {}, t("i", { class: "ans" }), "Chosen"),
      t("span", {}, t("i", { class: "flagd" }), "For review"),
      t("span", {}, t("i", { style: { background: "var(--ok)", border: 0 } }), "Right"),
      t("span", {}, t("i", { style: { background: "var(--no)", border: 0 } }), "Wrong"),
    ),
    Ze(e, n),
    t("button", { type: "button", class: "btn ghost small gotorv", onclick: () => Z(e.questions.length) }, "Go to Review Page"),
  );
}
function et(e, n, s, i) {
  let o = e.me;
  return t(
    "footer",
    { class: "xfoot" },
    t(
      "div",
      { class: "xfoot-l" },
      t("span", { class: "avatar" }, y(P(o.avatar, 30))),
      t("span", { text: o.name }),
      t("span", { class: "score", text: `${E(o.score)} pts` }),
    ),
    t(
      "button",
      {
        type: "button",
        class: "qpill",
        "aria-expanded": String(a.navOpen),
        "aria-controls": "gridpop",
        onclick: () => {
          ((a.navOpen = !a.navOpen), g());
        },
      },
      a.idx < s ? `Question ${a.idx + 1} of ${s}` : `${s} questions`,
      y(At),
    ),
    t("div", { class: "xfoot-r" }, i),
  );
}
function Z(e) {
  a.working ||
    performance.now() < a.busyUntil ||
    ((a.idx = Math.max(0, Math.min(e, a.view.questions.length))),
    (a.confirmSubmit = !1),
    (a.navOpen = !1),
    g(),
    window.scrollTo({ top: 0 }));
}
function Nt(e, n) {
  let s = e.questions || [],
    i = s.length;
  if (n && a.idx === 0) {
    let te = J(e),
      ne = s.findIndex((jt, at) => !te[at]);
    a.idx = ne === -1 ? i : ne;
  }
  a.idx > i && (a.idx = i);
  let o = J(e),
    r = t("span", { class: "clock" });
  if (a.idx === i) {
    (Ot(e, o, r), Ye(e, r, null));
    return;
  }
  let l = a.idx,
    c = s[l],
    d = o[l],
    p = d ? d.choice : a.picks[l],
    m = a.fb && a.fb.i === l ? a.fb : null,
    b = Ve(c, l, {
      chosen: p,
      locked: !!d || a.working,
      onPick: (te) => {
        ((a.picks[l] = te), U(), g());
      },
      redraw: () => g(),
      status: d ? (te, ne) => (ne ? (d.correct ? "right" : "wrong") : "dim") : null,
    }),
    w = h.flagged(l),
    ee = l === i - 1,
    tt = !d && !!p,
    nt = a.working ? "Checking\u2026" : tt ? (ee ? "Check & finish" : "Check & next") : ee ? "Review" : d ? "Next" : "Skip",
    Ee = t(
      "section",
      { class: "xpane xq", "aria-label": `Question ${l + 1}` },
      t(
        "div",
        { class: "qrow" },
        t("span", { class: "qnum", text: String(l + 1) }),
        t(
          "button",
          {
            type: "button",
            class: "rvflag",
            "aria-pressed": String(w),
            onclick: () => {
              (h.toggleFlag(l), g());
            },
          },
          y(_t),
          w ? "Marked for Review" : "Mark for Review",
        ),
        d ? null : Ke(() => g()),
      ),
      m
        ? t(
            "div",
            { class: `fb-pop ${m.correct ? "ok" : "no"}`, role: "status" },
            m.correct ? `\u2713 Correct!  +${E(m.points)}` : "\u2717 Wrong",
          )
        : null,
      !m && d
        ? t("p", {
            class: `fbline ${d.correct ? "ok" : "no"}`,
            text: d.correct
              ? "\u2713 You got this one right."
              : "\u2717 You got this one wrong. The right answer is shown at the end.",
          })
        : null,
      F(t("p", { class: "stem" }), c.stem, `${l}s`, h),
      b,
    ),
    st = c.passage
      ? t(
          "div",
          { class: "xbody split" },
          t(
            "section",
            { class: "xpane xpass", "aria-label": "Passage" },
            F(t("div", { class: "passage" }), c.passage, `${l}p`, h),
          ),
          t("div", { class: "xdiv", "aria-hidden": "true" }),
          Ee,
        )
      : t("div", { class: "xbody" }, Ee);
  (k(
    T,
    ze(e, `Question ${l + 1} of ${i}`, r),
    st,
    a.navOpen ? Mt(e, o) : null,
    et(e, o, i, [
      t("button", { class: "btn ghost", type: "button", disabled: l === 0 || a.working, onclick: () => Z(l - 1) }, "Back"),
      t("button", { class: "btn", type: "button", disabled: a.working || !!m, onclick: () => Rt() }, nt),
    ]),
  ),
    Ye(e, r, null));
}
async function Rt() {
  var i;
  if (a.working || performance.now() < a.busyUntil) return;
  let e = a.idx,
    n = J(a.view),
    s = a.picks[e];
  if (!n[e] && s) {
    ((a.working = !0), g());
    let o = await L(q, Se, { p_token: a.token, p_q_index: e, p_choice: s });
    if (((a.working = !1), o.data && o.data.view && V(o.data.view), o.error && o.error !== "already answered")) {
      if (o.error === "too late" || o.error === "closed") v("Time is up.");
      else if (o.error === "already submitted") v("You have already submitted.");
      else {
        (v(o.error), g());
        return;
      }
      return (delete a.picks[e], U(), x());
    }
    if ((delete a.picks[e], U(), o.data && typeof o.data.correct == "boolean")) {
      ((a.fb = { i: e, correct: o.data.correct, points: o.data.points }), (a.busyUntil = performance.now() + 1e3));
      try {
        (i = navigator.vibrate) == null || i.call(navigator, o.data.correct ? 30 : [40, 50, 40]);
      } catch {}
      (g(), await We(1e3), (a.fb = null), (a.busyUntil = 0));
    }
  }
  Z(e + 1);
}
function Ot(e, n, s) {
  let i = e.questions.length,
    o = Object.keys(n).length,
    r = Object.values(n).filter((m) => m.correct).length,
    l = Object.keys(a.picks).filter((m) => !n[m]).length,
    c = i - o - l,
    d = h.flaggedList().filter((m) => m < i),
    p = a.working ? "Submitting\u2026" : c > 0 && a.confirmSubmit ? `Yes, submit with ${c} unanswered` : "Submit";
  k(
    T,
    ze(e, "Review page", s),
    t(
      "div",
      { class: "xbody" },
      t(
        "section",
        { class: "rvscreen" },
        t("h1", { text: "Check your work" }),
        t("p", { class: "muted", text: "Go back to any question with the numbers below, then submit when you're ready." }),
        t(
          "div",
          { class: "card", style: { padding: "16px", marginTop: "12px" } },
          t(
            "div",
            { class: "statrow three" },
            t("div", { class: "card stat" }, t("b", { text: String(r) }), t("span", { text: "right" })),
            t("div", { class: "card stat" }, t("b", { text: String(o - r) }), t("span", { text: "wrong" })),
            t("div", { class: "card stat" }, t("b", { text: String(c + l) }), t("span", { text: "not checked yet" })),
          ),
          t(
            "div",
            { class: "legend" },
            t("span", {}, t("i"), "Unanswered"),
            t("span", {}, t("i", { class: "ans" }), "Chosen"),
            t("span", {}, t("i", { class: "flagd" }), "For review"),
            t("span", {}, t("i", { style: { background: "var(--ok)", border: 0 } }), "Right"),
            t("span", {}, t("i", { style: { background: "var(--no)", border: 0 } }), "Wrong"),
          ),
          Ze(e, n),
          d.length ? t("p", { class: "markedlist", text: `\u2691 Marked for review: ${d.map((m) => m + 1).join(", ")}` }) : null,
        ),
        l
          ? t("p", {
              class: "muted",
              text: `${l} ${l === 1 ? "answer you chose is" : "answers you chose are"} not checked yet. ${l === 1 ? "It" : "They"} will be checked when you submit.`,
            })
          : null,
        c
          ? t("p", {
              class: "err",
              text: `You haven't answered ${c} ${c === 1 ? "question" : "questions"}. Tap a number above to go back.`,
            })
          : t("p", { class: "muted", text: "Every question has an answer. After you submit, you can't change anything." }),
      ),
    ),
    et(e, n, i, [
      t(
        "button",
        {
          class: "btn ghost",
          type: "button",
          disabled: a.working,
          onclick: () => {
            let m = e.questions.findIndex((b, w) => !n[w]);
            Z(m === -1 ? i - 1 : m);
          },
        },
        "Back",
      ),
      t(
        "button",
        {
          class: "btn",
          type: "button",
          disabled: a.working,
          onclick: () => {
            if (c > 0 && !a.confirmSubmit) {
              ((a.confirmSubmit = !0), g());
              return;
            }
            Bt();
          },
        },
        p,
      ),
    ]),
  );
}
async function Bt() {
  if (a.working) return;
  ((a.working = !0), g(), await Je());
  let e = await L(q, "arena_submit", { p_token: a.token });
  if (((a.working = !1), e.error)) return (v(e.error), x());
  (A.del(ue(a.pin)), e.data && e.data.view ? (V(e.data.view), g()) : x());
}
function Ft(e, n) {
  let s = e.me;
  a.stopTimer && (a.stopTimer(), (a.stopTimer = null));
  let i = e.mode === "teams" ? [...e.teams].sort((o, r) => r.score - o.score).findIndex((o) => o.id === s.team) + 1 : 0;
  k(
    T,
    t(
      "div",
      { class: `screen center${n ? " rise" : ""}`, style: { flex: "0" } },
      t("div", { class: "big-avatar" }, y(P(s.avatar, 110))),
      t("h1", { text: "Submitted!" }),
      t("p", { class: "muted", text: `Right now you're in ${R(s.rank)} place out of ${e.playerCount}.` }),
    ),
    t(
      "div",
      { class: "statrow" },
      t("div", { class: "card stat" }, t("b", { text: E(s.score) }), t("span", { text: "points" })),
      t("div", { class: "card stat" }, t("b", { text: `${s.correct} / ${e.total}` }), t("span", { text: "correct" })),
    ),
    e.mode === "teams" ? t("p", { style: { textAlign: "center" } }, Te(e, s.team), " ", t("b", { text: `${R(i)} place` })) : null,
    t("p", {
      class: "muted",
      style: { textAlign: "center" },
      text: `${e.submittedCount} of ${e.playerCount} students have finished. Your place can still change until everyone finishes.`,
    }),
    t("p", {
      class: "card explain",
      style: { textAlign: "center" },
      text: "The right answers and explanations will appear here when the game ends.",
    }),
  );
}
function It(e) {
  let n = J(e);
  return t(
    "div",
    { class: "review-list" },
    t("h2", { text: "Answers & explanations", style: { margin: "20px 0 10px" } }),
    e.questions.map((s, i) => {
      let o = n[i],
        r = o
          ? o.correct
            ? t("span", { class: "fbline ok", text: "\u2713 Right" })
            : t("span", { class: "fbline no", text: "\u2717 Wrong" })
          : t("span", { class: "muted", text: "\u2013 Not answered" });
      return t(
        "div",
        { class: "card rv" },
        t("div", { class: "rvhead" }, t("b", { text: `Question ${i + 1}` }), r),
        s.passage ? F(t("div", { class: "passage" }), s.passage, `${i}p`, h, { readOnly: !0 }) : null,
        F(t("p", { class: "stem" }), s.stem, `${i}s`, h, { readOnly: !0 }),
        t(
          "div",
          { class: "opts small" },
          s.options.map((l) => {
            let c = ["opt"];
            return (
              l.id === s.answer ? c.push("right") : o && o.choice === l.id ? c.push("wrong") : c.push("dim"),
              t(
                "div",
                { class: c.join(" "), "data-id": l.id },
                t("span", { class: "L", text: l.id }),
                t(
                  "span",
                  { class: "tx" },
                  N(l.text),
                  o && o.choice === l.id ? t("i", { class: "mine", text: "  \u2190 your answer" }) : null,
                ),
              )
            );
          }),
        ),
        s.explanation ? t("p", { class: "why" }, t("b", { text: `Why ${s.answer}: ` }), s.explanation) : null,
      );
    }),
  );
}
async function start() {
  let { data: e } = await acct.auth.getSession(),
    n = a.pin ? A.get(K(a.pin)) : null,
    s = A.get(owner(a.pin));
  uid = e.session ? e.session.user.id : "";
  // Reopen the game on this phone only for the student who joined it here.
  if (!n || (s && s !== uid)) return enter();
  ((a.token = n), (a.joined = !0), (h = Fe(`${a.pin}:${uid}`)), gt());
  k(T, t("p", { class: "muted", text: "Reconnecting to your game\u2026" }));
  (e.session && loadMe(), Xe(), x());
}
start();
