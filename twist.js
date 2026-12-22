// Ось ноги горизонтальна. Обе кисти остаются на своих уровнях.
// Кадры вращения тяжёлые, поэтому загружаются вместе с карточкой, а не со всем сайтом.
const twistLoads = {};
function twistLoad(muscle) {
  return (twistLoads[muscle] ??= new Promise((done, fail) => {
    const script = document.createElement("script");
    script.src = artSrc(`turn-${muscle}.js`);
    script.onload = () => done(window.twistTurns[muscle]);
    script.onerror = () => {
      delete twistLoads[muscle];
      script.remove();
      fail(new Error(script.src));
    };
    document.head.append(script);
  }));
}
function twistSVG(thigh, reverse = false, live = false) {
  const label = `Две кисти обхватывают ${thigh ? "бедро" : "икру"} в разных местах. На ближней стороне оранжевая кисть идёт ${reverse ? "вверх, бирюзовая вниз" : "вниз, бирюзовая вверх"}.`;
  const name = `${thigh ? "twistThigh" : "twistCalf"}${reverse ? 2 : 1}`;
  return live
    ? `<svg role="img" aria-label="${label}" class="twist-motion" viewBox="14 14 380 197"><image href="${artSrc(name + ".svg")}" x="14" y="14" width="380" height="197"/></svg>`
    : picture(name, label, "twist-still");
}
function twistIcon() {
  return `<svg aria-hidden="true" viewBox="0 0 64 64"><rect x="1" y="21" width="62" height="23" fill="#f6d9b7" rx="7"/><g fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M25 10C3 10 3 54 25 54L18 46M25 54L15 56" stroke="#8a3a16"/><path d="M39 54C61 54 61 10 39 10L46 18M39 10L49 8" stroke="#0a5954"/></g></svg>`;
}
function twistStudy(key, i, d, paper) {
  const thigh = key === "dk-z/7";
  const pair = phasePair(d);
  if (!paper) twistLoad(thigh ? "thigh" : "calf").catch(() => {});
  return `<div class="demo twist-demo" data-muscle="${thigh ? "thigh" : "calf"}"><div class="stamp"><strong lang="cs">${d[1]}</strong></div>${paper ? pair : `${twistSVG(thigh, false, true)}<div class="twist-caption">Оранжевая вниз · бирюзовая вверх</div><div class="twist-controls"><button data-turn="play">▶ Вращение</button><button data-turn="1" aria-pressed="true">Фаза 1</button><button data-turn="2" aria-pressed="false">Фаза 2</button></div><button class="zoom-pair twist-compare" data-demo="${key}" data-idx="${i}">Сравнить фазы ↗</button>`}<p>${d[4]}</p></div>`;
}
async function runTwist(box, action) {
  const play = box.querySelector('[data-turn="play"]');
  if (box.frame) {
    cancelAnimationFrame(box.frame);
    box.frame = null;
    play.textContent = "▶ Продолжить";
    if (action === "play") return;
  }
  // Пока кадры загружаются, действует только последнее нажатие.
  const press = (box.press = {});
  let data;
  try {
    data = await twistLoad(box.dataset.muscle);
  } catch {
    return;
  }
  if (!box.isConnected || box.press !== press) return;
  function draw(a, dir) {
    const svg = box.querySelector(".twist-motion"),
      n = Math.round(((a + 1) / 2) * (data.frames.length - 1));
    if (!svg.querySelector(".turn-hands"))
      svg.innerHTML = `<g class="turn-under"></g>${data.leg}<g class="turn-hands"></g><g class="turn-over"></g>`;
    if (box.pose !== n) svg.querySelector(".turn-hands").innerHTML = data.frames[(box.pose = n)];
    if (box.turnDirection !== dir) {
      box.turnDirection = dir;
      const ribbons = data.turns[dir > 0 ? 0 : 1];
      svg.querySelector(".turn-under").innerHTML = ribbons.under;
      svg.querySelector(".turn-over").innerHTML = ribbons.over;
      const label = dir > 0 ? "Оранжевая вниз · бирюзовая вверх" : "Оранжевая вверх · бирюзовая вниз";
      box.querySelector(".twist-caption").textContent = label;
      svg.setAttribute("aria-label", `Вращение кистей на ближней стороне. ${label}`);
      for (const b of box.querySelectorAll("[aria-pressed]"))
        b.setAttribute("aria-pressed", b.dataset.turn === (dir > 0 ? "1" : "2"));
    }
  }
  if (action !== "play") {
    const dir = action === "1" ? 1 : -1;
    draw(dir, dir);
    box.elapsed = dir === 1 ? 1100 : 2450;
    play.textContent = "▶ Вращение";
    return;
  }
  const start = performance.now() - (box.elapsed || 1100);
  play.textContent = "Ⅱ Пауза";
  function frame(now) {
    if (!box.isConnected) {
      box.frame = null;
      return;
    }
    box.elapsed = Math.max(0, Math.min(9200, now - start));
    const n = Math.min(6, Math.floor(box.elapsed / 1350)),
      f = Math.min(1, (box.elapsed - 1350 * n) / 1100),
      dir = n % 2 ? -1 : 1;
    draw(-dir * Math.cos(f * Math.PI), dir);
    if (box.elapsed < 9200) box.frame = requestAnimationFrame(frame);
    else {
      box.frame = null;
      box.elapsed = 0;
      play.textContent = "↻ Повторить";
    }
  }
  box.frame = requestAnimationFrame(frame);
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("#guide [data-turn],#guide .twist-jump");
  if (!b) return;
  const box = document.querySelector("#guide .twist-demo");
  if (b.classList.contains("twist-jump")) {
    box.scrollIntoView({ block: "center" });
    if (box.frame) cancelAnimationFrame(box.frame);
    box.frame = null;
    box.elapsed = 0;
  }
  runTwist(box, b.dataset.turn || "play");
});
