// Kolíbka: дальняя ладонь за голенью, ближняя перед ней. Все части захвата движутся вместе.
const cradleFar = `<g fill="#70c5bb" stroke="#235c58" stroke-width="8" stroke-linejoin="round">
<path d="M343 -282L322 29Q298 75 274 112Q207 148 196 269Q189 365 300 410Q468 461 618 355Q705 305 716 172Q714 68 608 28L665 -282Z"/>
<path d="M334 116Q377 144 400 179M391 49Q463 70 532 55" fill="none" stroke-width="5"/></g>`;
const cradleNear = `<g stroke-linecap="round" stroke-linejoin="round" stroke-width="8">
<g fill="#f6a476" stroke="#88472d">
<path d="M604 926L517 646Q481 598 424 562Q362 515 324 436L243 346Q201 286 238 263Q263 239 284 259L335 293L281 209Q265 174 300 152Q321 138 351 153L413 212L400 126Q391 64 436 62Q480 58 486 112L500 157L534 121Q565 76 596 99Q632 126 636 206L655 283L677 295Q692 266 686 226Q675 153 700 116Q733 94 740 137L761 222Q767 254 759 302Q766 370 711 430Q681 485 699 527L962 926Z"/>
<path d="M419 108Q443 123 477 110M298 193Q318 191 341 178M557 119Q565 137 602 128M686 221Q716 234 749 213M675 294Q717 325 726 371M504 593Q560 566 596 563M636 551Q672 547 695 517M365 446Q399 450 421 479" fill="none" stroke-width="5"/>
</g>
<g fill="#70c5bb" stroke="#235c58">
<path d="M630 231C608 162 625 103 663 64C686 39 729 53 724 91L694 157Q682 203 658 262"/>
<path d="M218 216C187 238 166 290 185 340Q200 369 247 368Q286 363 274 328Q269 300 238 278L247 247"/>
<path d="M243 278Q245 228 287 226Q316 223 354 258L465 355Q496 389 462 412Q439 429 399 407L286 336Q242 309 243 278Z"/>
<path d="M344 201Q323 152 363 129Q401 107 435 151L530 309C560 368 504 391 474 359L383 263Q359 236 344 201Z"/>
<path d="M493 169Q482 124 532 115Q574 103 597 145L656 285Q668 325 637 336Q614 345 586 313L523 231Q501 204 493 169Z"/>
<path d="M653 119Q676 135 698 136M264 276Q290 279 307 254M364 343Q380 318 402 317M365 182Q395 185 420 162M428 291Q449 263 480 262M513 173Q545 171 579 152M550 253Q578 232 617 232" stroke-width="5" fill="none"/>
<g fill="#b3e4d7" stroke-width="5"><path d="M225 311Q246 303 262 322Q269 350 248 354Q220 352 225 311Z"/><path d="M406 384Q405 363 436 350L466 370Q472 395 449 407Z"/><path d="M473 332Q479 309 511 305L528 327Q532 357 503 361Z"/><path d="M591 296Q600 273 631 271L646 292Q650 320 626 325Z"/></g></g></g>`;
const cradleLeg = `<g stroke-linejoin="round" stroke-linecap="round"><path d="M-6 71Q14 51 41 54C67 55 61 84 102 85C186 90 265 82 366 61V169C290 159 226 151 150 152L84 157Q48 162 21 151L-6 145" fill="#f9dfbe" stroke="#ad7554" stroke-width="2"/><path d="M21 73Q15 115 52 120Q152 110 243 115Q302 115 342 104M54 134Q85 127 115 130M71 86Q79 97 107 99" fill="none" stroke="#c78b67" stroke-width="1.6"/><path d="M60 115Q151 107 273 110" fill="none" stroke="#cb875c" stroke-width="10" opacity=".25"/></g>`;
function cradlePose(phase, t) {
  const a = phase * Math.PI * 2;
  return `translate(${137 + 83 * t + 5 * Math.sin(a)} ${115 - 10 * Math.cos(a)}) rotate(${7 * Math.sin(a)}) scale(-.235 .235) translate(-468 -297)`;
}
function cradleFigure(phase = 0, t = 0, animated = false) {
  const place = cradlePose(phase, t);
  const id = "cradle" + ++serial;
  return `<svg class="${animated ? "cradle-motion" : "sketch cradle-still"}" role="img" aria-label="Обхват над пяткой с двух сторон. Пальцы сцеплены. Кисти вместе покачиваются по кругу, продвигаясь от пятки к икре." viewBox="0 0 360 226">
 <defs><clipPath id="${id}"><rect y="34" width="360" height="192"/></clipPath></defs>
 <g clip-path="url(#${id})"><g data-clasp="far" transform="${place}">${cradleFar}</g>${cradleLeg}<g data-clasp="near" transform="${place}">${cradleNear}</g>
 <g transform="translate(313 120) rotate(-23)" fill="none" stroke="#134f49" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.4"><path d="M7 -13C32 -11 27 13 0 13C-29 13 -31 -10 -7 -13L-14 -19M-7 -13L-15 -6"/><circle class="orbit-dot" r="4.5" fill="#fff7db" stroke-width="2.6" cx="${22 * Math.sin(phase * 2 * Math.PI)}" cy="${-13 * Math.cos(phase * 2 * Math.PI)}"/></g></g>
 <g fill="#164e49" font-size="16" font-weight="600"><text x="13" y="23">Пятка</text><text x="347" y="23" text-anchor="end">Икра</text></g>
 <path d="M78 17H292L284 10M292 17L284 24" fill="none" stroke="#164e49" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle class="travel-bead" r="4.7" cx="${137 + 83 * t}" cy="17" fill="#164e49"/></svg>`;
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
    bead.setAttribute("cx", 137 + 83 * travel);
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
