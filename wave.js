// Вид со стороны массажиста. Ось x — вдоль мышцы, y — поперёк неё.
// Различаем общий цикл и локальный маршрут. Для сухожилия мышечный захват не применяется.
const waveGuides = {
  "zada/3": [
    "Край широчайшей мышцы",
    "Поставь кисти рядом. Большой палец каждой руки с одной стороны мышцы, указательный и средний — с другой. Продвигайся вдоль края мышцы.",
    true,
  ],
  "sije/2": [
    "От основания шеи к плечу",
    "Кисти рядом на одной стороне надплечья. Одна смещает мышцу от себя, другая — к себе. Затем обе меняют направление. Не сжимай шею.",
    true,
  ],
  "hyzde/2": [
    "К наружной стороне бедра",
    "Кисти смещают мышцу поперёк, а вместе продвигаются к бедру. Сдавливание кулаками — другой приём, он идёт после волны.",
    true,
  ],
  "hrudnik/2": [
    "Край грудной мышцы",
    "Здесь показана только смена направлений. Положение рук на краю мышцы уточни на занятии. Обходи молочную железу и сосок.",
  ],
  "bricho/2": [
    "Спираль и поперечный проход",
    "Спираль и движение от бока к боку — два пути по животу. Схема показывает смену направлений в одном месте, а не форму всего пути.",
  ],
  "hk/4": [
    "У основания большого пальца",
    "Волна относится к мышечному возвышению ладони. Схема увеличена: она показывает чередование движений, а не размер захвата.",
  ],
  "hk/11": [
    "Мышцы плеча",
    "Сравни два направления смещения мягких тканей. Не переноси захват на сам сустав. Не путай этот приём с последующим финским разминанием.",
  ],
};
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
function waveScene(phase, travel, direction = phase, advance = true) {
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
 ${advance ? `<g stroke="#154f4d" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M54 22H306L296 14M306 22L296 30"/><circle cx="${center}" cy="22" r="5" fill="#154f4d"/></g>` : ""}`;
}
function waveFrame(t) {
  return `<svg viewBox="0 23 360 157" class="sketch wave-static" aria-hidden="true">${waveScene(t ? -1 : 1, 0.5, t ? -1 : 1, false)}</svg>`;
}
function waveLesson(key, paper) {
  if (key === "dk-z/3")
    return `<div class="wave-special"><b lang="cs">Vlnovité hnětení</b> · Ахиллово сухожилие<p>Здесь «волна» — отдельный этап между «колыбелькой» и работой большими пальцами. Не переноси сюда щипковый захват мышцы. Постановку пальцев и силу контакта отработай с преподавателем.</p></div>`;
  const guide = waveGuides[key];
  if (!guide) return "";
  const [area, note, advance] = guide;
  const grip = key === "zada/3" || key === "sije/2";
  const heading = `<div class="wave-box"><div class="overline">Волнообразное разминание</div><strong>${area}</strong><p>${note}</p>`;
  if (paper) return heading + (key === "zada/3" ? pinchDiagram() : "") + "</div>";
  return (
    heading +
    `<div class="wave-play" data-zone="${key}" data-advance="${advance ? "yes" : "no"}"><svg class="wave-motion" viewBox="0 ${advance ? "0 360 180" : "23 360 157"}" role="img" aria-label="Работа кистей сверху: одна смещает ткани от себя, другая к себе. Затем наоборот.">${waveScene(1, 0.5, 1, advance)}</svg>
 <div class="wave-caption">Левая от себя · правая к себе</div><div class="wave-controls"><button data-wave="play">▶ Показать волну</button><button data-wave="1" aria-pressed="true">Фаза 1</button><button data-wave="2" aria-pressed="false">Фаза 2</button></div>
 <p class="wave-hint">${advance ? "Короткие стрелки — движение кистей, длинная — общий ход. Кнопки фаз позволяют сравнить обе позиции на одном месте." : "Кисти меняют направление одновременно. Показан один участок, без продвижения."}</p></div>` +
    (grip
      ? `<details class="grip-detail" ${key === "zada/3" ? "open" : ""}><summary>Захват пальцами · вид сбоку</summary>${pinchDiagram()}<p>Большой палец с одной стороны мышцы, указательный и средний — с другой. Схема не задаёт глубину и силу захвата.</p></details>`
      : "") +
    "</div>"
  );
}
function syncProgress(box, t) {
  if (!["sije/2", "hyzde/2"].includes(box.dataset.zone)) return;
  const svg = document.querySelector("#guide .anatomy");
  const route = svg.querySelectorAll("path[marker-end]")[box.dataset.zone === "sije/2" ? 0 : 1];
  if (!route) return;
  let marker = svg.querySelector(".wave-route");
  if (!marker) {
    marker = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    marker.setAttribute("class", "wave-route");
    marker.setAttribute("r", "4");
    marker.setAttribute("fill", "#ffd298");
    marker.setAttribute("stroke", "#153f37");
    marker.setAttribute("stroke-width", "1.4");
    svg.appendChild(marker);
  }
  const pt = route.getPointAtLength(t * route.getTotalLength());
  marker.setAttribute("cx", pt.x);
  marker.setAttribute("cy", pt.y);
}
function moveWave(box, action) {
  if (document.querySelector("#guide .motion:disabled")) {
    timers.forEach(clearTimeout);
    timers = [];
    for (const m of document.querySelectorAll("#guide animateMotion"))
      m.parentNode.setAttribute("visibility", "hidden");
    document.querySelector("#guide .motion").disabled = false;
  }
  const play = box.querySelector('[data-wave="play"]'),
    advance = box.dataset.advance === "yes",
    max = 7200;
  if (box.frame) {
    cancelAnimationFrame(box.frame);
    box.frame = null;
    play.textContent = "▶ Продолжить";
    if (action === "play") return;
  }
  function paint(phase, pos, direction = phase) {
    const location = advance ? pos : 0.5;
    box.querySelector(".wave-motion").innerHTML = waveScene(phase, location, direction, advance);
    syncProgress(box, location);
    box.querySelector(".wave-caption").textContent =
      direction >= 0 ? "Левая от себя · правая к себе" : "Левая к себе · правая от себя";
    for (const b of box.querySelectorAll("button[aria-pressed]"))
      b.setAttribute("aria-pressed", b.dataset.wave === (direction >= 0 ? "1" : "2"));
  }
  if (action !== "play") {
    box.elapsed = 0;
    paint(action === "1" ? 1 : -1, 0.5);
    play.textContent = "▶ Показать волну";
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
  const button = e.target.closest("[data-wave]");
  if (button) moveWave(button.closest(".wave-play"), button.dataset.wave);
});
