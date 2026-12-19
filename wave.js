// Вид со стороны массажиста. Ось x — вдоль мышцы, y — поперёк неё.
const waveSteps = new Set(["zada/3", "hyzde/2", "hrudnik/2", "hk/11", "hk/4", "bricho/2", "sije/2"]);
function pinchDiagram() {
  return `<svg class="pinch" viewBox="0 0 384 152" role="img" aria-label="Одна кисть сбоку. Большой палец с одной стороны мышцы, указательный и средний вместе с другой.">
<path fill="#f6dabb" stroke="#bb8965" stroke-width="1.6" d="M0 130Q100 129 131 103C150 89 146 63 181 63S213 94 234 106Q260 129 384 130V155H0"/>
<path d="M97 144Q153 127 162 102Q180 63 201 102Q215 133 269 144" stroke="#cd9376" stroke-width="2" fill="none"/>
<g stroke="#894930" stroke-linejoin="round" stroke-width="1.9" fill="#f6aa7e">
<path d="M183 26Q209 11 226 22L252 49Q261 58 251 71L233 91Q222 101 216 86L233 57L205 45Z" fill="#e8956a"/>
<path d="M53 -6L99 34Q102 63 129 94Q144 109 151 94Q155 88 145 73L137 53Q147 43 166 42L199 40L219 58L208 78Q200 96 214 98Q222 99 229 84L242 62Q246 54 238 46L213 19Q207 13 191 13L140 12Q122 12 107 -6"/>
<path d="M115 25Q117 42 137 53M128 71Q136 66 142 68M204 23Q198 30 199 40M220 58L232 54M214 74L225 79M236 82L244 86" fill="none" stroke-width="1.4"/>
<path d="M128 84Q128 78 136 77L144 87Q146 94 138 95Z" fill="#ffdcbe" stroke-width="1.2"/></g>
<g stroke="#164e49" stroke-width="1.5" fill="none"><path d="M68 104H106L146 94M296 104H260L214 96M260 104L228 93"/></g><g fill="#164e49"><circle cx="146" cy="94" r="3.3"/><circle cx="214" cy="96" r="3.3"/><circle cx="228" cy="93" r="3.3"/></g>
<g fill="#143e38" font-size="15" font-weight="600"><text x="12" y="96">Большой</text><text x="376" y="78" text-anchor="end">Указательный</text><text x="376" y="96" text-anchor="end">и средний</text><text x="181" y="138" text-anchor="middle">Мышца</text></g></svg>`;
}
function waveScene(phase, travel, direction = phase) {
  const center = 132 + 96 * travel,
    left = center - 38,
    right = center + 38,
    dy = phase * 18;
  const rail = (y) =>
    `M-3 ${y} C${left - 52} ${y} ${left - 51} ${y - dy} ${left} ${y - dy} C${center - 6} ${y - dy} ${center + 6} ${y + dy} ${right} ${y + dy} C${right + 51} ${y + dy} ${right + 52} ${y} 363 ${y}`;
  const shift = (x, down, ink) =>
    `<g transform="translate(${x} 99) scale(1 ${down})" stroke="${ink}" stroke-width="5" stroke-linecap="round" fill="none"><path d="M0 -17V18M-9 9L0 19L9 9"/></g>`;
  // Два согнутых пальца за дальним краем и большой у ближнего. Центр мышцы не перекрыт.
  const hand = (
    x,
    y,
    mirror,
    fill,
    ink,
  ) => `<g transform="translate(${x} ${y}) scale(${mirror} 1)" stroke="${ink}" stroke-width="2" fill="${fill}" stroke-linejoin="round">
 <path d="M-68 98L-50 40Q-58 5 -46 -17L-24 -36Q-8 -48 17 -38Q32 -32 27 -19L22 -10Q16 -4 9 -10L10 -22L-8 -19Q-16 3 -11 18L12 17Q25 17 25 27Q25 37 11 38L-9 41Q-24 48 -27 55L-39 99"/>
 <path d="M-45 -11Q-38 -27 -20 -35Q-10 -39 2 -35Q11 -31 8 -15Q5 -4 -5 -10L-7 -19L-20 -15Q-30 -9 -30 -2"/>
 <path d="M-8 20Q-23 22 -25 32M-46 41L-28 49M-4 -24L5 -25M13 -24L24 -23M2 23V34" stroke-width="1.4" fill="none"/>
 <path d="M8 22Q19 20 20 26Q20 33 8 32Z" fill="white" fill-opacity=".45" stroke-width="1.1"/>
 </g>`;
  return `<path d="${rail(99)}" stroke="#e8b68e" stroke-width="44" fill="none"/><path d="${rail(99)}" stroke="#ffdbb6" stroke-width="40" fill="none"/><path d="${rail(99)}" stroke="#ba7959" stroke-dasharray="5 5" fill="none" stroke-width="1.5"/>
 ${hand(left, 99 - dy, 1, "#f5a173", "#834326")}${hand(right, 99 + dy, -1, "#88c9be", "#225b58")}
 ${shift(left - 72, -direction, "#8e3f17")}${shift(right + 72, direction, "#12645d")}
 <g stroke="#154f4d" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M54 22H306L296 14M306 22L296 30"/><circle cx="${center}" cy="22" r="5" fill="#154f4d"/></g>`;
}
function waveFrame(t) {
  return `<svg viewBox="0 0 360 180" class="sketch wave-static" aria-hidden="true">${waveScene(t ? -1 : 1, t ? 0.66 : 0.34)}</svg>`;
}
function waveLesson(key, paper) {
  if (!waveSteps.has(key)) return "";
  if (key !== "zada/3")
    return paper ? "" : `<button class="wave-open">Как работает «волна» на спине ↗</button>`;
  const text = `<div class="wave-box"><strong>1 · Захват каждой рукой</strong>${pinchDiagram()}<p>Поставь кисти рядом. Каждой рукой мягко захвати мышцу, а не только кожу. Большой палец с одной стороны, указательный и средний — с другой.</p>`;
  if (paper)
    return (
      text +
      `<strong>2 · Смена направлений</strong><p>На паре схем ниже короткие стрелки показывают движения кистей, длинная — продвижение вдоль мышцы.</p></div>`
    );
  return (
    text +
    `<strong>2 · Движение обеих рук</strong><p>Одна кисть смещает мышцу от себя, другая одновременно тянет к себе. Затем наоборот. Длинная стрелка — продвижение обеих рук вдоль мышцы.</p>
 <div class="wave-play"><svg class="wave-motion" viewBox="0 0 360 180" role="img" aria-label="Левая кисть от себя, правая к себе. Затем наоборот. Обе постепенно продвигаются вправо вдоль мышцы.">${waveScene(1, 0)}</svg><div class="wave-caption">Левая от себя · правая к себе</div><div class="wave-controls"><button data-wave="play">▶ Показать</button><button data-wave="1" aria-pressed="true">Фаза 1</button><button data-wave="2" aria-pressed="false">Фаза 2</button></div></div></div>`
  );
}
function moveWave(box, action) {
  const play = box.querySelector('[data-wave="play"]'),
    max = 7200;
  if (box.frame) {
    cancelAnimationFrame(box.frame);
    box.frame = null;
    play.textContent = "▶ Продолжить";
    if (action === "play") return;
  }
  function paint(phase, pos, direction = phase) {
    box.querySelector(".wave-motion").innerHTML = waveScene(phase, pos, direction);
    box.querySelector(".wave-caption").textContent =
      direction >= 0 ? "Левая от себя · правая к себе" : "Левая к себе · правая от себя";
    for (const b of box.querySelectorAll("button[aria-pressed]"))
      b.setAttribute("aria-pressed", b.dataset.wave === (direction >= 0 ? "1" : "2"));
  }
  if (action !== "play") {
    box.elapsed = action === "1" ? 0 : max * 0.3;
    paint(action === "1" ? 1 : -1, box.elapsed / max);
    play.textContent = "▶ Показать";
    return;
  }
  const start = performance.now() - (box.elapsed || 0);
  play.textContent = "Ⅱ Пауза";
  function tick(now) {
    if (!box.isConnected || box.closest("dialog:not([open])")) {
      box.frame = null;
      return;
    }
    box.elapsed = Math.max(0, Math.min(max, now - start));
    const pos = box.elapsed / max;
    const cycle = pos * 6,
      leg = Math.min(5, Math.floor(cycle)),
      fraction = cycle - leg;
    const direction = leg % 2 ? -1 : 1;
    const progress = Math.min(1, fraction / 0.74);
    const position = leg === 0 ? (1 - Math.cos(progress * Math.PI)) / 2 : -Math.cos(progress * Math.PI);
    paint(direction * position, pos, direction);
    if (pos < 1) box.frame = requestAnimationFrame(tick);
    else {
      box.frame = null;
      box.elapsed = 0;
      play.textContent = "↻ Повторить";
    }
  }
  box.frame = requestAnimationFrame(tick);
}
document.addEventListener("click", (e) => {
  if (e.target.closest(".wave-open"))
    studyModal(
      "Vlnovité hnětení",
      waveLesson("zada/3", false) +
        "<small>Пример для широчайшей мышцы спины. Захват и направление на других участках уточни на занятии.</small>",
    );
  const button = e.target.closest("[data-wave]");
  if (button) moveWave(button.closest(".wave-play"), button.dataset.wave);
});
