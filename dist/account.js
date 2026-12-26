// Student accounts: sign-in, home card, picture shop and saved games.
import { a as t, c as y, e as ordinal, f as num, k as avatar } from "./shared.js";

const MESSAGES = {
  invalid_credentials: "Wrong email or password.",
  user_already_exists: "This email already has an account. Sign in instead.",
  email_exists: "This email already has an account. Sign in instead.",
  weak_password: "Choose a longer password, at least 8 characters.",
  email_address_invalid: "Check the email address.",
  validation_failed: "Check the email address.",
  over_request_rate_limit: "Too many tries. Wait a minute, then try again.",
};
const explain = (error) =>
  MESSAGES[error.code] || (error.status ? error.message : "Could not reach the server. Check your internet and try again.");

export function authCard(client, onDone, pin) {
  const box = t("div");
  const draw = (creating, email = "") => {
    const err = t("p", { class: "err", role: "alert" });
    const name = t("input", { id: "ac-name", autocomplete: "name", maxlength: "80", required: true });
    const mail = t("input", { id: "ac-mail", type: "email", autocomplete: "email", required: true, value: email });
    const pass = t("input", {
      id: "ac-pass",
      type: "password",
      autocomplete: creating ? "new-password" : "current-password",
      minlength: creating ? "8" : null,
      required: true,
    });
    const label = creating ? "Create my account" : "Sign in";
    const go = t("button", { class: "btn gold", type: "submit", style: { width: "100%" } }, label);
    const field = (id, text, input) => t("div", { class: "field" }, t("label", { for: id, text }), input);
    const submit = async (ev) => {
      ev.preventDefault();
      err.textContent = "";
      const fullName = name.value.trim();
      if (creating && !fullName) return void (err.textContent = "Type your first and last name.");
      go.disabled = true;
      go.textContent = creating ? "Creating\u2026" : "Signing in\u2026";
      const credentials = { email: mail.value.trim(), password: pass.value };
      const { data, error } = creating
        ? await client.auth.signUp({ ...credentials, options: { data: { full_name: fullName } } })
        : await client.auth.signInWithPassword(credentials);
      if (!error && data.session) return onDone();
      go.disabled = false;
      go.textContent = label;
      err.textContent = error ? explain(error) : "Open the link we sent to your email, then sign in here.";
    };
    box.replaceChildren(
      t(
        "form",
        { class: "card join-card rise", onsubmit: submit },
        t("h1", { text: creating ? "Create your account" : "Sign in to play" }),
        t("p", {
          class: "muted",
          text: creating
            ? "Your XP, pictures and game results are saved to your account. Your teacher can see your name, email and results."
            : `${pin ? `Then you'll join game ${pin}. ` : ""}If you already use the Sat_bek website, use the same email and password.`,
        }),
        creating ? field("ac-name", "First and last name", name) : null,
        field("ac-mail", "Email", mail),
        field("ac-pass", creating ? "Password (at least 8 characters)" : "Password", pass),
        err,
        go,
        t(
          "button",
          { class: "switch-auth", type: "button", onclick: () => draw(!creating, mail.value) },
          creating ? "I already have an account" : "I'm new: create an account",
        ),
        creating ? null : t("p", { class: "muted xp-rules", text: "Forgot your password? Ask your teacher." }),
      ),
    );
  };
  draw(false);
  return box;
}

export function continueCard(game, go) {
  const button = t(
    "button",
    {
      class: "btn gold",
      type: "button",
      style: { width: "100%", marginTop: "14px" },
      onclick: async () => {
        button.disabled = true;
        if (!(await go())) button.disabled = false;
      },
    },
    "Continue game",
  );
  return t(
    "section",
    { class: "card join-card", "aria-label": "Your open game" },
    t("h2", { text: "You're still in a game" }),
    t("p", { class: "muted", text: `${game.title}. Your answers are saved, and the clock keeps running.` }),
    button,
  );
}

export function homeCard(me, { look, games, signOut }) {
  return t(
    "section",
    { class: "card join-card", "aria-label": "My account" },
    t(
      "div",
      { class: "home-me" },
      y(avatar(me.avatar, 64)),
      t(
        "div",
        {},
        t("h2", { text: me.name || "Welcome!" }),
        t("p", {
          class: "muted",
          text: `${num(me.balance)} XP to spend \xB7 ${me.games} ${me.games === 1 ? "game" : "games"} played`,
        }),
      ),
    ),
    t(
      "div",
      { class: "acct-actions" },
      t("button", { class: "btn ghost small", type: "button", onclick: look }, "Picture & shop"),
      t("button", { class: "btn ghost small", type: "button", onclick: games }, "My games"),
      t("button", { class: "switch-auth wide", type: "button", onclick: signOut }, "Sign out"),
    ),
  );
}

export function shopGrid(me, selected, { pick, buy }) {
  const tile = (item) =>
    t(
      "button",
      {
        class: "shop-item",
        type: "button",
        "aria-pressed": String(selected ? selected === item.id : me.avatar.p === item.id),
        onclick: () => pick(item),
      },
      y(avatar({ p: item.id }, 96)),
      item.name,
      t("span", {
        class: `price${item.owned ? " own" : ""}`,
        text: item.owned ? (me.avatar.p === item.id ? "Wearing" : "Yours") : `${item.price} XP`,
      }),
    );
  const buyBar = (item) => {
    const missing = item.price - me.balance;
    const button = t(
      "button",
      {
        class: "btn small",
        type: "button",
        disabled: missing > 0,
        onclick: () => {
          button.disabled = true;
          buy(item).finally(() => (button.disabled = false));
        },
      },
      `Buy for ${item.price} XP`,
    );
    return t(
      "div",
      { class: "buybar", role: "status" },
      y(avatar({ p: item.id }, 56)),
      t(
        "div",
        {},
        t("b", { text: item.name }),
        t("span", {
          class: "muted",
          text: missing > 0 ? `You need ${missing} more XP` : `You'll have ${me.balance - item.price} XP left`,
        }),
      ),
      button,
    );
  };
  return t(
    "div",
    { class: "builder" },
    t(
      "p",
      { class: "shop-top" },
      t("span", { class: "muted", text: "Buy a picture once and keep it." }),
      t("b", { text: `${num(me.balance)} XP` }),
    ),
    t(
      "div",
      { class: "shop-grid" },
      me.shop.flatMap((item) => (item.id === selected && !item.owned ? [tile(item), buyBar(item)] : [tile(item)])),
    ),
    t("p", { class: "muted xp-rules", text: "Every game: 1st place 5 XP, 2nd 4 XP, 3rd 3 XP, 4th to 8th 2 XP." }),
  );
}

export function gamesCard(me, back) {
  const row = (g) =>
    t(
      "li",
      {},
      t(
        "div",
        {},
        t("b", { text: g.title || "Game" }),
        t("span", {
          class: "muted",
          text: `${new Date(g.at).toLocaleDateString()} \xB7 ${ordinal(g.place)} of ${g.players} \xB7 ${g.correct} of ${g.total} correct`,
        }),
      ),
      t("span", { class: "got", text: `+${g.xp} XP` }),
    );
  return t(
    "section",
    { class: "card join-card" },
    t("h1", { text: "My games" }),
    me.history.length
      ? t("ul", { class: "game-list" }, me.history.map(row))
      : t("p", { class: "muted", text: "Your finished games will appear here. Join one with your teacher's PIN." }),
    t("button", { class: "btn gold", type: "button", style: { width: "100%", marginTop: "16px" }, onclick: back }, "Back"),
  );
}
