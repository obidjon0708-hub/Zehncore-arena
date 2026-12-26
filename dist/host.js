import {
  teamLogo,
  a as e,
  b as f,
  c as J,
  d as B,
  f as L,
  g as I,
  h as D,
  i as K,
  j as $,
  k as X,
  n as z,
  o as b,
  q as Z,
} from "./shared.js";
import ut from "https://cdn.jsdelivr.net/npm/qrcode@1.5.4/+esm";
var S = document.getElementById("main"),
  at = "arena:host:setup",
  l = {
    view: null,
    created: null,
    setup: {
      picks: {},
      shuffle: !1,
      pace: "self",
      mode: "solo",
      teamCount: 2,
      teamPick: "auto",
      timeLimitSec: 75,
      totalMin: 20,
      exam: !0,
    },
    sets: [],
    stopTimer: null,
    lastState: null,
    lastQ: -1,
    lastPlayers: 0,
  };
try {
  let t = JSON.parse(localStorage.getItem(at) || "{}");
  (delete t.setId, Object.assign(l.setup, t));
} catch {}
(!l.setup.picks || typeof l.setup.picks != "object") && (l.setup.picks = {});
var w = () => {
    try {
      localStorage.setItem(at, JSON.stringify(l.setup));
    } catch {}
  },
  R = (t) => String(t || "").replace(/\s*·.*$/, ""),
  g = (t, s, n) => {
    let a = Math.round(Number(t));
    return Number.isFinite(a) ? Math.min(n, Math.max(s, a)) : s;
  },
  O = () => l.sets.map((t) => ({ set: t.id, count: g(l.setup.picks[t.id] || 0, 0, t.count) })).filter((t) => t.count > 0),
  U = document.getElementById("btn-sound"),
  nt = () => {
    ((U.textContent = $.muted ? "Sound off" : "Sound on"), U.setAttribute("aria-pressed", String(!$.muted)));
  };
U.onclick = () => {
  ($.toggle(), nt());
};
nt();
document.getElementById("btn-full").onclick = () => {
  var t, s;
  return document.fullscreenElement
    ? document.exitFullscreen()
    : (s = (t = document.documentElement).requestFullscreen) == null
      ? void 0
      : s.call(t);
};
document.getElementById("btn-games").onclick = () => {
  (F(), (l.lastState = null), q());
};
document.getElementById("btn-end").onclick = () => H("End the game now and show the final results?", () => E("end"));
function H(t, s) {
  let n = document.getElementById("dlg");
  ((document.getElementById("dlg-text").textContent = t),
    (document.getElementById("dlg-yes").onclick = () => {
      (n.close(), s());
    }),
    (document.getElementById("dlg-no").onclick = () => n.close()),
    n.showModal());
}
// The role comes from the server. "admin" only decides whether the Admin page button shows; the server checks again there.
var role = "",
  btnAdmin = document.getElementById("btn-admin");
btnAdmin.onclick = () => (location.href = "/admin");
var h = z({ persist: !0 }),
  C = "arena:host:pin",
  mt = () => {
    try {
      return localStorage.getItem(C) || sessionStorage.getItem(C);
    } catch {
      return null;
    }
  },
  pt = (t) => {
    try {
      localStorage.setItem(C, t);
    } catch {}
  },
  F = () => {
    try {
      (localStorage.removeItem(C), sessionStorage.removeItem(C));
    } catch {}
  },
  v = null,
  N = -1;
async function E(t, s = null) {
  let n = await b(h, "arena_host_action", { p_pin: l.created.pin, p_action: t, p_player: s });
  if (n.error) return I(n.error);
  ot(n.data);
}
function ot(t) {
  ((t._at = performance.now()), (l.view = t), bt());
}
var M = null,
  A = !1;
function k() {
  return l.created
    ? M
      ? ((A = !0), M)
      : ((M = ht().finally(() => {
          ((M = null), A && ((A = !1), k()));
        })),
        M)
    : Promise.resolve();
}
async function ht() {
  if (!l.created) return;
  let t = await b(h, "arena_host_view", { p_pin: l.created.pin });
  if (t.error) {
    (I(t.error), /not found/i.test(t.error) && (F(), q()));
    return;
  }
  ot(t.data);
}
async function V(t) {
  let s = `${location.origin}/?pin=${t}`,
    n = await ut.toDataURL(s, { margin: 1, width: 360, color: { dark: "#16213A", light: "#FFFFFF" } });
  ((l.created = { pin: t, joinUrl: s, joinHost: location.host, qr: n }),
    pt(t),
    (l.lastState = null),
    (l.lastPlayers = 0),
    btnAdmin.classList.add("hidden"),
    document.getElementById("btn-games").classList.remove("hidden"));
  let a = document.getElementById("bar-pin");
  ((a.textContent = `PIN ${t}`), a.classList.remove("hidden"), v && v());
  let r;
  ((v = Z(
    h,
    t,
    () => {
      (clearTimeout(r), (r = setTimeout(k, l.view && l.view.pace === "self" ? 700 : 200)));
    },
    (i) => {
      (document.getElementById("bar-net").classList.toggle("hidden", i), i && k());
    },
  )),
    await k());
}
async function ft() {
  let t = l.setup,
    s = O();
  if (!s.length) return I("Choose how many questions to take from at least one set.");
  ((t.timeLimitSec = g(t.timeLimitSec, 10, 300)), (t.totalMin = g(t.totalMin, 1, 180)), w());
  let n = await b(h, "arena_create_game", {
    p_set: s[0].set,
    p_mode: t.mode,
    p_team_count: t.teamCount,
    p_team_pick: t.teamPick,
    p_time_limit_sec: t.timeLimitSec,
    p_pace: t.pace,
    p_total_min: t.totalMin,
    p_picks: s,
    p_shuffle: !!t.shuffle,
    p_exam: !!t.exam,
  });
  if (n.error) return I(n.error);
  ((l.lastState = null), (l.lastPlayers = 0), V(n.data.pin));
}
document.addEventListener("visibilitychange", () => {
  document.hidden || k();
});
setInterval(() => {
  l.created && !document.hidden && k();
}, 15e3);
async function Q(t) {
  ((role = ""), btnAdmin.classList.add("hidden"), document.getElementById("btn-logout").classList.add("hidden"));
  let s = e("p", { class: "err", role: "alert", text: t || "" }),
    n = e("input", { id: "email", type: "email", autocomplete: "username", required: !0 }),
    a = e("input", { id: "pass", type: "password", autocomplete: "current-password", required: !0 }),
    r = e("button", { class: "btn gold", type: "submit" }, "Sign in");
  (f(
    S,
    e(
      "form",
      {
        class: "setup card rise",
        onsubmit: async (i) => {
          (i.preventDefault(), (r.disabled = !0), (s.textContent = ""));
          let { error: d } = await h.auth.signInWithPassword({ email: n.value.trim(), password: a.value });
          if (((r.disabled = !1), d)) {
            s.textContent = d.message === "Invalid login credentials" ? "Wrong email or password." : d.message;
            return;
          }
          it();
        },
      },
      e("span", { class: "tag", text: "Teacher screen" }),
      e("h1", { text: "Sign in" }),
      e("p", {
        class: "muted",
        text: "Use your Sat_bek teacher account.",
      }),
      e("div", { class: "field" }, e("label", { for: "email", text: "Email" }), n),
      e("div", { class: "field" }, e("label", { for: "pass", text: "Password" }), a),
      s,
      e("div", { class: "hactions" }, r),
      e("a", { class: "switch-auth", href: "/", style: { display: "block", textAlign: "center" } }, "I'm a student, or I need a new account"),
    ),
  ),
    n.focus());
}
// Signed in, but the admin hasn't approved this account as a teacher.
function notTeacher() {
  let waiting = role === "waiting",
    err = e("p", { class: "err", role: "alert" }),
    go = e(
      "button",
      {
        class: "btn gold",
        type: "button",
        onclick: async () => {
          go.disabled = !0;
          let r = waiting ? await b(h, "arena_role") : await b(h, "arena_role", { p_ask: !0 });
          if (r.error) return ((go.disabled = !1), void (err.textContent = r.error));
          if (r.data === "admin" || r.data === "teacher") return it();
          if (waiting) I("Not approved yet.");
          ((role = r.data), notTeacher());
        },
      },
      waiting ? "Check again" : "Ask for teacher access",
    );
  f(
    S,
    e(
      "section",
      { class: "setup card rise" },
      e("span", { class: "tag", text: "Teacher screen" }),
      e("h1", { text: waiting ? "Waiting for approval" : "This isn't a teacher account yet" }),
      e("p", {
        class: "muted",
        text: waiting
          ? "Your request was sent. You can run games here as soon as the Sat_bek admin approves it."
          : "The Sat_bek admin approves every teacher. If you're a student, go to the student page.",
      }),
      err,
      e(
        "div",
        { class: "hactions" },
        e(
          "button",
          { class: "btn ghost", type: "button", onclick: async () => (await h.auth.signOut({ scope: "local" }), (location.href = "/")) },
          "Go to the student page",
        ),
        go,
      ),
    ),
  );
}
async function it() {
  let { data: t } = await h.auth.getSession();
  if (!t.session) return Q();
  document.getElementById("btn-logout").classList.remove("hidden");
  let who = await b(h, "arena_role");
  if (who.error) return (await h.auth.signOut({ scope: "local" }), Q(who.error));
  role = who.data;
  if (role !== "admin" && role !== "teacher") return notTeacher();
  let s = await b(h, "arena_list_sets");
  if (s.error)
    return (await h.auth.signOut(), Q(/teacher/i.test(s.error) ? "This account is not the teacher account." : s.error));
  l.sets = s.data;
  let n = new URLSearchParams(location.search).get("pin");
  n && /^\d{6}$/.test(n) && history.replaceState(null, "", location.pathname);
  let a = n && /^\d{6}$/.test(n) ? n : mt();
  a ? V(a) : q();
}
document.getElementById("btn-logout").onclick = async () => {
  (v && v(), F(), (l.created = null), await h.auth.signOut(), Q());
};
async function lt(t = l.created && l.created.pin) {
  let s = await b(h, "arena_results", { p_pin: t });
  if (s.error) return I(s.error);
  let n = s.data,
    a = (o) => {
      let c = String(o ?? "");
      return /[",\n]/.test(c) || /^[=+\-@]/.test(c) ? `"${c.replace(/^([=+\-@])/, "'$1").replace(/"/g, '""')}"` : c;
    },
    r = [
      "rank",
      "nickname",
      "team",
      "score",
      "correct",
      "of",
      "left_page_times",
      "left_page_seconds",
      "fullscreen_exits",
      "printscreen_presses",
      "copy_attempts",
      ...Array.from({ length: n.total }, (o, c) => [`q${c + 1}_answer`, `q${c + 1}_correct`, `q${c + 1}_seconds`]).flat(),
    ],
    i = n.players.map((o) => [
      o.rank,
      o.name,
      o.team || "",
      o.score,
      o.correct,
      o.total,
      ...(o.flags
        ? [o.flags.away, Math.round((o.flags.awayMs || 0) / 1e3), o.flags.fsExits, o.flags.shots, o.flags.copies]
        : ["", "", "", "", ""]),
      ...o.answers.flatMap((c) => [c.choice || "none", c.correct ? 1 : 0, c.ms == null ? "" : (c.ms / 1e3).toFixed(1)]),
    ]),
    d =
      "\uFEFF" +
      [r, ...i].map((o) => o.map(a).join(",")).join(`
`) +
      `
`,
    x = URL.createObjectURL(new Blob([d], { type: "text/csv;charset=utf-8" })),
    _ = e("a", { href: x, download: `satbek-arena-${n.pin}.csv` });
  (document.body.append(_), _.click(), _.remove(), setTimeout(() => URL.revokeObjectURL(x), 2e3));
}
async function q() {
  ((l.view = null),
    (l.created = null),
    v && (v(), (v = null)),
    document.getElementById("bar-pin").classList.add("hidden"),
    document.getElementById("btn-end").classList.add("hidden"),
    btnAdmin.classList.toggle("hidden", role !== "admin"),
    document.getElementById("btn-games").classList.add("hidden"),
    (document.getElementById("bar-sub").textContent = "Arena"));
  let t = l.setup,
    s = (o, c) =>
      e(
        "div",
        { class: "seg", role: "group" },
        c.map(([p, u]) =>
          e(
            "button",
            {
              type: "button",
              "aria-pressed": String(t[o] === p),
              onclick: () => {
                ((t[o] = p), w(), q());
              },
            },
            u,
          ),
        ),
      ),
    n = !S.querySelector(".setup"),
    a = e("div", { class: "pick-total", role: "status" }),
    r = e("p", { class: "muted time-hint" }),
    i = e("button", { class: "btn gold", type: "button", onclick: ft }, "Create game"),
    d = () => {
      let o = O(),
        c = o.reduce((p, u) => p + u.count, 0);
      if (
        ((a.textContent = c
          ? `${c} ${c === 1 ? "question" : "questions"} from ${o.length} ${o.length === 1 ? "set" : "sets"}`
          : "No questions chosen yet. Type a number next to a set, or tap All."),
        a.classList.toggle("empty", !c),
        (i.disabled = !c || c > 200),
        c > 200 && (a.textContent = `${c} questions: a game can have at most 200.`),
        t.pace === "self")
      )
        r.textContent = c ? `About 1 minute per question would be ${c} min.` : "";
      else {
        let p = g(t.timeLimitSec, 10, 300) * c;
        r.textContent = c
          ? `${c} questions \xD7 ${g(t.timeLimitSec, 10, 300)} s \u2248 ${Math.ceil(p / 60)} min of answering, plus time for answers and leaderboards.`
          : "";
      }
    },
    x = l.sets.map((o) => {
      let c = e("input", {
          type: "number",
          inputmode: "numeric",
          min: "0",
          max: String(o.count),
          step: "1",
          "aria-label": `Questions from ${R(o.title)}`,
          value: String(t.picks[o.id] || 0),
        }),
        p = e("div", { class: `pick-row${t.picks[o.id] > 0 ? " on" : ""}` }),
        u = (m) => {
          ((m = g(m, 0, o.count)),
            m ? (t.picks[o.id] = m) : delete t.picks[o.id],
            (c.value = String(m)),
            p.classList.toggle("on", m > 0),
            w(),
            d());
        };
      return (
        c.addEventListener("input", () => {
          let m = g(c.value || 0, 0, o.count);
          (m ? (t.picks[o.id] = m) : delete t.picks[o.id], p.classList.toggle("on", m > 0), w(), d());
        }),
        c.addEventListener("change", () => u(c.value || 0)),
        p.append(
          e(
            "div",
            { class: "pick-name" },
            e("b", { text: R(o.title) }),
            e("span", { class: "muted", text: `${o.count} available${o.source === "synthetic-demo" ? " \xB7 demo" : ""}` }),
          ),
          e(
            "div",
            { class: "pick-ctl" },
            e(
              "button",
              { type: "button", class: "mini", "aria-label": "One fewer", onclick: () => u((t.picks[o.id] || 0) - 1) },
              "\u2212",
            ),
            c,
            e(
              "button",
              { type: "button", class: "mini", "aria-label": "One more", onclick: () => u((t.picks[o.id] || 0) + 1) },
              "+",
            ),
            e("button", { type: "button", class: "mini wide", onclick: () => u(o.count) }, "All"),
            e("button", { type: "button", class: "mini wide", onclick: () => u(0) }, "None"),
          ),
        ),
        p
      );
    }),
    _ =
      t.pace === "self"
        ? e(
            "div",
            { class: "field" },
            e("label", { for: "tmin", text: "Minutes for the whole game" }),
            e(
              "div",
              { class: "time-row" },
              e("input", {
                id: "tmin",
                type: "number",
                inputmode: "numeric",
                min: "1",
                max: "180",
                step: "1",
                value: String(t.totalMin),
                oninput: (o) => {
                  ((t.totalMin = o.target.value), w(), d());
                },
                onchange: (o) => {
                  ((t.totalMin = g(o.target.value, 1, 180)), (o.target.value = t.totalMin), w(), d());
                },
              }),
              e("span", { class: "muted", text: "min (1\u2013180)" }),
              e(
                "button",
                {
                  type: "button",
                  class: "mini wide",
                  onclick: () => {
                    let o = O().reduce((c, p) => c + p.count, 0);
                    o && ((t.totalMin = g(o, 1, 180)), w(), q());
                  },
                },
                "1 min per question",
              ),
            ),
            r,
          )
        : e(
            "div",
            { class: "field" },
            e("label", { for: "tsec", text: "Seconds for each question" }),
            e(
              "div",
              { class: "time-row" },
              e("input", {
                id: "tsec",
                type: "number",
                inputmode: "numeric",
                min: "10",
                max: "300",
                step: "5",
                value: String(t.timeLimitSec),
                oninput: (o) => {
                  ((t.timeLimitSec = o.target.value), w(), d());
                },
                onchange: (o) => {
                  ((t.timeLimitSec = g(o.target.value, 10, 300)), (o.target.value = t.timeLimitSec), w(), d());
                },
              }),
              e("span", { class: "muted", text: "seconds (10\u2013300)" }),
            ),
            r,
          );
  (f(
    S,
    e(
      "div",
      { class: `setup card${n ? " rise" : ""}` },
      e("span", { class: "tag", text: "Teacher screen" }),
      e("h1", { text: "Start a new game" }),
      e("p", { class: "muted", text: "Students open this website on their phones and join with the PIN or the QR code." }),
      e(
        "div",
        { class: "field" },
        e("label", { text: "Questions" }),
        e("p", {
          class: "muted",
          style: { margin: "0 0 4px" },
          text: "Choose how many questions to take from each set. If you take fewer than all, they are picked at random.",
        }),
        l.sets.length ? e("div", { class: "picker" }, x) : e("p", { class: "err", text: "No question sets yet." }),
        a,
      ),
      e(
        "div",
        { class: "field" },
        e("label", { text: "Question order" }),
        s("shuffle", [
          [!1, "Set by set, in order"],
          [!0, "Shuffle all questions"],
        ]),
      ),
      e(
        "div",
        { class: "field" },
        e("label", { text: "How the game runs" }),
        s("pace", [
          ["live", "Teacher-led: everyone together"],
          ["self", "Self-paced: each student at their own speed"],
        ]),
      ),
      e("p", {
        class: "muted",
        style: { margin: "-6px 0 14px" },
        text:
          t.pace === "self"
            ? "Students move through the questions themselves. Each answer is marked right or wrong when they tap Next; explanations appear for everyone when the game ends."
            : "You move everyone to the next question. The answer and explanation show after each question.",
      }),
      _,
      e(
        "div",
        { class: "field" },
        e("label", { text: "Game mode" }),
        s("mode", [
          ["solo", "Every player for themselves"],
          ["teams", "Team battle"],
        ]),
      ),
      e(
        "div",
        { class: "field" },
        e("label", { text: "Fair play (anti-cheat)" }),
        s("exam", [
          [!0, "Exam mode: full screen on laptops"],
          [!1, "Track only"],
        ]),
        e("p", {
          class: "muted",
          style: { margin: "6px 0 0" },
          text: "Always on: you see who switches tab or app, minimises the window, presses PrtScn or tries to copy. Students are told before the game starts. Exam mode also makes laptops open the test in full screen and records leaving it.",
        }),
      ),
      t.mode === "teams"
        ? e(
            "div",
            { class: "field" },
            e("label", { text: "Teams" }),
            s("teamCount", [
              [2, "2 teams"],
              [3, "3 teams"],
              [4, "4 teams"],
            ]),
          )
        : null,
      t.mode === "teams"
        ? e(
            "div",
            { class: "field" },
            e("label", { text: "How students get a team" }),
            s("teamPick", [
              ["auto", "Balanced automatically"],
              ["choose", "Students choose"],
            ]),
          )
        : null,
      e("div", { class: "hactions" }, i),
    ),
    P,
  ),
    d(),
    yt());
}
var P = e("section", { class: "recent card", "aria-labelledby": "recent-h" }),
  gt = (t) => {
    let s = new Date(t),
      n = new Date(),
      a = s.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      r = new Date(n);
    return (
      r.setDate(n.getDate() - 1),
      s.toDateString() === n.toDateString()
        ? `Today ${a}`
        : s.toDateString() === r.toDateString()
          ? `Yesterday ${a}`
          : `${s.toLocaleDateString([], { day: "numeric", month: "short" })} ${a}`
    );
  };
async function yt() {
  let t = await b(h, "arena_recent_games", { p_hours: 48 });
  if (l.created) return;
  let s = [
    e("h2", { id: "recent-h", text: "Your games from the last 48 hours" }),
    e("p", {
      class: "muted",
      text: "Closed the tab by mistake? Open the game here. Running games keep going while the screen is closed.",
    }),
  ];
  if (t.error) return f(P, ...s, e("p", { class: "err", text: t.error }));
  let n = t.data.filter((a) => a.players > 0 || a.state !== "lobby" || Date.now() - new Date(a.createdAt) < 3 * 36e5);
  if (!n.length) return f(P, ...s, e("p", { class: "muted", text: "No games yet." }));
  f(
    P,
    ...s,
    e(
      "ul",
      { class: "recent-list" },
      n.map((a) => {
        let r =
            a.state === "final"
              ? ["done", "Finished"]
              : a.state === "lobby"
                ? ["wait", "Waiting in lobby"]
                : [
                    "live",
                    a.endsAt
                      ? `Running \xB7 ends ${new Date(a.endsAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`
                      : "Running",
                  ],
          i = `${a.players} ${a.players === 1 ? "player" : "players"}${a.pace === "self" && a.state !== "lobby" ? ` \xB7 ${a.submitted} submitted` : ""}`;
        return e(
          "li",
          { class: "recent-row" },
          e(
            "div",
            { class: "recent-info" },
            e("b", { text: R(a.title) || "Game" }),
            e("span", { class: "muted", text: `${gt(a.createdAt)} \xB7 PIN ${a.pin} \xB7 ${a.total} questions \xB7 ${i}` }),
            e("span", { class: `rstate ${r[0]}`, text: r[1] }),
          ),
          e(
            "div",
            { class: "recent-ctl" },
            e(
              "button",
              { type: "button", class: "mini wide", onclick: () => V(a.pin) },
              a.state === "final" ? "View results" : "Open",
            ),
            a.players > 0 ? e("button", { type: "button", class: "mini wide", onclick: () => lt(a.pin) }, "CSV") : null,
          ),
        );
      }),
    ),
  );
}
function bt() {
  let t = l.view;
  if (!t) return;
  (document.getElementById("btn-end").classList.toggle("hidden", t.state === "final" || t.state === "lobby"),
    (document.getElementById("bar-sub").textContent = t.title));
  let s = l.lastState !== t.state || l.lastQ !== t.qIndex;
  (s && l.stopTimer && (l.stopTimer(), (l.stopTimer = null)),
    t.state === "lobby"
      ? $t(t)
      : t.state === "question" && t.pace === "self"
        ? vt(t)
        : t.state === "question"
          ? st(t, s)
          : t.state === "reveal"
            ? (st(t, s), s && $.reveal())
            : t.state === "leaderboard"
              ? kt(t)
              : t.state === "final" && (St(t), s && ($.fanfare(), K())),
    (l.lastState = t.state),
    (l.lastQ = t.qIndex));
}
var ct = (t) => {
    let s = Math.round((t || 0) / 1e3);
    return s < 60 ? `${s} s` : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  },
  W = (t) => !!t && (t.away > 0 || t.awayNow || t.fsExits > 0 || t.shots > 0 || t.copies > 0);
function rt(t) {
  let s = [];
  return (
    t.away && s.push(`left the page ${t.away}\xD7 (${ct(t.awayMs)})`),
    t.fsExits && s.push(`left full screen ${t.fsExits}\xD7`),
    t.shots && s.push(`PrtScn ${t.shots}\xD7`),
    t.copies && s.push(`tried to copy ${t.copies}\xD7`),
    s
  );
}
function dt(t) {
  if (!W(t)) return e("span", { class: "flag none", "aria-hidden": "true" });
  let s = rt(t),
    n = t.awayNow
      ? "\u26A0 away now"
      : `\u26A0 ${[t.away ? `${t.away}\xD7 ${ct(t.awayMs)}` : null, t.fsExits ? `FS ${t.fsExits}` : null, t.shots ? `PrtScn ${t.shots}` : null, t.copies ? `copy ${t.copies}` : null].filter(Boolean).join(" \xB7 ")}`;
  return e(
    "span",
    {
      class: `flag${t.awayNow ? " now" : ""}`,
      title: s.join(", ") || "Away right now",
      "aria-label": `Fair play: ${t.awayNow ? "away right now. " : ""}${s.join(", ")}`,
    },
    n,
  );
}
function wt(t) {
  let s = (t.players || []).filter((n) => W(n.flags));
  return s.length
    ? e(
        "div",
        { class: "flagstrip" },
        e("b", { text: "Fair play: " }),
        s.map((n) => e("span", { class: "fs-item" }, n.name, " ", dt(n.flags))),
      )
    : null;
}
function xt(t) {
  let s = (t.players || []).filter((n) => W(n.flags)).sort((n, a) => (a.flags.awayMs || 0) - (n.flags.awayMs || 0));
  return e(
    "div",
    { class: "card fairreport" },
    e("h2", { text: "Fair play report" }),
    s.length
      ? e(
          "ul",
          {},
          s.map((n) => e("li", {}, e("b", { text: n.name }), e("span", { text: ` \u2014 ${rt(n.flags).join(", ")}` }))),
        )
      : e("p", { class: "muted", text: "Nobody left the page, left full screen, pressed PrtScn or tried to copy." }),
    e("p", {
      class: "muted small",
      text: "Short gaps (under 2 seconds) are ignored. A notification or a click outside the window can also count, so check before you decide.",
    }),
  );
}
var j = (t, s) => e("span", { class: "avatar" }, J(X(t.avatar, s))),
  G = (t, s) => t.teams.find((n) => n.id === s),
  tt = new Set();
function et(t, s) {
  let n = !tt.has(s.id);
  return (
    tt.add(s.id),
    e(
      "button",
      {
        class: `pchip${n ? " pop" : ""}${s.connected ? "" : " off"}`,
        type: "button",
        title: "Remove this player",
        onclick: () => H(`Remove "${s.name}" from the game?`, () => E("kick", s.id)),
      },
      j(s, 72),
      e("span", { class: "nm", text: s.name }),
    )
  );
}
function $t(t) {
  (t.players.length > l.lastPlayers && $.join(), (l.lastPlayers = t.players.length));
  let s = l.created,
    n = e(
      "div",
      { class: "joinbox card" },
      e("span", { class: "tag", text: "Join on your phone" }),
      s ? e("img", { src: s.qr, alt: `QR code for ${s.joinUrl}` }) : null,
      e("div", { class: "url", text: s ? s.joinHost : "" }),
      e("div", { class: "muted", text: "Game PIN" }),
      e("div", { class: "pin", text: t.pin }),
      e("div", {
        class: "muted",
        style: { marginTop: "8px" },
        text:
          t.pace === "self"
            ? `Self-paced \xB7 ${Math.round(t.timeLimitMs / 6e4)} minutes`
            : `Teacher-led \xB7 ${Math.round(t.timeLimitMs / 1e3)} s per question`,
      }),
    ),
    a;
  t.mode === "teams"
    ? (a = e(
        "div",
        { class: "teamcols" },
        t.teams.map((i) =>
          e(
            "div",
            { class: "teamcol" },
            e("h3", {}, teamLogo(i, "md"), `${i.name} \xB7 ${i.members}`),
            e(
              "div",
              { class: "pgrid" },
              t.players.filter((d) => d.team === i.id).map((d) => et(t, d)),
            ),
          ),
        ),
      ))
    : (a = e(
        "div",
        { class: "pgrid" },
        t.players.map((i) => et(t, i)),
      ));
  let r = e(
    "div",
    { class: "roster card" },
    e(
      "div",
      { class: "roster-head" },
      e("h2", { text: `${t.players.length} ${t.players.length === 1 ? "player" : "players"}` }),
      e(
        "button",
        { class: "btn gold", type: "button", disabled: !t.players.length, onclick: () => E("start") },
        "Start the game",
      ),
    ),
    t.players.length ? a : e("p", { class: "muted", text: "Waiting for students to join\u2026 Click a player to remove them." }),
  );
  f(S, e("div", { class: "lobby" }, n, r));
}
function st(t, s) {
  let n = t.question,
    a = t.state === "reveal" ? t.reveal : null,
    r = a ? Math.max(1, a.answeredCount) : 1,
    i = e("div", { class: "secs" }),
    d = e("div", { class: "timerbar" }, e("i")),
    x = e(
      "div",
      { class: "qtop" },
      e("div", { class: "qn", text: `Question ${n.index + 1} of ${n.total}` }),
      a ? e("div", { class: "ans", text: `${a.answeredCount} of ${a.rosterCount} answered` }) : d,
      a ? null : e("div", { class: "ans", text: `${t.answeredCount}/${t.playerCount} answered` }),
      a ? null : i,
    ),
    _ = e(
      "div",
      { class: "opts" },
      n.options.map((u) => {
        let m = ["opt"];
        a && m.push(u.id === n.answer ? "right" : "dim");
        let T = (a && a.counts[u.id]) || 0,
          y = a ? e("span", { class: "barfill", style: { width: `${Math.round((T / r) * 100)}%` } }) : null;
        return e(
          "div",
          { class: m.join(" "), "data-id": u.id },
          y,
          e("span", { class: "L", text: u.id }),
          e("span", { class: "tx" }, B(u.text)),
          a ? e("span", { class: "cnt", text: `${T}` }) : null,
        );
      }),
    ),
    o = n.passage ? e("div", { class: "passage" }, B(n.passage)) : null,
    c = e(
      "div",
      {},
      e("h2", { class: "stem" }, B(n.stem)),
      _,
      a && n.explanation
        ? e("div", { class: "explainbox card" }, e("b", { text: "Why " + n.answer + ": " }), n.explanation)
        : null,
      a && a.fastest ? e("p", { class: "muted", text: `Fastest correct answer: ${a.fastest}` }) : null,
    ),
    p = e(
      "div",
      { class: "hactions" },
      a
        ? e("button", { class: "btn gold", type: "button", onclick: () => E("next") }, "Show leaderboard")
        : e("button", { class: "btn ghost", type: "button", onclick: () => E("close") }, "Stop and show the answer"),
    );
  if ((f(S, x, wt(t), e("div", { class: `hq${n.passage ? "" : " nopassage"}` }, o, c), p), !a)) {
    l.stopTimer && l.stopTimer();
    let u = null;
    l.stopTimer = D(Math.max(0, t.remainingMs - (performance.now() - (t._at || performance.now()))), t.timeLimitMs, (m, T) => {
      let y = Math.ceil(m / 1e3);
      (m <= 0 && N !== n.index && ((N = n.index), setTimeout(() => b(h, "arena_tick", { p_pin: t.pin }).then(k), 1e3)),
        (i.textContent = y),
        i.classList.toggle("low", y <= 5),
        (d.firstChild.style.transform = `scaleX(${T})`),
        d.classList.toggle("low", y <= 5),
        y !== u && y <= 5 && y > 0 && $.tick(),
        (u = y));
    });
  }
}
function Y(t, s = !0) {
  let n = Math.max(1, ...t.teams.map((a) => a.score));
  return e(
    "div",
    { class: "teambars" },
    [...t.teams]
      .sort((a, r) => r.score - a.score)
      .map((a) => {
        let r = e("i", { style: { background: a.color, width: s ? "0%" : `${(a.score / n) * 100}%` } });
        return (
          s && requestAnimationFrame(() => requestAnimationFrame(() => (r.style.width = `${(a.score / n) * 100}%`))),
          e(
            "div",
            { class: `teambar${s ? " rise" : ""}` },
            e("span", {}, teamLogo(a, "md"), " ", a.name),
            e("div", { class: "track" }, r),
            e("span", { class: "v", text: L(a.score) }),
          )
        );
      }),
  );
}
function vt(t) {
  let s = (i) => {
      let d = Math.max(0, Math.ceil(i / 1e3));
      return `${Math.floor(d / 60)}:${String(d % 60).padStart(2, "0")}`;
    },
    n = e("div", { class: "secs clock" }),
    a = e("div", { class: "timerbar" }, e("i")),
    r = (t.progress || []).map((i) =>
      e(
        "div",
        { class: `prow card${i.finished ? " fin" : ""}` },
        e("span", { class: "rk", text: i.rank }),
        j(i, 44),
        e(
          "span",
          { class: "nm" },
          i.name,
          t.mode === "teams" && i.team && G(t, i.team)
            ? e("span", { class: "muted team-tag" }, " \xB7 ", teamLogo(G(t, i.team), "sm"), G(t, i.team).name)
            : null,
        ),
        e(
          "span",
          { class: "prog" },
          e("span", { class: "track" }, e("i", { style: { width: `${Math.round((i.done / t.total) * 100)}%` } })),
          e("span", { class: "cnt", text: `${i.done}/${t.total}` }),
        ),
        e("span", { class: "ok-n", text: `\u2713 ${i.correct}` }),
        e("span", { class: "sc", text: L(i.score) }),
        dt(i.flags),
        i.finished ? e("span", { class: "badge-pill", text: "Submitted" }) : e("span", { class: "muted", text: "working\u2026" }),
      ),
    );
  (f(
    S,
    e(
      "div",
      { class: "qtop" },
      e("div", { class: "qn", text: "Self-paced game" }),
      a,
      e("div", { class: "ans", text: `${t.submittedCount}/${t.playerCount} submitted` }),
      n,
    ),
    t.mode === "teams" ? Y(t, !1) : null,
    e("div", { class: "selfboard" }, r.length ? r : e("p", { class: "muted", text: "No players." })),
    e(
      "div",
      { class: "hactions" },
      e(
        "button",
        {
          class: "btn ghost",
          type: "button",
          onclick: () => H("End the game now? Students' checked answers count; the rest score nothing.", () => E("end")),
        },
        "End the game now",
      ),
    ),
  ),
    l.stopTimer && l.stopTimer(),
    (l.stopTimer = D(Math.max(0, t.remainingMs - (performance.now() - (t._at || performance.now()))), t.timeLimitMs, (i, d) => {
      ((n.textContent = s(i)),
        n.classList.toggle("low", i <= 6e4),
        (a.firstChild.style.transform = `scaleX(${d})`),
        a.classList.toggle("low", i <= 6e4),
        i <= 0 && N !== "self" && ((N = "self"), setTimeout(() => b(h, "arena_tick", { p_pin: t.pin }).then(k), 2500)));
    })));
}
function kt(t) {
  let s = t.qIndex + 1 >= t.total,
    n = t.leaderboard.map((a, r) =>
      e(
        "div",
        { class: "lbrow card rise", style: { animationDelay: `${r * 60}ms` } },
        e("span", { class: "rk", text: a.rank }),
        j(a, 54),
        e(
          "span",
          { class: "nm" },
          a.name,
          a.move > 0
            ? e("span", { class: "mv up", text: `\u25B2${a.move}` })
            : a.move < 0
              ? e("span", { class: "mv down", text: `\u25BC${-a.move}` })
              : null,
          t.mode === "teams" && a.team
            ? e("span", { class: "muted team-tag" }, " \xB7 ", teamLogo(G(t, a.team), "sm"), G(t, a.team).name)
            : null,
        ),
        e(
          "span",
          {},
          e("span", { class: "sc", text: L(a.score) }),
          a.lastGain ? e("span", { class: "gain", text: `+${L(a.lastGain)}` }) : null,
        ),
      ),
    );
  f(
    S,
    e("h1", { class: "winner-banner", text: t.mode === "teams" ? "Team standings" : "Leaderboard" }),
    t.mode === "teams" ? Y(t) : null,
    e("div", { class: "lb" }, n),
    e(
      "div",
      { class: "hactions" },
      e("button", { class: "btn gold", type: "button", onclick: () => E("next") }, s ? "Show the podium" : "Next question"),
    ),
  );
}
function St(t) {
  let s = t.leaderboard || [],
    n = (i, d) =>
      i
        ? e(
            "div",
            { class: `pod p${d} rise`, style: { animationDelay: `${(3 - d) * 250}ms` } },
            j(i, d === 1 ? 150 : 116),
            e("div", { class: "nm", text: i.name }),
            e("div", { class: "sc", text: `${L(i.score)} points` }),
            e("div", { class: "block", text: d }),
          )
        : e("div", { class: `pod p${d}` }),
    a = "Final results",
    wl = null;
  if (t.mode === "teams" && t.teams.length) {
    let i = [...t.teams].sort((d, x) => x.score - d.score);
    ((a = i[0].score === i[1].score ? "It's a draw between the top teams!" : `Team ${i[0].name} wins!`),
      i[0].score !== i[1].score && (wl = e("div", { class: "winner-logo" }, teamLogo(i[0], "xl"))));
  }
  let r = l.created;
  f(
    S,
    wl,
    e("h1", { class: "winner-banner", text: a }),
    t.mode === "teams" ? Y(t) : null,
    e("div", { class: "podium" }, n(s[1], 2), n(s[0], 1), n(s[2], 3)),
    xt(t),
    e(
      "div",
      { class: "final-actions" },
      r ? e("button", { class: "btn ghost", type: "button", onclick: () => lt() }, "Download results (CSV)") : null,
      e(
        "button",
        {
          class: "btn gold",
          type: "button",
          onclick: () => {
            (F(), (l.lastState = null), q());
          },
        },
        "New game",
      ),
    ),
  );
}
it();
