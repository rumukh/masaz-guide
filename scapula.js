// Вид сзади. Одна сторона, чтобы не смешивать два симметричных маршрута.
const scapulaSteps = [
  {
    color: "#99411e",
    name: "Пятка ладони",
    short: "Пятка",
    icon: "heel",
    where: "От верха шеи к плечу",
    path: "M176 25 C176 55 188 66 220 77",
    label: [201, 42],
  },
  {
    color: "#116961",
    name: "Четыре пальца",
    short: "4 пальца",
    icon: "four",
    where: "Вниз, под лопатку",
    path: "M224 83 Q226 109 218 133 Q212 151 198 155",
    label: [244, 121],
  },
  {
    color: "#56428b",
    name: "Большой палец",
    short: "Большой палец",
    icon: "thumb",
    where: "Вверх к трапеции",
    path: "M192 151 Q171 130 173 107 Q174 91 180 78",
    label: [152, 121],
  },
];
function scapulaMap() {
  const id = "path" + ++serial;
  const blade = `<path d="M189 87Q206 91 219 97L212 122L196 150Q178 131 179 109Q181 95 189 87Z" fill="#fff6db" stroke="#9e7654" stroke-width="1.3"/><path d="M183 103Q199 113 216 104" stroke="#b19570" stroke-width="1.3" fill="none"/>`;
  const parts = scapulaSteps
    .map(
      ({ path, color, label: [x, y] }, i) =>
        `<g class="track" data-track="${i}"><defs><marker id="${id}-${i}" markerWidth="4" markerHeight="4" refX="3.5" refY="2" orient="auto"><path d="M0 0L3.7 2L0 4L.75 2Z" fill="${color}"/></marker></defs><path d="${path}" fill="none" stroke="white" stroke-width="6.3" stroke-linecap="round"/><path class="track-line" d="${path}" stroke="${color}" fill="none" stroke-width="3.4" stroke-linecap="round" marker-end="url(#${id}-${i})"/><circle cx="${x}" cy="${y}" r="9" stroke="#fffbef" stroke-width="1.1" fill="${color}"/><text x="${x}" y="${y + 4}" font-weight="700" font-size="12" fill="white" text-anchor="middle">${i + 1}</text></g>`,
    )
    .join("");
  return `<figure class="scapula"><svg class="anatomy" role="img" aria-label="Вид сзади. От верха шеи к плечу, вниз под лопатку и вверх между её внутренним краем и позвоночником." viewBox="43 7 234 172">${back}<path d="M167 23H179Q180 60 228 76L186 85L168 105Z" fill="#ce8050" fill-opacity=".22"/><path d="M222 106Q227 153 201 175L177 171L210 125Z" fill="#36927a" fill-opacity=".19"/>${blade}${parts}<g class="travel-dot" visibility="hidden"><circle r="6.2" fill="#fffdf2" stroke-width="1.8"/><circle r="3.1"/></g></svg>
 <figcaption>Вид сзади · одна сторона</figcaption><div class="path-controls">${scapulaSteps.map((s, i) => `<button data-part="${i}" style="--tone:${s.color}" aria-pressed="false" aria-label="Показать участок ${i + 1}: ${s.name}"><b>${i + 1}</b>${s.short}</button>`).join("")}</div>
 <div class="path-info" aria-live="polite">От шеи к плечу, под лопатку и вверх</div><button type="button" class="path-start" data-part="all">▷ Показать весь путь</button></figure>`;
}
function showScapula(map, mode) {
  if (map.frame) cancelAnimationFrame(map.frame);
  const complete = mode === "all",
    length = complete ? 3 : 1,
    interval = 2280;
  const tracks = [...map.querySelectorAll(".track")],
    parts = [...map.querySelectorAll("button[aria-pressed]")];
  const legend = map.querySelector(".path-info"),
    point = map.querySelector(".travel-dot"),
    button = map.querySelector(".path-start");
  const rows = [...document.querySelectorAll("#guide .scapula-row")];
  let last = -1;
  const start = performance.now();
  function highlight(index) {
    for (let j = 0; j < 3; j++) {
      tracks[j].style.opacity = index === null || j === index ? "1" : ".24";
      parts[j].setAttribute("aria-pressed", j === index);
      rows[j]?.classList.toggle("on-path", j === index);
    }
  }
  function tick(now) {
    if (!map.isConnected) return;
    const time = Math.max(0, (now - start) / interval),
      n = Math.floor(time);
    if (n >= length) {
      map.frame = null;
      point.setAttribute("visibility", "hidden");
      if (complete) {
        highlight(null);
        legend.textContent = "Пятка ладони → 4 пальца → большой палец";
      }
      button.textContent = "↻ Показать весь путь";
      return;
    }
    const i = complete ? n : Number(mode),
      s = scapulaSteps[i];
    if (last !== i) {
      last = i;
      highlight(i);
      legend.textContent = `${i + 1} · ${s.where}`;
      point.setAttribute("visibility", "visible");
      point.setAttribute("stroke", s.color);
      point.setAttribute("fill", s.color);
    }
    const path = tracks[i].querySelector(".track-line"),
      t = Math.min(1, (time - n) / 0.87),
      pos = path.getPointAtLength(path.getTotalLength() * t);
    point.setAttribute("transform", `translate(${pos.x} ${pos.y})`);
    map.frame = requestAnimationFrame(tick);
  }
  button.textContent = complete ? "↻ Сначала" : "▷ Показать весь путь";
  map.frame = requestAnimationFrame(tick);
}
document.addEventListener("click", (e) => {
  const button = e.target.closest("#guide [data-part]");
  if (!button) return;
  showScapula(button.closest(".scapula"), button.dataset.part);
});
function scapulaContact(i) {
  const s = scapulaSteps[i];
  return `<div style="--tone:${s.color}"><svg aria-hidden="true" viewBox="22 0 248 300" class="sketch">${hand}<path d="${handMarks[s.icon]}" stroke="${s.color}" fill="${s.color}" stroke-width="5"/></svg><strong>${i + 1} · ${s.name}</strong><span>${s.where}</span></div>`;
}
function scapulaTriplet() {
  return `<div class="contact-three">${[0, 1, 2].map(scapulaContact).join("")}</div>`;
}
