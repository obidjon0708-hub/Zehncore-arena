function f(t, e = {}, ...r) {
  let l = document.createElement(t);
  for (let [i, c] of Object.entries(e || {}))
    c == null ||
      c === !1 ||
      (i === "class"
        ? (l.className = c)
        : i === "text"
          ? (l.textContent = c)
          : i === "style"
            ? Object.assign(l.style, c)
            : i.startsWith("on")
              ? l.addEventListener(i.slice(2), c)
              : l.setAttribute(i, c === !0 ? "" : c));
  for (let i of r.flat()) i != null && i !== !1 && l.append(i instanceof Node ? i : document.createTextNode(String(i)));
  return l;
}
function E(t, ...e) {
  t.replaceChildren(...e.flat().filter((r) => r != null && r !== !1));
}
function k(t) {
  let e = document.createElement("template");
  return ((e.innerHTML = t), e.content.firstElementChild);
}
function M(t) {
  let e = document.createDocumentFragment();
  return (
    String(t || "")
      .split(/(_{3,}|⟦[^⟧]*⟧)/)
      .forEach((r) => {
        /^_{3,}$/.test(r)
          ? e.append(f("span", { class: "blank", "aria-label": "blank" }))
          : /^⟦[^⟧]*⟧$/.test(r)
            ? e.append(f("u", { class: "ul", text: r.slice(1, -1) }))
            : r && e.append(document.createTextNode(r));
      }),
    e
  );
}
function w(t) {
  let e = ["th", "st", "nd", "rd"],
    r = t % 100;
  return t + (e[(r - 20) % 10] || e[r] || e[0]);
}
function g(t) {
  return Number(t || 0).toLocaleString("en-US");
}
function F(t, e = 2600) {
  let r = f("div", { class: "toast", role: "status", text: t });
  (document.body.append(r), setTimeout(() => r.remove(), e));
}
function B(t, e, r) {
  let l = performance.now() + t,
    i,
    c = () => {
      let o = Math.max(0, l - performance.now());
      (r(o, e ? o / e : 0), o > 0 && (i = requestAnimationFrame(c)));
    };
  return (c(), () => cancelAnimationFrame(i));
}
function C(t = 3200) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let e = f("canvas", { id: "confetti" });
  document.body.append(e);
  let r = e.getContext("2d"),
    l = (e.width = innerWidth),
    i = (e.height = innerHeight),
    c = ["#D4952B", "#E2B65A", "#4A7BA6", "#6E7A3A", "#8E3415", "#4A2F63"],
    o = Array.from({ length: 160 }, () => ({
      x: Math.random() * l,
      y: -20 - Math.random() * i * 0.5,
      vx: -1 + Math.random() * 2,
      vy: 2 + Math.random() * 3,
      r: 4 + Math.random() * 5,
      a: Math.random() * 6,
      va: -0.1 + Math.random() * 0.2,
      c: c[(Math.random() * c.length) | 0],
    })),
    s = performance.now();
  (function L(A) {
    r.clearRect(0, 0, l, i);
    for (let n of o)
      ((n.x += n.vx),
        (n.y += n.vy),
        (n.a += n.va),
        r.save(),
        r.translate(n.x, n.y),
        r.rotate(n.a),
        (r.fillStyle = n.c),
        r.fillRect(-n.r, -n.r / 2, n.r * 2, n.r),
        r.restore());
    A - s < t ? requestAnimationFrame(L) : e.remove();
  })(s);
}
var Q = {
  ctx: null,
  muted: localStorage.getItem("arena:muted") === "1",
  toggle() {
    return ((this.muted = !this.muted), localStorage.setItem("arena:muted", this.muted ? "1" : "0"), this.muted);
  },
  tone(t, e = 0.12, r = "sine", l = 0.08, i = 0) {
    if (!this.muted)
      try {
        this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
        let c = this.ctx.currentTime + i,
          o = this.ctx.createOscillator(),
          s = this.ctx.createGain();
        ((o.type = r),
          (o.frequency.value = t),
          s.gain.setValueAtTime(l, c),
          s.gain.exponentialRampToValueAtTime(1e-4, c + e),
          o.connect(s).connect(this.ctx.destination),
          o.start(c),
          o.stop(c + e + 0.02));
      } catch {}
  },
  tick() {
    this.tone(880, 0.06, "square", 0.03);
  },
  join() {
    (this.tone(660, 0.08), this.tone(990, 0.1, "sine", 0.06, 0.08));
  },
  reveal() {
    [523, 659, 784].forEach((t, e) => this.tone(t, 0.16, "triangle", 0.08, e * 0.09));
  },
  fanfare() {
    [523, 659, 784, 1046, 784, 1046].forEach((t, e) => this.tone(t, 0.22, "triangle", 0.09, e * 0.13));
  },
};
var a = (t = "#1E2433", e = 4.2, r = 62) =>
  `<circle cx="48" cy="${r}" r="${e}" fill="${t}"/><circle cx="72" cy="${r}" r="${e}" fill="${t}"/><circle cx="49.4" cy="${r - 1.4}" r="1.3" fill="#fff"/><circle cx="73.4" cy="${r - 1.4}" r="1.3" fill="#fff"/>`;
var y = (t = "#F2A0A0") =>
    `<circle cx="41" cy="73" r="4" fill="${t}" opacity=".55"/><circle cx="79" cy="73" r="4" fill="${t}" opacity=".55"/>`,
  h = {
    stork: () =>
      '<circle cx="60" cy="66" r="33" fill="#FFFFFF"/><path d="M40 40 Q46 30 56 34 Q50 36 48 42Z" fill="#1E2433"/>' +
      a() +
      y("#F5B5A5") +
      '<path d="M58 70 L92 80 L58 78Z" fill="#E8862E"/><path d="M58 74 L92 80 L58 78Z" fill="#C96A1A"/>',
    camel: () =>
      '<ellipse cx="38" cy="44" rx="6" ry="8" fill="#B8874E" transform="rotate(-25 38 44)"/><ellipse cx="82" cy="44" rx="6" ry="8" fill="#B8874E" transform="rotate(25 82 44)"/><ellipse cx="60" cy="64" rx="31" ry="33" fill="#D9A867"/><path d="M50 34 Q55 26 60 33 Q65 26 70 34" stroke="#8A5E2E" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M42 58 Q48 54 54 58" stroke="#1E2433" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M66 58 Q72 54 78 58" stroke="#1E2433" stroke-width="2.6" fill="none" stroke-linecap="round"/><ellipse cx="60" cy="80" rx="17" ry="12" fill="#ECC48C"/><ellipse cx="54" cy="77" rx="2.2" ry="3" fill="#6B4423"/><ellipse cx="66" cy="77" rx="2.2" ry="3" fill="#6B4423"/><path d="M54 86 Q60 90 66 86" stroke="#6B4423" stroke-width="2" fill="none" stroke-linecap="round"/>',
    owl: () =>
      '<path d="M33 46 L36 26 L50 38Z" fill="#7A5232"/><path d="M87 46 L84 26 L70 38Z" fill="#7A5232"/><circle cx="60" cy="66" r="33" fill="#9C6B44"/><ellipse cx="60" cy="74" rx="20" ry="22" fill="#D9B48A"/><circle cx="47" cy="60" r="11" fill="#FFF6E5"/><circle cx="73" cy="60" r="11" fill="#FFF6E5"/><circle cx="47" cy="60" r="5.5" fill="#1E2433"/><circle cx="73" cy="60" r="5.5" fill="#1E2433"/><circle cx="49" cy="58" r="1.8" fill="#fff"/><circle cx="75" cy="58" r="1.8" fill="#fff"/><path d="M55 70 L65 70 L60 79Z" fill="#E2B65A"/>',
    fox: () =>
      '<path d="M30 50 L36 22 L54 38Z" fill="#D9682B"/><path d="M90 50 L84 22 L66 38Z" fill="#D9682B"/><path d="M36 44 L38 30 L48 39Z" fill="#3A2418"/><path d="M84 44 L82 30 L72 39Z" fill="#3A2418"/><circle cx="60" cy="66" r="33" fill="#E8793A"/><path d="M27 70 Q44 70 52 84 Q60 98 68 84 Q76 70 93 70 Q88 96 60 99 Q32 96 27 70Z" fill="#FFF6EC"/>' +
      a() +
      '<ellipse cx="60" cy="84" rx="5" ry="3.6" fill="#1E2433"/>',
    cat: () =>
      '<path d="M30 52 L32 24 L54 40Z" fill="#8E96A3"/><path d="M90 52 L88 24 L66 40Z" fill="#8E96A3"/><path d="M35 46 L36 31 L48 40Z" fill="#F4B8C0"/><path d="M85 46 L84 31 L72 40Z" fill="#F4B8C0"/><circle cx="60" cy="66" r="33" fill="#A7AFBB"/><path d="M52 36 L56 46 M60 34 L60 45 M68 36 L64 46" stroke="#7D8592" stroke-width="3" stroke-linecap="round"/>' +
      a("#2F6B4F", 4.6) +
      '<path d="M56 72 L64 72 L60 76Z" fill="#E78A9A"/><path d="M60 76 Q56 81 51 79 M60 76 Q64 81 69 79" stroke="#1E2433" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M30 70 L46 72 M30 78 L46 76 M90 70 L74 72 M90 78 L74 76" stroke="#5A6270" stroke-width="1.6" stroke-linecap="round"/>',
    robot: () =>
      '<line x1="60" y1="24" x2="60" y2="34" stroke="#5A6270" stroke-width="3"/><circle cx="60" cy="22" r="4.5" fill="#E2B65A"/><rect x="27" y="34" width="66" height="62" rx="16" fill="#C9D1DC"/><rect x="21" y="56" width="7" height="18" rx="3" fill="#8E96A3"/><rect x="92" y="56" width="7" height="18" rx="3" fill="#8E96A3"/><rect x="36" y="48" width="48" height="24" rx="8" fill="#16213A"/><rect x="42" y="56" width="12" height="9" rx="3" fill="#5FE0D0"/><rect x="66" y="56" width="12" height="9" rx="3" fill="#5FE0D0"/><rect x="46" y="80" width="28" height="8" rx="3" fill="#8E96A3"/><path d="M53 80 V88 M60 80 V88 M67 80 V88" stroke="#C9D1DC" stroke-width="1.6"/>',
    leopard: () =>
      '<circle cx="36" cy="42" r="9" fill="#D8DCE0"/><circle cx="84" cy="42" r="9" fill="#D8DCE0"/><circle cx="36" cy="42" r="4.5" fill="#9AA1A8"/><circle cx="84" cy="42" r="4.5" fill="#9AA1A8"/><circle cx="60" cy="66" r="33" fill="#E9ECEF"/>' +
      [
        [42, 42],
        [70, 40],
        [36, 60],
        [86, 58],
        [44, 88],
        [78, 88],
        [58, 38],
        [88, 72],
        [32, 74],
      ]
        .map(([t, e]) => `<circle cx="${t}" cy="${e}" r="3.4" fill="none" stroke="#5A6270" stroke-width="2"/>`)
        .join("") +
      a("#3C6E91", 4.6) +
      '<path d="M55 72 L65 72 L60 77Z" fill="#C98A93"/><path d="M60 77 Q56 82 51 80 M60 77 Q64 82 69 80" stroke="#1E2433" stroke-width="2" fill="none" stroke-linecap="round"/>',
    yeti: () =>
      '<path d="M60 30 L66 36 L74 32 L76 40 L85 40 L84 48 L92 54 L87 60 L94 68 L86 72 L90 82 L80 84 L78 94 L68 90 L60 98 L52 90 L42 94 L40 84 L30 82 L34 72 L26 68 L33 60 L28 54 L36 48 L35 40 L44 40 L46 32 L54 36Z" fill="#F4F7FA" stroke="#C9D6E2" stroke-width="1.5"/><ellipse cx="60" cy="68" rx="20" ry="18" fill="#9BC6E8"/>' +
      a("#1E2433", 3.8, 63) +
      '<path d="M50 76 Q60 84 70 76" stroke="#1E2433" stroke-width="2.4" fill="#fff" stroke-linecap="round"/><path d="M54 77 L55 80 M66 77 L65 80" stroke="#1E2433" stroke-width="1.4"/>',
    humo: () =>
      '<path d="M60 34 Q48 14 40 22 Q50 24 52 36Z" fill="#E2B65A"/><path d="M60 34 Q60 10 66 14 Q64 24 64 36Z" fill="#D4952B"/><path d="M60 34 Q74 16 82 24 Q72 26 68 37Z" fill="#E2B65A"/><circle cx="60" cy="66" r="33" fill="#F1C24F"/><path d="M30 76 Q40 62 52 70 Q44 84 34 88Z" fill="#E0A42C"/><path d="M90 76 Q80 62 68 70 Q76 84 86 88Z" fill="#E0A42C"/>' +
      a() +
      '<path d="M53 70 Q60 66 67 70 L60 82Z" fill="#C2571F"/><circle cx="60" cy="50" r="3" fill="#C2571F"/>',
  },
  d = {
    none: () => "",
    doppi: () =>
      '<path d="M32 46 Q33 22 60 20 Q87 22 88 46 Q60 38 32 46Z" fill="#1E2433"/><path d="M32 46 Q60 38 88 46" stroke="#E9E4D8" stroke-width="2" fill="none"/>' +
      [
        [44, 36, -20],
        [60, 28, 0],
        [76, 36, 20],
      ]
        .map(
          ([t, e, r]) =>
            `<path d="M${t} ${e - 5} q5 2 3 7 q-2 3 -5 1 q2 -1 1 -3 q-3 1 -2 -3 q0 -2 3 -2z" fill="#F6F3EC" transform="rotate(${r} ${t} ${e})"/>`,
        )
        .join(""),
    glasses: () =>
      '<circle cx="47" cy="62" r="9.5" fill="rgba(255,255,255,.18)" stroke="#16213A" stroke-width="2.6"/><circle cx="73" cy="62" r="9.5" fill="rgba(255,255,255,.18)" stroke="#16213A" stroke-width="2.6"/><path d="M56.5 61 Q60 58 63.5 61" stroke="#16213A" stroke-width="2.6" fill="none"/><path d="M37.5 60 L28 57 M82.5 60 L92 57" stroke="#16213A" stroke-width="2.4"/>',
    headphones: () =>
      '<path d="M26 66 Q26 26 60 26 Q94 26 94 66" stroke="#16213A" stroke-width="5" fill="none"/><rect x="18" y="58" width="14" height="22" rx="6" fill="#8E3415"/><rect x="88" y="58" width="14" height="22" rx="6" fill="#8E3415"/>',
    bolt: () =>
      '<circle cx="94" cy="94" r="14" fill="#16213A"/><path d="M97 82 L87 96 L94 96 L91 106 L102 91 L95 91Z" fill="#F1D04A"/>',
    medal: () =>
      '<path d="M48 92 L54 112 L60 104 L66 112 L72 92" fill="#4A7BA6"/><circle cx="60" cy="102" r="9" fill="#E2B65A" stroke="#A8701A" stroke-width="2"/><path d="M60 97 l1.6 3.4 3.6.4-2.7 2.4.8 3.6-3.3-1.9-3.3 1.9.8-3.6-2.7-2.4 3.6-.4z" fill="#FFF6D8"/>',
    crown: () =>
      '<path d="M38 40 L40 18 L50 30 L60 14 L70 30 L80 18 L82 40Z" fill="#E2B65A" stroke="#A8701A" stroke-width="2" stroke-linejoin="round"/><circle cx="60" cy="31" r="3.2" fill="#8E3415"/><circle cx="47" cy="34" r="2.4" fill="#4A7BA6"/><circle cx="73" cy="34" r="2.4" fill="#4A7BA6"/>',
    gradcap: () =>
      '<path d="M30 30 L60 18 L90 30 L60 42Z" fill="#16213A"/><path d="M42 35 L42 44 Q60 52 78 44 L78 35 L60 42Z" fill="#2A1A3E"/><path d="M88 31 L88 48" stroke="#E2B65A" stroke-width="2"/><circle cx="88" cy="50" r="3" fill="#E2B65A"/>',
    halo: () =>
      '<ellipse cx="60" cy="22" rx="24" ry="6" fill="none" stroke="#F1D04A" stroke-width="4"/>' +
      [
        [36, 14],
        [84, 14],
        [60, 8],
      ]
        .map(
          ([t, e]) =>
            `<path d="M${t} ${e - 5} l1.5 3.5 3.5.5-2.6 2.4.7 3.6-3.1-1.8-3.1 1.8.7-3.6-2.6-2.4 3.5-.5z" fill="#F1D04A"/>`,
        )
        .join(""),
  };
function Z(t, e = 64) {
  // A picture bought in the shop replaces the drawn character.
  if (t && /^[a-z0-9-]{1,40}$/.test(t.p || ""))
    return `<img class="pfp" src="/pfp/${t.p}.webp" width="${e}" height="${e}" alt="">`;
  let r = h[t == null ? void 0 : t.c] ? t.c : "stork",
    l = d[t == null ? void 0 : t.a] ? t.a : "none",
    i = /^#[0-9A-Fa-f]{6}$/.test((t == null ? void 0 : t.col) || "") ? t.col : "#D4952B";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="${e}" height="${e}" aria-hidden="true"><circle cx="60" cy="60" r="58" fill="${i}"/>${h[r]()}${d[l]()}</svg>`;
}
import { createClient as m } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/+esm";
var p = "https://ipmtktgmhibeprotoxet.supabase.co",
  x = "sb_publishable_nKl9xxv3HoHWi7vihymDPQ_dHmxb1RU";
function T({ persist: t, key: e }) {
  return m(p, x, { auth: { persistSession: t, autoRefreshToken: t, detectSessionInUrl: !1, ...(e ? { storageKey: e } : {}) } });
}
async function U(t, e, r = {}) {
  try {
    let { data: l, error: i } = await t.rpc(e, r);
    return i
      ? { error: i.message || "Something went wrong." }
      : l && typeof l == "object" && l.error
        ? { error: l.error, data: l }
        : { data: l };
  } catch {
    return { error: navigator.onLine === !1 ? "No internet connection." : "Could not reach the server. Try again." };
  }
}
function u(t, e, r, l, i = "arena") {
  let c = t
    .channel(`${i}:${e}`, { config: { private: !1 } })
    .on("broadcast", { event: "update" }, (o) => r(o.payload || {}))
    .subscribe((o) => l && l(o === "SUBSCRIBED"));
  return () => t.removeChannel(c);
}
function q(t, e, r, l) {
  let i = u(t, e, r, l),
    c = u(t, e, r, null, "arena-host");
  return () => {
    (i(), c());
  };
}
var tl = ["grinch", "santa", "tom", "jerry"];
function teamLogo(t, e = "") {
  return t && tl.includes(t.id)
    ? f("img", {
        class: `team-logo ${e}`.trim(),
        src: `/teams/${t.id}.webp`,
        alt: "",
        width: 64,
        height: 64,
        style: { borderColor: t.color },
      })
    : f("span", { class: "team-dot", style: { background: t && t.color } });
}
export {
  teamLogo,
  f as a,
  E as b,
  k as c,
  M as d,
  w as e,
  g as f,
  F as g,
  B as h,
  C as i,
  Q as j,
  Z as k,
  p as l,
  x as m,
  T as n,
  U as o,
  u as p,
  q,
};
