const $ = (q) => document.querySelector(q),
  num = (n) => String(n).padStart(2, "0");
const link = (l, i) => `#${l[0]}/${i + 1}`;
const chevron = '<svg viewBox="0 0 24 24"><path d="M5 12H19M13 6L19 12L13 18"/></svg>';
function rows(s, key, paper = false) {
  return (
    `<div class="rows">${s[4]
      .map((a, i) => {
        const [k, cz, ru] = a.split("|");
        if (k === "twist")
          return `<div class="row"><div class="icon">${icon(k)}</div><div><small lang="cs">${cz}</small><p>${ru}</p>${paper ? "" : '<button class="twist-jump">▷ Показать вращение</button>'}</div></div>`;
        if (key === "sije/3") {
          const part = scapulaSteps[i];
          return `<div class="row scapula-row" style="--tone:${part.color}"><div class="icon">${icon(k)}</div><div><b class="segment-name">${i + 1} · ${part.name}</b><small lang="cs">${cz}</small><p>${ru}</p></div></div>`;
        }
        return `<div class="row"><div class="icon">${icon(k)}</div><div><small lang="cs">${cz}</small><p>${ru}</p>${k === "cradle" && !paper ? '<button class="cradle-jump">▷ Показать «колыбельку»</button>' : ""}</div></div>${k === "eight" ? eightPanel(paper) : ""}`;
      })
      .join("")}</div>` +
    waveLesson(key, paper) +
    (key === "sije/3"
      ? practice(key, paper) + bookNote(key, paper)
      : bookNote(key, paper) + practice(key, paper)) +
    (s[5] ? `<aside><b>${key === "sije/3" ? "Ориентир" : "Уточнить на занятии"}</b>${s[5]}</aside>` : "")
  );
}
let timers = [];
function showRoute() {
  const button = $("#guide .motion");
  const wave = $("#guide .wave-play");
  if (wave?.frame) moveWave(wave, "play");
  $("#guide .wave-route")?.remove();
  button.disabled = true;
  for (const m of document.querySelectorAll("#guide animateMotion")) {
    const wait = Number(m.dataset.order) * 1850;
    timers.push(
      setTimeout(() => {
        m.parentNode.setAttribute("visibility", "visible");
        m.beginElement();
      }, wait),
    );
    timers.push(setTimeout(() => m.parentNode.setAttribute("visibility", "hidden"), wait + 1790));
  }
  timers.push(setTimeout(() => (button.disabled = false), $('#guide [data-order="1"]') ? 3700 : 1800));
}
function render() {
  timers.forEach(clearTimeout);
  timers = [];
  const [id, n] = location.hash.slice(1).split("/"),
    l = lessons.find((v) => v[0] === id) || lessons[0],
    [key, name, cz, intro, steps] = l;
  const i = steps[+n - 1] ? +n - 1 : 0,
    s = steps[i],
    end = i === steps.length - 1;
  document.title = `${name} · ${s[1]} — Masáž`;
  $("#tabs").innerHTML = lessons
    .map((a) => `<a ${a === l ? 'aria-current="page"' : ""} href="${link(a, 0)}">${a[1]}</a>`)
    .join("");
  $("#guide").innerHTML =
    `<div class="heading"><div><h1>${name}</h1><span lang="cs">${cz}</span></div><button id="contents">Все этапы · ${steps.length} <span>↓</span></button></div>
 <div class="board ${i === 0 ? "initial" : ""}"><div class="visual">${plate(s)}<div class="note"><b>К комплексу</b>${intro}</div></div>
 <section><div class="meter"><b>Этап ${num(i + 1)} / ${num(steps.length)}</b><div>${steps.map((t, j) => `<a href="${link(l, j)}" aria-label="${j + 1}. ${t[1]}" class="${j <= i ? "filled" : ""}"></a>`).join("")}</div></div>
 <div aria-live="polite"><h2>${s[1]}</h2><div class="czech" lang="cs">${s[0]}</div>${i === 0 ? `<div class="mobile-note">${intro}</div>` : ""}${rows(s, key + "/" + (i + 1))}</div>
 <div class="paging"><a id="prev" ${i ? `href="${link(l, i - 1)}"` : 'aria-disabled="true"'}>${chevron}Назад</a><a id="next" href="${end ? link(l, 0) : link(l, i + 1)}">${end ? "Повторить" : "Дальше"}${chevron}</a></div></section></div>
 <div id="all"><h2>Все этапы <span>· ${name.toLowerCase()}</span></h2><div class="list">${steps.map((t, j) => `<a href="${link(l, j)}" ${i === j ? 'aria-current="step"' : ""}><em>${num(j + 1)}</em><div>${t[1]}<small lang="cs">${t[0]}</small>${demos[key + "/" + (j + 1)] ? '<small class="has-practice">Разбор движения</small>' : ""}</div>${chevron}</a>`).join("")}</div></div>`;
  if ($("#guide .motion")) $("#guide .motion").onclick = showRoute;
  $("#contents").onclick = () => $("#all").scrollIntoView();
  $("#paper").innerHTML =
    `<h1>${name} · ${cz}</h1><p>${intro}</p><footer>${$("main > footer").innerHTML}</footer>` +
    steps
      .map(
        (t, j) =>
          `<article>${plate(t)}<div><h3>${j + 1}. ${t[1]} · <span lang="cs">${t[0]}</span></h3>${rows(t, key + "/" + (j + 1), true)}</div></article>`,
      )
      .join("");
}
const dict = [
  ["kolébka / kolíbka", "два варианта названия «колыбельки»"],
  ["vrtání", "«сверление»; на ладони не путать с «колыбелькой»"],
  ["palcový / malíkový val", "возвышение у большого пальца / у мизинца"],
  ["metakarpální / metatarzální prostory", "межпястные промежутки кисти / межплюсневые промежутки стопы"],
  ["dribling", "вибрация плоскостью ладони на животе"],
  ["osmi prsty", "восемью пальцами: одна кисть поверх другой, пальцы чередуются, обе кисти работают вместе"],
  ["osmička / protipohyb", "восьмёрка / встречное движение"],
  [
    "kolíbka",
    "«колыбелька» у ахиллова сухожилия: пальцы сцеплены в замок, обе кисти вместе совершают качательно-круговые движения вдоль сухожилия",
  ],
  ["podpichování", "работа большими пальцами с двух сторон ахиллова сухожилия"],
  ["žehlička", "«утюжок»: на спине кулак к плечу, раскрытая ладонь обратно"],
  ["šroub / ohýnek", "«винт» / «огонёк» на икре и бедре: обхват всей кистью и встречное вращение рук"],
  ["ohýnek vidlicí", "«огонёк» у колена выполняют «вилкой». Это другой вариант."],
  ["zadělávání těsta", "«замешивание теста»: поколачивание с вибрацией на бедре, колено согнуто"],
  ["tření", "поглаживание"],
  ["úvodní / závěrečné", "начальное / заключительное"],
  ["vytírání", "выглаживание"],
  ["obtahování", "проход вдоль участка, часто тылом кисти"],
  ["hnětení", "разминание"],
  ["roztírání", "растирание"],
  ["trapézový sval", "трапециевидная мышца"],
  ["široký sval zádový", "широчайшая мышца спины"],
  ["vnitřní okraj lopatky", "внутренний край лопатки, обращённый к позвоночнику"],
  ["tepání", "ударные приёмы"],
  ["chvění", "вибрация"],
  ["přerušovaný stisk", "прерывистое сжимание"],
  ["pomalé / rychlé válení", "медленное / быстрое валяние"],
  ["vytřásání", "встряхивание"],
  ["smetání – pejsek", "сметание — «собачка»"],
  ["vějířovité sekání", "веерообразное рубление"],
  [
    "vlnovité hnětení",
    "волнообразное разминание: две кисти захватывают мышцу рядом и смещают её в противоположные стороны, меняя направление",
  ],
  ["vlnovité / krouživé", "волнообразное / круговое"],
  ["finské hnětení", "финское разминание: змейка и спирали"],
  ["vidlicí", "«вилкой» — промежутком между большим и указательным пальцами"],
  ["patkou dlaně", "основанием ладони"],
  ["plochou dlaně", "всей ладонью"],
  ["hřbetem ruky", "тылом кисти"],
  ["malíková hrana", "ребро ладони со стороны мизинца"],
  ["špetkou čtyř prstů", "собранными кончиками четырёх пальцев"],
  ["palcem / palci", "большим пальцем / большими пальцами"],
  ["pěstí", "кулаком"],
  ["pokrčené / narovnané", "согнутое / выпрямленное"],
  ["nahoru / dolů", "вверх / вниз"],
  ["ven / dovnitř", "наружу / внутрь"],
  ["ploska / nárt", "подошва / подъём стопы"],
  ["stehno / lýtko", "бедро / икра"],
  ["paže / předloktí", "плечо (от плечевого сустава до локтя) / предплечье"],
  ["pasivní pohyby", "пассивные движения в суставах"],
];
const norm = (t) => t.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
function search() {
  const q = norm($("#find").value.trim());
  const term = dict
    .filter((t) => norm(t.join(" ")).includes(q))
    .map(([c, r]) => `<p><b lang="cs">${c}</b> — ${r}</p>`)
    .join("");
  const related = q
    ? lessons
        .map((l) =>
          l[4]
            .map((s, i) =>
              norm(
                [
                  ...(l[0] === "sije" && i === 2
                    ? ["trapézový sval", "široký sval zádový", "vnitřní okraj lopatky", "пятка ладони"]
                    : []),
                  ...(s[4].some((a) => a.startsWith("eight|"))
                    ? ["osmi prsty", "восемью пальцами", "восемь пальцев", "8 пальцев"]
                    : []),
                  ...(s[4].some((a) => a.startsWith("cradle|"))
                    ? ["колибка", "kolébka", "качательно-круговые движения", "колыбелька"]
                    : []),
                  ...(s[4].some((a) => a.startsWith("twist|"))
                    ? ["огонек", "встречное вращение", "круговое разминание"]
                    : []),
                  s[0],
                  s[1],
                  ...book[l[0] + "/" + (i + 1)].slice(1),
                  ...(demos[l[0] + "/" + (i + 1)] || []).map((d) => d[1]),
                  ...s[4].map((r) => r.split("|").slice(1).join(" ")),
                ].join(" "),
              ).includes(q)
                ? `<a href="${link(l, i)}">${l[1]} · ${i + 1}. ${s[1]} ↗</a>`
                : "",
            )
            .join(""),
        )
        .join("")
    : "";
  $("#terms").innerHTML =
    term + (related ? "<h3>В комплексах</h3>" + related : "") || "<p>Ничего не найдено</p>";
}
$("#find").oninput = search;
$("#dict").onclick = () => {
  $("#find").value = "";
  search();
  $("#dictionary").showModal();
  $("#find").focus();
};
$("#terms").onclick = (e) => {
  if (e.target.closest("a")) $("#dictionary").close();
};
$("#print").onclick = () => print();
function topOfStep() {
  window.scrollTo(
    0,
    matchMedia("(max-width:760px)").matches
      ? Math.max(0, $(".heading").getBoundingClientRect().top + scrollY - 5)
      : 0,
  );
}
window.addEventListener("hashchange", () => {
  render();
  topOfStep();
  scrollToDemo();
  scrollToBook();
});
document.addEventListener("click", (e) => {
  if (!e.defaultPrevented && e.target.closest("a")?.getAttribute("href") === location.hash) topOfStep();
});
document.addEventListener("keydown", (e) => {
  if ($("dialog[open]") || e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.key === "ArrowRight") $("#next").click();
  if (e.key === "ArrowLeft") $("#prev").click();
});
render();
