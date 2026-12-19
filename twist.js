// Ось ноги горизонтальна. Обе кисти остаются на своих уровнях.
const twistColors = [
  ["#f6a476", "#843d21", "#ffcfaa"],
  ["#77c7ba", "#145c55", "#bdeadd"],
];
function twistGrip(i, phase, thigh) {
  const [fill, ink, nail] = twistColors[i],
    x = i ? 256 : 124,
    dir = i ? -1 : 1;
  const r = thigh ? (i ? 56 : 51) : i ? 51 : 45,
    a = dir * phase;
  const frame = `translate(${x} 109) scale(${dir} ${r / 49})`;
  const group = (body) =>
    `<g transform="${frame}" stroke="${ink}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round" stroke-width="2">${body}</g>`;
  // Ладонь огибает дальнюю сторону. Четыре пальца загибаются под мышцу.
  const far = group(
    `<path d="M-62 -145L-48 -52Q-53 -9 -48 39Q-43 63 -21 65L29 60Q46 45 39 1L24 -52L-27 -147Z"/>`,
  );
  const fingers = [-33, -12, 10, 31]
    .map((dx, j) => {
      const y = 44 + 7 * a + [3, 0, -3, 1][j];
      return `<g transform="translate(${dx} ${y}) rotate(${[9, 3, -4, -9][j]})"><path d="M-10 ${52 - y}Q-12 -11 1 -11Q13 -11 10 ${52 - y}Q10 ${67 - y} 0 ${66 - y}Q-10 ${66 - y} -10 ${52 - y}"/><path d="M-6 2Q-6 -7 0 -7Q6 -7 6 2Q1 5 -6 2Z" fill="${nail}" stroke-width="1.25"/></g>`;
    })
    .join("");
  const near = group(
    `${fingers}<g transform="translate(0 ${a * 10}) rotate(${-a * 5} 0 -33)"><path d="M-74 -157L-50 -59Q-50 -32 -30 -22L-22 -17Q-11 -12 -9 4L-8 12Q-6 24 7 24Q21 25 23 10L30 -10Q39 -34 32 -51Q26 -67 8 -79L-4 -160"/><path d="M-49 -64Q-32 -52 -10 -56M-50 -70Q-39 -62 -23 -62M-21 -17Q-28 -30 -22 -40M-5 -3Q10 2 23 -4M1 -8Q11 -6 18 -10" fill="none" stroke-width="1.5"/><path d="M-2 9Q-1 4 7 4L16 5Q19 7 15 16Q9 21 2 18Q-2 16 -2 9Z" fill="${nail}" stroke-width="1.25"/></g>`,
  );
  return { far, near };
}
function twistRing(x, r, sign, color, phase) {
  // Невидимая половина кольца за ногой, сплошная дуга перед ней.
  const h = r + 13,
    dx = x < 190 ? -1 : 1;
  const orient = `translate(${x} 109) scale(${dx} ${sign})`;
  const back = `<path transform="${orient}" d="M0 ${-h}C-35 ${-h} -35 ${h} 0 ${h}" stroke="${color}" fill="none" stroke-width="3" stroke-dasharray="4 4"/>`;
  const front = `<g transform="${orient}" stroke-linecap="round" stroke-linejoin="round"><path d="M0 ${-h}C35 ${-h} 35 ${h} 0 ${h}M9 ${h - 10}L-1 ${h}L12 ${h + 3}" fill="none" stroke="${color}" stroke-width="4.5"/><circle cx="${26 - 4 * phase * phase}" cy="${phase * sign * h * 0.44}" r="5.4" stroke="${color}" stroke-width="2.7" fill="#fff8e9"/></g>`;
  return { back, front };
}
function twistScene(phase, direction, thigh) {
  const a = twistGrip(0, phase, thigh),
    b = twistGrip(1, phase, thigh);
  const left = twistRing(46, thigh ? 48 : 39, direction, "#8a3a16", phase),
    right = twistRing(334, thigh ? 59 : 47, -direction, "#0a5954", -phase);
  const contour = thigh
    ? "M-5 63Q125 60 226 54Q313 48 385 49L385 169Q255 166 160 162Q62 157 -5 155"
    : "M-5 77C88 74 128 59 209 57Q295 53 385 72L385 146Q298 165 208 161C127 159 81 144 -5 141";
  return `${left.back}${right.back}${a.far}${b.far}<path d="${contour}" fill="#f9dfbf" stroke="#ae7955" stroke-width="2"/><path d="M-2 109H382" stroke="#b27752" stroke-width="1.6" stroke-dasharray="5 6" fill="none"/><path d="M-2 129Q73 132 121 ${135 + phase * 10}C173 ${135 + phase * 10} 207 ${135 - phase * 10} 258 ${135 - phase * 10}Q322 135 382 130" stroke="#cb956f" stroke-width="1.4" fill="none"/>${a.near}${b.near}${left.front}${right.front}`;
}
function twistSVG(thigh, reverse = false, live = false) {
  const dir = reverse ? -1 : 1;
  return `<svg role="img" aria-label="Две кисти обхватывают ${thigh ? "бедро" : "икру"} в разных местах. На ближней стороне оранжевая кисть идёт ${reverse ? "вверх, бирюзовая вниз" : "вниз, бирюзовая вверх"}." class="${live ? "twist-motion" : "sketch twist-still"}" viewBox="0 0 380 197">${twistScene(dir, dir, thigh)}</svg>`;
}
function twistIcon() {
  return `<svg aria-hidden="true" viewBox="0 0 64 64"><rect x="1" y="21" width="62" height="23" fill="#f6d9b7" rx="7"/><g fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M25 10C3 10 3 54 25 54L18 46M25 54L15 56" stroke="#8a3a16"/><path d="M39 54C61 54 61 10 39 10L46 18M39 10L49 8" stroke="#0a5954"/></g></svg>`;
}
function twistStudy(key, i, d, paper) {
  const thigh = key === "dk-z/7";
  const pair = phasePair(d);
  return `<div class="demo twist-demo" data-muscle="${thigh ? "thigh" : "calf"}"><div class="stamp"><strong lang="cs">${d[1]}</strong></div>${paper ? pair : `${twistSVG(thigh, false, true)}<div class="twist-caption">Оранжевая вниз · бирюзовая вверх</div><div class="twist-controls"><button data-turn="play">▶ Вращение</button><button data-turn="1" aria-pressed="true">Фаза 1</button><button data-turn="2" aria-pressed="false">Фаза 2</button></div><button class="zoom-pair twist-compare" data-demo="${key}" data-idx="${i}">Сравнить фазы ↗</button>`}<p>${d[4]}</p></div>`;
}
function runTwist(box, action) {
  const play = box.querySelector('[data-turn="play"]'),
    thigh = box.dataset.muscle === "thigh";
  if (box.frame) {
    cancelAnimationFrame(box.frame);
    box.frame = null;
    play.textContent = "▶ Продолжить";
    if (action === "play") return;
  }
  function draw(a, dir) {
    const svg = box.querySelector(".twist-motion");
    svg.innerHTML = twistScene(a, dir, thigh);
    if (box.turnDirection !== dir) {
      box.turnDirection = dir;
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
