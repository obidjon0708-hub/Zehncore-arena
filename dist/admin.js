// Admin page. The server checks the teacher account on every call; nothing here grants access.
import { a as t, b as fill, d as rich, f as num, n as makeClient, o as rpc } from "./shared.js";

const main = document.getElementById("main");
const actions = document.getElementById("bar-actions");
const client = makeClient({ persist: true });
const TZ = "Asia/Tashkent";
const state = { tab: "activity", preset: "today", from: null, to: null, today: null, week: 0 };
let request = 0;
let waiting = 0;

const fmt = (options) => {
  const f = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, ...options });
  return (value) => f.format(new Date(value));
};
const dateTime = fmt({ day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const dayName = fmt({ weekday: "short", day: "numeric", month: "short" });
const shortDay = fmt({ day: "numeric", month: "short" });
const noon = (day) => `${day}T12:00:00+05:00`;
const shift = (day, by) => new Date(Date.parse(`${day}T00:00:00Z`) + by * 864e5).toISOString().slice(0, 10);
const plural = (n, word) => `${num(n)} ${word}${n === 1 ? "" : "s"}`;
const pct = (n) => (n == null ? "–" : `${n}%`);
const duration = (ms) => {
  const s = Math.round(ms / 1000);
  if (s >= 3600) return "over 1 hour";
  return s < 60 ? `${s} s` : `${Math.floor(s / 60)} min ${s % 60} s`;
};

const LEVELS = { none: "No signs", low: "Low", medium: "Medium", high: "High" };
const level = (value) => t("span", { class: `lvl ${value || "off"}` }, LEVELS[value] || "Not tracked");
const evidence = (f) =>
  [
    f.away && `left the page ${f.away}× (${duration(f.awayMs)})`,
    f.shots && `pressed PrtScn ${f.shots}×`,
    f.copies && `tried to copy ${f.copies}×`,
    f.fs && `left full screen ${f.fs}×`,
  ]
    .filter(Boolean)
    .join(", ");
const LEVEL_NOTE =
  "Cheating level comes from leaving the page, screenshots, copying and leaving full screen during Arena games. A phone call or notification can also count, so look at the signs before you decide. The Sat_bek website does not record these signs.";

function table(heads, rows, empty) {
  if (!rows.length) return t("div", { class: "adm-tablewrap" }, t("p", { class: "adm-empty", text: empty }));
  return t(
    "div",
    { class: "adm-tablewrap", tabindex: "0", role: "region", "aria-label": "Table" },
    t(
      "table",
      {},
      t("thead", {}, t("tr", {}, heads.map((h) => t("th", { scope: "col", class: h.startsWith("#") ? "n" : null, text: h.replace("#", "") })))),
      t("tbody", {}, rows),
    ),
  );
}
const cell = (...children) => t("td", {}, ...children);
const numCell = (value) => t("td", { class: "n", text: String(value) });

function showLogin(message = "") {
  request++;
  actions.classList.add("hidden");
  const mail = t("input", { id: "ad-mail", type: "email", autocomplete: "username", required: true });
  const pass = t("input", { id: "ad-pass", type: "password", autocomplete: "current-password", required: true });
  const err = t("p", { class: "err", role: "alert", text: message });
  const go = t("button", { class: "btn", type: "submit" }, "Sign in");
  const submit = async (ev) => {
    ev.preventDefault();
    go.disabled = true;
    err.textContent = "";
    const { error } = await client.auth.signInWithPassword({ email: mail.value.trim(), password: pass.value });
    if (!error) return start();
    go.disabled = false;
    err.textContent =
      error.code === "invalid_credentials"
        ? "Wrong email or password."
        : error.status
          ? error.message
          : "Could not reach the server. Check your internet and try again.";
  };
  fill(
    main,
    t(
      "form",
      { class: "card adm-login", onsubmit: submit },
      t("h1", { text: "Admin sign in" }),
      t("div", { class: "field" }, t("label", { for: "ad-mail", text: "Email" }), mail),
      t("div", { class: "field" }, t("label", { for: "ad-pass", text: "Password" }), pass),
      err,
      go,
    ),
  );
  mail.focus();
}

// Loads data for a view. A newer request always wins over a slower older one.
async function load(name, args, draw) {
  const mine = ++request;
  main.setAttribute("aria-busy", "true");
  const res = await rpc(client, name, args);
  if (mine !== request) return;
  main.removeAttribute("aria-busy");
  if (res.error) {
    if (/teacher account|permission denied|jwt/i.test(res.error)) {
      // An approved teacher keeps their session, so opening this page by mistake doesn't sign them out of the teacher screen.
      return fill(
        main,
        t("h1", { text: "This account can't open the admin page" }),
        t("p", { class: "adm-note", text: "Only the Sat_bek admin can see it. To use another account, sign out first." }),
        t("a", { class: "adm-link", href: "/host" }, "Go to the teacher screen"),
      );
    }
    return fill(
      main,
      tabs(),
      t("p", { class: "err", role: "alert", text: res.error }),
      t("button", { class: "btn small", type: "button", onclick: render }, "Try again"),
    );
  }
  draw(res.data);
}

function tabs() {
  const tab = (id, label) =>
    t(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": String(state.tab === id),
        onclick: () => {
          state.tab = id;
          render();
        },
      },
      label,
    );
  return t("div", { class: "adm-tabs", role: "tablist" }, tab("activity", "Activity"), tab("reports", "Weekly reports"), tab("teachers", waiting ? `Teachers (${waiting} waiting)` : "Teachers"));
}

function filters() {
  const set = (preset, back, until = 0) => () => {
    state.preset = preset;
    state.from = state.today && shift(state.today, -back);
    state.to = state.today && shift(state.today, -until);
    render();
  };
  const button = (id, label, onclick) =>
    t("button", { type: "button", "aria-pressed": String(state.preset === id), onclick }, label);
  return t(
    "div",
    { class: "adm-filter", role: "group", "aria-label": "Period" },
    button("today", "Today", set("today", 0)),
    button("yesterday", "Yesterday", set("yesterday", 1, 1)),
    button("week", "Last 7 days", set("week", 6)),
    button("month", "Last 30 days", set("month", 29)),
    t("input", {
      type: "date",
      "aria-label": "Choose a day",
      value: state.from === state.to ? state.from : "",
      max: state.today,
      onchange: (ev) => {
        if (!ev.target.value) return;
        state.preset = "day";
        state.from = state.to = ev.target.value;
        render();
      },
    }),
    t("button", { type: "button", class: "end", onclick: render }, "Refresh"),
  );
}

function chart(title, series, key, unit) {
  const max = Math.max(1, ...series.map((d) => d[key]));
  return t(
    "figure",
    { class: "adm-chart", style: { margin: "0" } },
    t("h3", { text: title }),
    t(
      "div",
      { class: "adm-plot", role: "img", "aria-label": `${title}. ${series.map((d) => `${dayName(noon(d.day))}: ${d[key]}`).join(", ")}` },
      series.map((d, i) =>
        t(
          "div",
          { class: i * 2 < series.length ? "adm-col" : "adm-col end" },
          t("i", { style: { height: `${(100 * d[key]) / max}%` } }),
          t("span", { text: `${dayName(noon(d.day))}: ${unit(d[key])}` }),
        ),
      ),
    ),
    t("div", { class: "adm-axis", "aria-hidden": "true" }, t("span", { text: shortDay(noon(series[0].day)) }), t("span", { text: `Highest: ${num(Math.max(...series.map((d) => d[key])))}` }), t("span", { text: shortDay(noon(series.at(-1).day)) })),
  );
}

function studentRows(students) {
  return students.map((s) =>
    t(
      "tr",
      {},
      cell(
        t("button", { class: "adm-name", type: "button", onclick: () => showStudent(s) }, s.name),
        s.account ? null : t("span", { class: "adm-sub", text: "Nickname only, no account" }),
      ),
      numCell(num(s.answered)),
      numCell(num(s.correct)),
      numCell(pct(s.pct)),
      cell(level(s.level), t("span", { class: "adm-sub", text: evidence(s) })),
    ),
  );
}

function drawActivity(o) {
  Object.assign(state, { today: o.today, from: o.from, to: o.to });
  const answered = o.students.reduce((n, s) => n + s.answered, 0);
  const correct = o.students.reduce((n, s) => n + s.correct, 0);
  const watch = o.students.filter((s) => s.level === "medium" || s.level === "high");
  const tile = (label, value, note) => t("div", { class: "adm-tile" }, t("dt", { text: label }), t("dd", {}, num(value), t("small", { text: note })));
  fill(
    main,
    tabs(),
    filters(),
    t(
      "dl",
      { class: "adm-tiles", style: { margin: "0" } },
      tile("Signed in", o.signIns, `${num(o.visits)} opened the Arena`),
      tile("New accounts", o.newAccounts.length, `${num(o.accounts)} in total`),
      tile("Solved questions", o.students.length, o.students.length === 1 ? "student" : "students"),
      tile("Questions answered", answered, answered ? `${Math.round((100 * correct) / answered)}% correct` : "none yet"),
      tile("Cheating signs", watch.length, "medium or high"),
    ),
    t(
      "div",
      { class: "adm-charts" },
      chart("Students who solved questions", o.series, "solvers", (n) => plural(n, "student")),
      chart("Students who signed in", o.series, "signIns", (n) => plural(n, "student")),
      chart("New accounts", o.series, "new", (n) => plural(n, "account")),
    ),
    t("h2", { text: "Students" }),
    t("p", { class: "adm-note", text: `Choose a name to see every question they answered. ${LEVEL_NOTE}` }),
    table(["Student", "#Answered", "#Correct", "#Score", "Cheating level"], studentRows(o.students), "Nobody answered a question in this period."),
    t("h2", { text: "Questions" }),
    t("p", { class: "adm-note", text: o.questions.length >= 300 ? "The 300 most answered questions." : "Every question answered in this period, most answered first." }),
    table(
      ["Question", "#Students", "#Correct", "#Score"],
      o.questions.map((q) =>
        t(
          "tr",
          {},
          t(
            "td",
            { class: "adm-q" },
            q.passage ? t("p", { class: "src" }, rich(q.passage.length >= 160 ? `${q.passage.replace(/[⟦⟧]/g, "")}…` : q.passage)) : t("p", {}, rich(q.stem)),
            t("span", { class: "adm-sub", text: [q.skill, q.id].filter(Boolean).join(" · ") }),
          ),
          numCell(num(q.students)),
          numCell(`${num(q.correct)} of ${num(q.answered)}`),
          numCell(pct(q.pct)),
        ),
      ),
      "No questions answered in this period.",
    ),
    o.newAccounts.length
      ? [
          t("h2", { text: "New accounts" }),
          table(["Name", "Created"], o.newAccounts.map((a) => t("tr", {}, cell(a.name), cell(dateTime(a.at)))), ""),
        ]
      : null,
    t("p", {
      class: "adm-note",
      text: `Accounts are shared by the Arena and the Sat_bek website, so sign-ins count both. Every sign-in is recorded from 26 December 2026; earlier days show only some of them. Times are Tashkent time.`,
    }),
  );
}

const SOURCES = { arena: "Arena", practice: "Website practice", mock: "Website test" };
function answerItem(a) {
  return t(
    "details",
    {},
    t(
      "summary",
      {},
      t("span", { class: `res ${a.correct ? "ok" : "no"}`, text: a.correct ? "Correct" : "Wrong" }),
      t("span", { class: "one" }, rich(a.passage || a.stem || ""), t("span", { class: "adm-sub", text: [a.skill, a.id, SOURCES[a.source]].filter(Boolean).join(" · ") })),
      t("time", { class: "muted", text: dateTime(a.at) }),
    ),
    t(
      "div",
      { class: "adm-full" },
      a.passage ? t("p", { class: "src" }, rich(a.passage)) : null,
      t("p", {}, rich(a.stem)),
      t(
        "ul",
        {},
        a.options.map((o) =>
          t(
            "li",
            { class: o.id === a.answer ? "right" : o.id === a.choice ? "wrong" : null },
            t("b", { text: o.id }),
            rich(o.text),
            o.id === a.choice ? " (their answer)" : o.id === a.answer ? " (correct answer)" : "",
          ),
        ),
      ),
      a.options.length ? null : t("p", { text: `Their answer: ${a.choice}. Correct answer: ${a.answer}.` }),
      a.ms ? t("p", { class: "muted", text: `Answered in ${duration(a.ms)}` }) : null,
    ),
  );
}

function showStudent(s) {
  load("arena_admin_student", { p_key: s.key, p_from: state.from, p_to: state.to }, (d) => {
    const right = d.answers.filter((a) => a.correct).length;
    const period = state.from === state.to ? dayName(noon(state.from)) : `${shortDay(noon(state.from))} to ${shortDay(noon(state.to))}`;
    fill(
      main,
      t("button", { class: "adm-link adm-back", type: "button", onclick: render }, "← All students"),
      t("h1", { tabindex: "-1", text: s.name }),
      t("p", {
        class: "adm-note",
        text: `${period}. ${right} of ${d.answers.length} correct${d.answers.length ? ` (${Math.round((100 * right) / d.answers.length)}%)` : ""}.${d.answers.length >= 400 ? " Showing the latest 400 answers." : ""}`,
      }),
      d.games.length
        ? [
            t("h2", { text: "Arena games" }),
            t("p", { class: "adm-note", text: "Unanswered questions count as wrong in a game's score." }),
            table(
              ["Game", "#Score", "Cheating level"],
              d.games.map((g) =>
                t(
                  "tr",
                  {},
                  cell(g.title, t("span", { class: "adm-sub", text: dateTime(g.at) })),
                  numCell(`${g.correct} of ${g.total}`),
                  cell(level(g.level), t("span", { class: "adm-sub", text: evidence(g) })),
                ),
              ),
              "",
            ),
          ]
        : null,
      t("h2", { text: "Questions answered" }),
      d.answers.length
        ? t("div", { class: "adm-ans" }, d.answers.map(answerItem))
        : t("p", { class: "muted", text: "No answers in this period." }),
    );
    scrollTo(0, 0);
    main.querySelector("h1").focus();
  });
}

const csvCell = (value) => {
  const s = String(value ?? "");
  // Names are typed by students, so a leading formula character is made harmless for Excel.
  return `"${(/^[=+\-@\t\r]/.test(s) ? `'${s}` : s).replaceAll('"', '""')}"`;
};
function downloadReport(r) {
  const heads = ["Student", "Account", "Answered", "Correct", "Score %", "Arena games", "Average game %", "Cheating level", "Games with signs", "Left page", "Seconds away", "PrtScn", "Copy", "Left full screen"];
  const rows = r.data.students.map((s) => [
    s.name, s.account ? "yes" : "no", s.answered, s.correct, s.pct, s.games, s.gameAvg, LEVELS[s.level] || "Not tracked", s.flagged,
    s.away, Math.round(s.awayMs / 1000), s.shots, s.copies, s.fs,
  ]);
  const csv = `\ufeff${[heads, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n")}`;
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  t("a", { href: url, download: `satbek-week-${r.end.slice(0, 10)}.csv` }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function drawReports(d) {
  const weeks = [{ ...d.current, open: true }, ...d.saved];
  const r = weeks[state.week] || weeks[0];
  const name = (w) => `${shortDay(w.start)} to ${shortDay(w.end)}${w.open ? " (so far)" : ""}`;
  const pick = t(
    "select",
    {
      id: "ad-week",
      onchange: (ev) => {
        state.week = Number(ev.target.value);
        drawReports(d);
      },
    },
    weeks.map((w, i) => t("option", { value: String(i), selected: weeks[i] === r }, name(w))),
  );
  const s = r.data.students;
  fill(
    main,
    tabs(),
    t(
      "div",
      { class: "adm-rephead" },
      t("div", {}, t("label", { for: "ad-week", class: "sr", text: "Week" }), pick),
      s.length ? t("button", { class: "btn ghost small", type: "button", onclick: () => downloadReport(r) }, "Download for Excel") : null,
    ),
    t("p", {
      class: "adm-note",
      text: `${plural(s.length, "student")} solved questions, ${num(r.data.signIns)} signed in, ${plural(r.data.newAccounts, "new account")}. Weeks run from Sunday 20:00 to Sunday 20:00. ${LEVEL_NOTE}`,
    }),
    table(
      ["Student", "#Answered", "#Score", "#Average game", "Cheating level"],
      s.map((x) =>
        t(
          "tr",
          {},
          cell(t("b", { text: x.name }), x.account ? null : t("span", { class: "adm-sub", text: "Nickname only, no account" })),
          numCell(num(x.answered)),
          numCell(pct(x.pct)),
          t("td", { class: "n" }, pct(x.gameAvg), t("span", { class: "adm-sub", text: x.games ? plural(x.games, "game") : "" })),
          cell(level(x.level), t("span", { class: "adm-sub", text: x.flagged ? `${x.flagged} of ${plural(x.games, "game")}: ${evidence(x)}` : "" })),
        ),
      ),
      "Nobody answered a question in this week.",
    ),
    t("p", {
      class: "adm-note",
      text: "Score is correct answers out of the questions a student answered. Average game counts unanswered questions as wrong. The cheating level is the highest level from any one game.",
    }),
  );
}

function drawTeachers(list) {
  waiting = list.filter((x) => !x.approved).length;
  const set = (x, ok) => (ev) => {
    ev.target.disabled = true;
    load("arena_admin_set_teacher", { p_user: x.id, p_ok: ok }, drawTeachers);
  };
  const button = (label, x, ok) =>
    t("button", { class: ok ? "btn small" : "btn ghost small", type: "button", "aria-label": `${label} ${x.name || x.email}`, onclick: set(x, ok) }, label);
  const rows = (approved) =>
    list
      .filter((x) => x.approved === approved)
      .map((x) =>
        t(
          "tr",
          {},
          cell(t("b", { text: x.name || "No name" }), t("span", { class: "adm-sub", text: x.email })),
          cell(dateTime(x.at)),
          approved ? cell(button("Remove", x, false)) : cell(button("Approve", x, true), " ", button("Decline", x, false)),
        ),
      );
  fill(
    main,
    tabs(),
    t("p", {
      class: "adm-note",
      text: "Teachers you approve can use every Arena question set and run their own games. They can't open this admin page or see your games. Approve only people you know.",
    }),
    t("h2", { text: "Waiting for you" }),
    table(["Teacher", "Asked", "Your answer"], rows(false), "Nobody is waiting."),
    t("h2", { text: "Approved teachers" }),
    table(["Teacher", "Approved", "Access"], rows(true), "You haven't approved any teachers yet."),
  );
}

function render() {
  if (state.tab === "teachers") return load("arena_admin_teachers", {}, drawTeachers);
  if (state.tab === "reports") return load("arena_admin_reports", {}, drawReports);
  const range = state.preset === "today" ? {} : { p_from: state.from, p_to: state.to };
  return load("arena_admin_overview", range, drawActivity);
}

async function start() {
  actions.classList.remove("hidden");
  fill(main, t("p", { class: "muted", role: "status", text: "Loading…" }));
  const teachers = await rpc(client, "arena_admin_teachers");
  if (!teachers.error) waiting = teachers.data.filter((x) => !x.approved).length;
  render();
}

document.getElementById("btn-out").onclick = async () => {
  await client.auth.signOut({ scope: "local" });
  Object.assign(state, { tab: "activity", preset: "today", week: 0 });
  showLogin();
};

const { data } = await client.auth.getSession();
data.session ? start() : showLogin();
