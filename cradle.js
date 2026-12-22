// Kolíbka. Обе кисти держат голень как одно целое: дальний слой за ногой, ближний перед ней.
const cradleLayer = (name) =>
  `<image href="${artSrc(name + ".svg")}" x="-64" y="-64" width="508" height="325"/>`;
function cradlePose(phase, t) {
  const a = phase * Math.PI * 2,
    x = 66 * t - 24.5;
  return `translate(${x + 5 * Math.sin(a)} ${-0.13 * x - 5 - 5 * Math.cos(a)}) rotate(${6 * Math.sin(a)} 169 96)`;
}
function cradleFigure(phase = 0, t = 0, animated = false) {
  const a = phase * Math.PI * 2;
  const hands = (name, veil = "") =>
    `<g data-clasp="${name}" transform="${cradlePose(phase, t)}"${veil}>${cradleLayer(name)}</g>`;
  // Дальняя кисть бледно видна сквозь ногу.
  const scene = animated
    ? hands("cradleFar") + cradleLayer("cradleLeg") + hands("cradleFar", ' opacity=".3"') + hands("cradleNear")
    : `<image href="${artSrc(t ? "rock2.svg" : "rock1.svg")}" width="380" height="197"/>`;
  return `<svg class="${animated ? "cradle-motion" : "sketch cradle-still"}" role="img" aria-label="Обхват над пяткой с двух сторон. Пальцы сцеплены. Кисти вместе покачиваются по кругу, продвигаясь от пятки к икре." viewBox="0 0 380 231">
 <svg y="34" width="380" height="197">${scene}
 <g transform="translate(325 84) rotate(-23)" fill="none" stroke="#134f49" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.4"><path d="M7 -13C32 -11 27 13 0 13C-29 13 -31 -10 -7 -13L-14 -19M-7 -13L-15 -6"/><circle class="orbit-dot" r="4.5" fill="#fff7db" stroke-width="2.6" cx="${22 * Math.sin(a)}" cy="${-13 * Math.cos(a)}"/></g></svg>
 <g fill="#164e49" font-size="16" font-weight="600"><text x="13" y="23">Пятка</text><text x="367" y="23" text-anchor="end">Икра</text></g>
 <path d="M78 17H312L304 10M312 17L304 24" fill="none" stroke="#164e49" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle class="travel-bead" r="4.7" cx="${145 + 66 * t}" cy="17" fill="#164e49"/></svg>`;
}
function cradleStudy() {
  return `<div class="cradle-study"><div class="overline">Kolíbka · Колыбелька</div>${cradleFigure(0, 0, true)}<div class="cradle-controls"><button data-cradle="all">▶ Весь приём</button><button data-cradle="rock">Только покачивание</button></div><p>Короткая стрелка — круговое покачивание, длинная — продвижение вдоль сухожилия.</p></div>`;
}
function playCradle(box, mode) {
  const b = box.querySelector(`[data-cradle="${mode}"]`),
    full = mode === "all";
  const reset = () => {
    box.querySelector('[data-cradle="all"]').textContent = "▶ Весь приём";
    box.querySelector('[data-cradle="rock"]').textContent = "Только покачивание";
  };
  if (box.frame) {
    cancelAnimationFrame(box.frame);
    box.frame = null;
    reset();
    if (mode === box.mode) {
      b.textContent = "▶ Продолжить";
      return;
    }
  }
  if (box.mode !== mode) box.elapsed = 0;
  box.mode = mode;
  reset();
  b.textContent = "Ⅱ Пауза";
  const start = performance.now() - (box.elapsed || 0),
    duration = full ? 7200 : 4800;
  const grips = box.querySelectorAll("[data-clasp]"),
    bead = box.querySelector(".travel-bead"),
    dot = box.querySelector(".orbit-dot");
  function tick(now) {
    if (!box.isConnected || box.closest("dialog:not([open])")) {
      box.frame = null;
      return;
    }
    box.elapsed = Math.max(0, Math.min(duration, now - start));
    const t = box.elapsed / duration,
      phase = box.elapsed / 2400,
      travel = full ? t : 0.5;
    const transform = cradlePose(phase, travel);
    for (const el of grips) el.setAttribute("transform", transform);
    bead.setAttribute("cx", 145 + 66 * travel);
    dot.setAttribute("cx", 22 * Math.sin(phase * 2 * Math.PI));
    dot.setAttribute("cy", -13 * Math.cos(phase * 2 * Math.PI));
    if (t < 1) box.frame = requestAnimationFrame(tick);
    else {
      reset();
      box.frame = null;
      box.elapsed = 0;
    }
  }
  box.frame = requestAnimationFrame(tick);
}
document.addEventListener("click", (e) => {
  if (e.target.closest(".cradle-jump")) {
    const box = document.querySelector("#guide .cradle-study");
    box.scrollIntoView({ block: "center" });
    if (box.frame) cancelAnimationFrame(box.frame);
    box.frame = null;
    box.elapsed = 0;
    playCradle(box, "all");
    return;
  }
  const b = e.target.closest("[data-cradle]");
  if (b) playCradle(b.closest(".cradle-study"), b.dataset.cradle);
});
