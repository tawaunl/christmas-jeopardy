{
  const BANK = window.QUESTION_BANK;
  const VALUES = BANK.values;
  const KEY = "xmasJeopardy.v1";
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => (n < 0 ? "-$" : "$") + Math.abs(n).toLocaleString();
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];

  // Stable ids from clue text, so play history survives edits to the bank.
  const hash = (s) => { let h = 5381; for (const ch of s) h = ((h << 5) + h + ch.charCodeAt(0)) >>> 0; return h.toString(36); };
  BANK.categories.forEach((cat) => cat.clues.forEach((c) => { c.id = hash(cat.name + "|" + c.clue); }));
  BANK.finals.forEach((f) => { f.id = hash("final|" + f.clue); });
  const TOTAL = BANK.categories.reduce((n, c) => n + c.clues.length, 0);

  let S = load();
  let dialog = null; // transient dialogs (menu, confirm) that don't need saving

  function fresh() {
    return { teams: [{ name: "Team 1", score: 0 }, { name: "Team 2", score: 0 }], settings: { cats: 5, dd: 1 },
      used: [], usedFinals: [], lastCats: [], roundNo: 0, round: null, open: null, final: null, started: false };
  }
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.teams) return s; } catch (e) { /* storage unavailable */ }
    return fresh();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage unavailable */ } }

  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.hidden = false;
    clearTimeout(toast.t); toast.t = setTimeout(() => { t.hidden = true; }, 4200);
  }

  // ---------- round building ----------
  function buildRound() {
    let restarted = false;
    const picks = pickedNames();
    const pickedCats = BANK.categories.filter((c) => picks.includes(c.name));
    // The clues this round can draw from: just the picks when they fill a board, otherwise everything.
    const poolCats = pickedCats.length >= S.settings.cats ? pickedCats : BANK.categories;
    const poolIds = new Set(poolCats.flatMap((c) => c.clues.map((q) => q.id)));
    const poolFresh = [...poolIds].filter((id) => !S.used.includes(id)).length;
    if (poolFresh < VALUES.length * S.settings.cats / 2) { S.used = S.used.filter((id) => !poolIds.has(id)); restarted = true; }
    const used = new Set(S.used);
    const rank = (list) => list.map((cat) => {
      const freshValues = VALUES.filter((v) => cat.clues.some((c) => c.value === v && !used.has(c.id))).length;
      const freshCount = cat.clues.filter((c) => !used.has(c.id)).length;
      const wasLast = S.lastCats.includes(cat.name) ? 1 : 0;
      return { cat, score: freshValues * 100 + freshCount - wasLast * 1000 + Math.random() * 50 };
    }).sort((a, b) => b.score - a.score);
    const fromPicks = rank(pickedCats).slice(0, S.settings.cats);
    const fill = rank(BANK.categories.filter((c) => !picks.includes(c.name))).slice(0, S.settings.cats - fromPicks.length);
    const scored = shuffle([...fromPicks, ...fill]);

    let repeats = 0;
    const onBoard = new Set(); // keep the same answer from showing up twice on one board
    const cols = scored.map(({ cat }) => ({
      name: cat.name,
      tiles: VALUES.map((v) => {
        const pool = cat.clues.filter((c) => c.value === v);
        let opts = pool.filter((c) => !used.has(c.id));
        if (!opts.length) { opts = pool; repeats++; }
        const distinct = opts.filter((c) => !onBoard.has(c.answer));
        const c = pick(distinct.length ? distinct : opts);
        onBoard.add(c.answer);
        return { id: c.id, value: v, clue: c.clue, answer: c.answer, done: false, dd: false, by: null };
      }),
    }));

    const spots = [];
    cols.forEach((col, ci) => col.tiles.forEach((t, ti) => { if (t.value >= 300) spots.push([ci, ti]); }));
    shuffle(spots).slice(0, S.settings.dd).forEach(([ci, ti]) => { cols[ci].tiles[ti].dd = true; });

    let finals = BANK.finals.filter((f) => !S.usedFinals.includes(f.id));
    if (!finals.length) { finals = BANK.finals; S.usedFinals = []; }
    const fj = pick(finals);

    S.roundNo += 1;
    S.lastCats = cols.map((c) => c.name);
    S.round = { cols, final: { id: fj.id, category: fj.category, clue: fj.clue, answer: fj.answer } };
    S.open = null; S.final = null;
    save();
    if (restarted) toast(pickedCats.length >= S.settings.cats
      ? "You've played almost every clue in your picked categories, so they're starting over. Pick more categories for more variety."
      : "You've played almost every clue in the bank, so it's starting over. Add questions to questions.js for more variety.");
    else if (repeats) toast(`The bank ran low, so ${repeats} clue${repeats > 1 ? "s are" : " is a"} repeat${repeats > 1 ? "s" : ""}. Reset the bank in the menu or add questions.`);
  }

  function markUsed(id) { if (!S.used.includes(id)) S.used.push(id); }
  const freshLeft = () => TOTAL - new Set(S.used).size;

  // ---------- category picker ----------
  const pickedNames = () => (S.settings.pick || []).filter((n) => BANK.categories.some((c) => c.name === n));
  function pickHint() {
    const n = pickedNames().length, b = S.settings.cats;
    if (!n) return `Random mix: each round deals ${b} categories from all ${BANK.categories.length}.`;
    if (n < b) return `Your ${n} pick${n > 1 ? "s" : ""} always make the board. The other ${b - n} spot${b - n > 1 ? "s are" : " is"} random.`;
    if (n === b) return `Every board uses exactly these ${n} categories.`;
    return `Each round deals ${b} of your ${n} picks, rotating so you see them all.`;
  }
  function pickerHTML() {
    const picks = new Set(pickedNames());
    return `<div class="picker">${BANK.categories.map((c, i) => `
        <label class="chip ${picks.has(c.name) ? "on" : ""}"><input type="checkbox" data-pick="${i}" ${picks.has(c.name) ? "checked" : ""}><span>${esc(c.name)}</span></label>`).join("")}
      </div>
      <div class="row" style="justify-content:flex-start;margin-top:10px">
        <button class="btn ghost small" data-act="pickAll">Pick all</button>
        <button class="btn ghost small" data-act="pickNone">Clear (random mix)</button>
      </div>
      <p class="hint pick-hint">${esc(pickHint())}</p>`;
  }
  const refreshPickHint = () => document.querySelectorAll(".pick-hint").forEach((h) => { h.textContent = pickHint(); });

  // ---------- rendering ----------
  function render() {
    const playing = S.started && S.round;
    $("#setup").hidden = !!playing;
    $("#game").hidden = !playing;
    $("#actions").hidden = !playing;
    $("#roundLabel").textContent = playing ? `Round ${S.roundNo}` : "";
    if (!playing) renderSetup(); else { $("#pickerSetup").innerHTML = ""; renderBoard(); renderScores(); }
    renderOverlay();
  }

  function renderSetup() {
    $("#teamFields").innerHTML = S.teams.map((t, i) => `
      <div class="team-row">
        <input type="text" maxlength="24" data-team="${i}" value="${esc(t.name)}" aria-label="Team ${i + 1} name">
        ${S.teams.length > 2 ? `<button class="btn ghost small" data-remove="${i}" aria-label="Remove ${esc(t.name)}">Remove</button>` : ""}
      </div>`).join("");
    $("#addTeam").disabled = S.teams.length >= 6;
    $("#catCount").value = String(S.settings.cats);
    $("#ddCount").value = String(S.settings.dd);
    $("#pickerSetup").innerHTML = pickerHTML();
    $("#bankLine").textContent = `Question bank: ${TOTAL} clues in ${BANK.categories.length} categories, ${freshLeft()} not played yet.`;
  }

  function renderBoard() {
    const { cols } = S.round;
    const b = $("#board");
    b.style.setProperty("--cols", cols.length);
    let html = cols.map((c) => `<div class="cat" role="columnheader">${esc(c.name)}</div>`).join("");
    VALUES.forEach((v, ti) => {
      cols.forEach((col, ci) => {
        const t = col.tiles[ti];
        const who = t.done ? (t.by === null ? "No one" : esc(S.teams[t.by]?.name ?? "")) : "";
        html += `<button class="tile" data-c="${ci}" data-t="${ti}" ${t.done ? "disabled" : ""}
          aria-label="${esc(col.name)} for ${money(v)}${t.done ? ", played" : ""}">${money(v)}${t.done ? `<span class="who">${who}</span>` : ""}</button>`;
      });
    });
    b.innerHTML = html;
    const left = cols.reduce((n, c) => n + c.tiles.filter((t) => !t.done).length, 0);
    const fb = $("#finalBtn");
    fb.textContent = left ? "Final Jeopardy" : "Play Final Jeopardy";
    fb.classList.toggle("red", !left); fb.classList.toggle("gold", !!left);
  }

  function renderScores() {
    const top = Math.max(...S.teams.map((t) => t.score));
    $("#scores").innerHTML = S.teams.map((t, i) => `
      <div class="team ${t.score === top && top > 0 ? "lead" : ""}">
        <span class="name">${esc(t.name)}</span>
        <div class="adj"><button data-adj="${i}" data-d="100" aria-label="Add 100 to ${esc(t.name)}">+</button><button data-adj="${i}" data-d="-100" aria-label="Take 100 from ${esc(t.name)}">−</button></div>
        <span class="pts ${t.score < 0 ? "neg" : ""}">${money(t.score)}</span>
      </div>`).join("");
  }

  function show(html, cls = "") {
    $("#overlay").hidden = false;
    const card = $("#card");
    card.className = "card " + cls;
    card.innerHTML = html;
    const f = card.querySelector("[data-focus]") || card;
    f.focus({ preventScroll: true });
  }
  function hide() { $("#overlay").hidden = true; $("#card").innerHTML = ""; }

  function renderOverlay() {
    if (dialog) return renderDialog();
    if (S.final) return renderFinal();
    if (!S.open) return hide();
    const o = S.open;
    const col = S.round.cols[o.c], t = col.tiles[o.t];

    if (o.stage === "dd") {
      const maxW = Math.max(o.team !== null ? S.teams[o.team].score : 0, VALUES[VALUES.length - 1]);
      show(`
        <p class="big-title">Daily Double!</p>
        <p class="kicker">${esc(col.name)}</p>
        <p class="hint">Who found it?</p>
        <div class="row">${S.teams.map((tm, i) => `<button class="btn ${o.team === i ? "gold" : "ghost"}" data-ddteam="${i}">${esc(tm.name)}</button>`).join("")}</div>
        ${o.team !== null ? `
          <label class="wagers" style="max-width:320px;margin:0 auto"><span>Wager <small>(up to ${money(maxW)})</small></span>
            <input type="number" id="ddWager" min="0" max="${maxW}" step="100" value="${o.wager ?? ""}" inputmode="numeric" data-focus></label>
          <div class="row"><button class="btn gold big" data-act="ddGo">Show the clue</button></div>` : ""}
        <div class="row"><button class="btn ghost small" data-act="close">Back to board</button></div>`);
      return;
    }

    const amount = t.dd ? o.wager : t.value;
    const judge = S.teams.map((tm, i) => {
      if (t.dd && i !== o.team) return "";
      const out = o.wrong.includes(i);
      return `<div class="j ${out ? "out" : ""}"><span>${esc(tm.name)}</span>
        <button class="ok" data-right="${i}" ${out ? "disabled" : ""} aria-label="${esc(tm.name)} got it right">✓</button>
        <button class="no" data-wrong="${i}" ${out ? "disabled" : ""} aria-label="${esc(tm.name)} got it wrong">✗</button></div>`;
    }).join("");
    show(`
      <p class="kicker">${esc(col.name)} · ${t.dd ? `Daily Double for ${money(amount)}` : money(t.value)}</p>
      <p class="clue">${esc(t.clue)}</p>
      ${o.revealed ? `<p class="ans">${esc(t.answer)}</p>` : `<div class="row"><button class="btn gold big" data-act="reveal" data-focus>Show answer</button></div>`}
      <div class="judge">${judge}</div>
      <div class="row">
        <button class="btn ghost" data-act="nobody">No one got it</button>
        <button class="btn ghost" data-act="close">Back to board</button>
      </div>
      <p class="hint keys">Space shows the answer. Esc goes back to the board.</p>`);
  }

  function renderFinal() {
    const F = S.final, R = S.round.final;
    if (F.stage === "cat") {
      show(`
        <p class="big-title">Final Jeopardy</p>
        <p class="kicker">Category: ${esc(R.category)}</p>
        <p class="hint">Each team writes down a secret wager, up to its current score. Enter them here.</p>
        <div class="wagers">${S.teams.map((t, i) => {
          const max = Math.max(t.score, 0);
          return `<label>${esc(t.name)} <small>${money(t.score)}, wager up to ${money(max)}</small>
            <input type="number" min="0" max="${max}" step="100" data-wager="${i}" value="${F.wagers[i] ?? ""}" inputmode="numeric" ${max === 0 ? "disabled" : ""}></label>`;
        }).join("")}</div>
        <div class="row"><button class="btn gold big" data-act="fjClue">Show the clue</button><button class="btn ghost" data-act="fjCancel">Back to board</button></div>`);
    } else if (F.stage === "clue") {
      show(`
        <p class="kicker">Final Jeopardy · ${esc(R.category)}</p>
        <p class="clue">${esc(R.clue)}</p>
        <div class="row"><button class="btn gold big" data-act="fjAnswer" data-focus>Show answer</button></div>`);
    } else if (F.stage === "answer") {
      show(`
        <p class="kicker">Final Jeopardy · ${esc(R.category)}</p>
        <p class="clue" style="font-size:clamp(18px,2.4vw,28px);min-height:0">${esc(R.clue)}</p>
        <p class="ans">${esc(R.answer)}</p>
        <p class="hint">Mark each team, then reveal the final scores.</p>
        <div class="judge">${S.teams.map((t, i) => `<div class="j ${F.correct[i] !== undefined ? "picked" : ""}"><span>${esc(t.name)} · ${money(F.wagers[i] || 0)}</span>
          <button class="ok" data-fj="${i}" data-v="1" aria-pressed="${F.correct[i] === true}" style="${F.correct[i] === false ? "opacity:.35" : ""}">✓</button>
          <button class="no" data-fj="${i}" data-v="0" aria-pressed="${F.correct[i] === false}" style="${F.correct[i] === true ? "opacity:.35" : ""}">✗</button></div>`).join("")}</div>
        <div class="row"><button class="btn gold big" data-act="fjScore" ${S.teams.every((_, i) => F.correct[i] !== undefined) ? "" : "disabled"}>Reveal final scores</button></div>`);
    } else {
      const order = S.teams.map((t, i) => ({ ...t, i })).sort((a, b) => b.score - a.score);
      const tie = order.length > 1 && order[0].score === order[1].score;
      show(`
        <p class="big-title">${tie ? "It's a tie!" : esc(order[0].name) + " wins!"}</p>
        <ol class="standings">${order.map((t) => `<li><span>${esc(t.name)}</span><span>${money(t.score)}</span></li>`).join("")}</ol>
        <div class="row">
          <button class="btn gold" data-act="nextKeep">Next round, keep scores</button>
          <button class="btn red" data-act="nextReset">Next round, scores to $0</button>
          <button class="btn ghost" data-act="newGame">New game</button>
        </div>`);
    }
  }

  function renderDialog() {
    if (dialog.type === "menu") {
      const finalsLeft = BANK.finals.length - S.usedFinals.length;
      show(`
        <h2 style="margin:0">Menu</h2>
        <div class="menu-list">
          <p>${freshLeft()} of ${TOTAL} clues and ${finalsLeft} of ${BANK.finals.length} Final Jeopardy clues haven't been played yet.</p>
          <div class="row2">
            <label class="field"><span class="label">Categories per board</span>
              <select id="mCats">${[4, 5, 6].map((n) => `<option ${S.settings.cats === n ? "selected" : ""}>${n}</option>`).join("")}</select></label>
            <label class="field"><span class="label">Daily Doubles next round</span>
              <select id="mDd">${[0, 1, 2].map((n) => `<option ${S.settings.dd === n ? "selected" : ""}>${n}</option>`).join("")}</select></label>
          </div>
          <div class="field" style="margin:0"><span class="label">Categories next round</span>${pickerHTML()}</div>
          <button class="btn red" data-act="askDealNow">Deal a new board now</button>
          <button class="btn ghost" data-act="askResetBank">Reset question history</button>
          <button class="btn ghost" data-act="askNewGame">New game (change teams)</button>
          <button class="btn gold" data-act="closeDialog">Done</button>
        </div>`, "small");
    } else if (dialog.type === "confirm") {
      show(`
        <h2 style="margin:0">${esc(dialog.title)}</h2>
        <p style="margin:0">${esc(dialog.body)}</p>
        <div class="row" style="justify-content:flex-start">
          <button class="btn red" data-act="confirmYes">${esc(dialog.yes)}</button>
          <button class="btn ghost" data-act="closeDialog" data-focus>Cancel</button>
        </div>`, "small");
    }
  }

  // ---------- actions ----------
  function openTile(c, t) {
    const tile = S.round.cols[c].tiles[t];
    if (tile.done) return;
    S.open = { c, t, stage: tile.dd ? "dd" : "clue", team: null, wager: null, revealed: false, wrong: [] };
    if (!tile.dd) markUsed(tile.id);
    save(); renderOverlay();
  }

  function finishTile(by) {
    const t = S.round.cols[S.open.c].tiles[S.open.t];
    t.done = true; t.by = by; markUsed(t.id);
    S.open = null; save(); render();
  }

  function confirm(title, body, yes, run) { dialog = { type: "confirm", title, body, yes, run }; renderOverlay(); }

  function startNextRound(resetScores) {
    if (resetScores) S.teams.forEach((t) => { t.score = 0; });
    buildRound(); render();
  }

  document.addEventListener("click", (e) => {
    const el = e.target.closest("button");
    if (!el) return;
    const d = el.dataset;

    if (d.remove !== undefined) { S.teams.splice(+d.remove, 1); save(); return renderSetup(); }
    if (el.id === "addTeam") { S.teams.push({ name: `Team ${S.teams.length + 1}`, score: 0 }); save(); return renderSetup(); }
    if (el.id === "startBtn") {
      S.teams = S.teams.map((t, i) => ({ name: t.name.trim() || `Team ${i + 1}`, score: 0 }));
      S.settings.cats = +$("#catCount").value; S.settings.dd = +$("#ddCount").value;
      S.started = true; S.roundNo = 0; buildRound(); return render();
    }
    if (el.id === "menuBtn") { dialog = { type: "menu" }; return renderOverlay(); }
    if (el.id === "newRoundBtn") {
      return confirm("Deal a new board?", "Unplayed clues on this board go back into the bank. Scores stay as they are.", "Deal new board", () => startNextRound(false));
    }
    if (el.id === "finalBtn") { S.final = { stage: "cat", wagers: [], correct: [] }; save(); return renderOverlay(); }
    if (d.c !== undefined && d.t !== undefined) return openTile(+d.c, +d.t);
    if (d.adj !== undefined) { S.teams[+d.adj].score += +d.d; save(); return renderScores(); }

    if (d.ddteam !== undefined) {
      S.open.team = +d.ddteam;
      const w = $("#ddWager"); if (w && w.value !== "") S.open.wager = +w.value;
      save(); return renderOverlay();
    }
    if (d.right !== undefined) {
      const t = S.round.cols[S.open.c].tiles[S.open.t];
      S.teams[+d.right].score += t.dd ? S.open.wager : t.value;
      return finishTile(+d.right);
    }
    if (d.wrong !== undefined) {
      const t = S.round.cols[S.open.c].tiles[S.open.t];
      S.teams[+d.wrong].score -= t.dd ? S.open.wager : t.value;
      if (t.dd) return finishTile(null);
      S.open.wrong.push(+d.wrong);
      if (!S.open.revealed && S.open.wrong.length === S.teams.length) S.open.revealed = true;
      save(); renderScores(); return renderOverlay();
    }
    if (d.fj !== undefined) { S.final.correct[+d.fj] = d.v === "1"; save(); return renderOverlay(); }

    const act = d.act;
    if (!act) return;
    const acts = {
      close: () => { S.open = null; save(); render(); },
      reveal: () => { S.open.revealed = true; save(); renderOverlay(); },
      nobody: () => finishTile(null),
      ddGo: () => {
        const maxW = Math.max(S.teams[S.open.team].score, VALUES[VALUES.length - 1]);
        const w = Math.round(+$("#ddWager").value);
        if (!(w >= 5 && w <= maxW)) return toast(`Enter a wager from $5 to ${money(maxW)}.`);
        S.open.wager = w; S.open.stage = "clue"; markUsed(S.round.cols[S.open.c].tiles[S.open.t].id);
        save(); renderOverlay();
      },
      fjCancel: () => { S.final = null; save(); render(); },
      fjClue: () => {
        const wagers = [];
        for (const inp of document.querySelectorAll("[data-wager]")) {
          const i = +inp.dataset.wager, max = Math.max(S.teams[i].score, 0);
          const w = inp.value === "" ? 0 : Math.round(+inp.value);
          if (!(w >= 0 && w <= max)) return toast(`${S.teams[i].name} can wager from $0 to ${money(max)}.`);
          wagers[i] = w;
        }
        S.final.wagers = wagers; S.final.stage = "clue";
        if (!S.usedFinals.includes(S.round.final.id)) S.usedFinals.push(S.round.final.id);
        save(); renderOverlay();
      },
      fjAnswer: () => { S.final.stage = "answer"; save(); renderOverlay(); },
      fjScore: () => {
        S.teams.forEach((t, i) => { t.score += (S.final.correct[i] ? 1 : -1) * (S.final.wagers[i] || 0); });
        S.final.stage = "done"; save(); render();
      },
      nextKeep: () => startNextRound(false),
      nextReset: () => startNextRound(true),
      newGame: () => { const keep = { used: S.used, usedFinals: S.usedFinals, teams: S.teams.map((t) => ({ name: t.name, score: 0 })), settings: S.settings };
        S = Object.assign(fresh(), keep); save(); dialog = null; render(); },
      pickAll: () => { S.settings.pick = BANK.categories.map((c) => c.name); save(); render(); },
      pickNone: () => { S.settings.pick = []; save(); render(); },
      askDealNow: () => confirm("Deal a new board now?", "Unplayed clues on this board go back into the bank. Scores stay as they are.", "Deal new board", () => startNextRound(false)),
      askNewGame: () => confirm("Start a new game?", "This ends the current game. Your question history is kept, so you won't see repeats.", "New game", acts.newGame),
      askResetBank: () => confirm("Reset question history?", "Every clue in the bank becomes available again, including ones you've played.", "Reset history", () => { S.used = []; S.usedFinals = []; save(); toast("Question history reset."); }),
      confirmYes: () => { const run = dialog.run; dialog = null; run(); render(); },
      closeDialog: () => { dialog = null; render(); },
    };
    if (acts[act]) acts[act]();
  });

  document.addEventListener("change", (e) => {
    const el = e.target;
    if (el.dataset.team !== undefined) { S.teams[+el.dataset.team].name = el.value; save(); }
    if (el.dataset.pick !== undefined) {
      const name = BANK.categories[+el.dataset.pick].name;
      const set = new Set(pickedNames());
      if (el.checked) set.add(name); else set.delete(name);
      S.settings.pick = BANK.categories.map((c) => c.name).filter((n) => set.has(n));
      el.closest(".chip").classList.toggle("on", el.checked);
      save(); refreshPickHint();
    }
    if (el.id === "mCats") { S.settings.cats = +el.value; save(); refreshPickHint(); }
    if (el.id === "mDd") { S.settings.dd = +el.value; save(); }
    if (el.id === "catCount") { S.settings.cats = +el.value; save(); refreshPickHint(); }
    if (el.id === "ddCount") { S.settings.dd = +el.value; save(); }
    if (el.dataset.wager !== undefined && S.final) { S.final.wagers[+el.dataset.wager] = el.value === "" ? undefined : +el.value; save(); }
  });

  document.addEventListener("input", (e) => {
    if (e.target.dataset.team !== undefined) { S.teams[+e.target.dataset.team].name = e.target.value; save(); }
  });

  document.addEventListener("keydown", (e) => {
    if (e.target.matches("input, select, textarea")) { if (e.key === "Escape") e.target.blur(); return; }
    if (e.key === "Escape") {
      if (dialog) { dialog = null; return render(); }
      if (S.open) { S.open = null; save(); return render(); }
    }
    if (e.target.closest("button")) return;
    if ((e.key === " " || e.key === "Enter") && S.open && S.open.stage === "clue" && !S.open.revealed) {
      e.preventDefault(); S.open.revealed = true; save(); renderOverlay();
    }
  });

  render();
}
