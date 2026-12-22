// Схемы для практики. Стрелки не кодируют силу или темп.
// Рисунок берём из art/ по имени разбора. Здесь только те, что собираются иначе.
const handsOnly = ["contacts", "contactsHeel", "handGaps", "handPads"];
const builtArt = {
  knead: (t) => waveFrame(t),
  rock: (t) => cradleFigure(t ? 0.5 : 0, t ? 0.74 : 0),
  twistCalf: (t) => twistSVG(false, !!t),
  twistThigh: (t) => twistSVG(true, !!t),
};
const studyArt = (name, t) => (builtArt[name] ? builtArt[name](t) : picture(name + (t + 1)));
// Ключ совпадает с постоянной ссылкой на этап.
const demos = {
  "zada/1": [
    [
      "slide",
      "Plochou dlaně",
      "К пояснице",
      "К плечам",
      "Встань у изголовья. Обе ладони идут рядом вдоль спины, на возврате расходятся к плечам. Здесь и ниже голова на схеме спины справа.",
    ],
  ],
  "zada/2": [
    [
      "dors",
      "Obtahování hřbety",
      "Тылом к плечам",
      "Ладонями обратно",
      "Встань сбоку. При движении к плечам пальцы согнуты, ладони повёрнуты вверх. У плеч кисти разворачиваются и возвращаются раскрытыми ладонями к пояснице. Это проход тылом кистей, не «волны».",
    ],
  ],
  "zada/5": [
    [
      "iron",
      "Žehlička",
      "Сжатая кисть",
      "Открытая ладонь",
      "Кулак скользит вдоль одной стороны спины от поясницы к плечу. На обратном пути эта же кисть раскрывается. Это непрерывный проход, не поколачивание.",
    ],
  ],
  "zada/8": [
    [
      "sweep",
      "Smetání · pejsek",
      "Одна кисть касается",
      "Другая сменяет её",
      "Кисти сменяют друг друга короткими сметающими движениями. Пальцы слегка согнуты. Стрелки обозначают очередность касаний. Затем переходи к веерообразному рублению.",
    ],
  ],
  "sije/3": [
    [
      "scapula",
      "Roztírání · tři kroky",
      "",
      "",
      "У плеча смени основание ладони на четыре пальца. У нижнего угла лопатки перейди на большой палец и смени направление: теперь вверх.",
    ],
  ],
  "hyzde/2": [
    [
      "pressHip",
      "Stlačování pěstmi",
      "Опора на одну кисть",
      "Перенос на другую",
      "После волны кисти сжаты в кулаки. Опора переходит с одной кисти на другую. Это надавливание, не поколачивание.",
    ],
  ],
  "hyzde/3": [
    [
      "eight",
      "Roztírání osmi prsty",
      "Наискось вверх",
      "Затем круги",
      "Сохраняй такое положение пальцев в обеих фазах. Сначала веди обе кисти наискось внутрь и вверх, затем кругами к тазобедренному суставу.",
    ],
  ],
  "dk-z/3": [
    [
      "rock",
      "Kolíbka",
      "Обхват над пяткой",
      "Покачивание к икре",
      "Обхвати ногу с двух сторон и сцепи пальцы в замок. Обе кисти движутся как одно целое: покачивай их по небольшому кругу, постепенно продвигаясь от пятки к икре вдоль ахиллова сухожилия.",
    ],
    [
      "ach",
      "Podpichování palci",
      "По обе стороны",
      "Дальше по голени",
      "После волнообразного разминания руки раздельны. Большие пальцы находятся по обе стороны сухожилия и постепенно перемещаются от пятки в сторону икры. Остальные пальцы поддерживают голень. Это не указание давить на сухожилие или заходить под него.",
    ],
  ],
  "dk-z/4": [
    [
      "twistCalf",
      "Krouživé hnětení · šroub / ohýnek",
      "Встречное вращение",
      "Смена направлений",
      "Одна кисть ближе к пятке, другая — выше по икре. Ладонь и пальцы каждой руки обхватывают мышцу. Дуги показывают поворот кистей вокруг оси голени. Меняй направление, сохраняя обхват. Не поворачивай саму ногу.",
    ],
    [
      "slalom",
      "Finské hnětení · slalom",
      "Большие пальцы рядом",
      "Вместе змейкой",
      "Остальные пальцы обхватывают икру с боков. Большие пальцы сближены и движутся из стороны в сторону по мере продвижения от щиколотки к колену. Внизу показан рисунок хода, а не граница участка.",
    ],
    [
      "spiral",
      "Finské hnětení · spirály",
      "Сближение",
      "Расхождение",
      "Вместо единой змейки — небольшие петли: большие пальцы сближаются и расходятся, пока обе кисти продвигаются вдоль мышцы.",
    ],
  ],
  "dk-z/7": [
    [
      "twistThigh",
      "Krouživé hnětení · šroub / ohýnek",
      "Встречное вращение",
      "Смена направлений",
      "Обхвати мышцу ладонями и пальцами обеих рук. Одна кисть ближе к колену, другая — к тазу. Вращай кисти в противоположные стороны и обратно, не поворачивая ногу в суставе.",
    ],
    [
      "slalomThigh",
      "Finské hnětení · slalom",
      "Выше колена",
      "К тазу",
      "Кисти охватывают бедро с двух сторон. Большие пальцы идут рядом по извилистой линии от области выше колена к тазу.",
    ],
    [
      "spiralThigh",
      "Finské hnětení · spirálky",
      "Пальцы рядом",
      "Короткие петли",
      "Вторая часть финского разминания. Опора по бокам сохраняется, большие пальцы расходятся и вновь сближаются. Сравни со змейкой выше.",
    ],
  ],
  "dk-p/3": [
    [
      "toes",
      "Nárt · palci",
      "У основания пальцев",
      "К голеностопу",
      "Обе кисти удерживают стопу с боков. Большие пальцы перемещаются по подъёму от основания пальцев стопы к голеностопу, затем возвращаются к началу следующего прохода.",
    ],
  ],
  "dk-p/6": [
    [
      "bend",
      "Pokrčené koleno",
      "Основание ладони",
      "Собранные пальцы",
      "Стопа стоит на столе, колено согнуто. Одна рука поддерживает голень, вторая меняет контакт с основания ладони на подушечки собранных пальцев. В конце голень опускают.",
    ],
  ],
  "dk-p/7": [
    [
      "opposite",
      "Protipohyb palci",
      "По бокам колена",
      "Встречный ход",
      "Нога уже выпрямлена. Большие пальцы обходят коленную чашечку с двух сторон во встречном движении. Не дави на саму чашечку.",
    ],
    [
      "fork",
      "Ohýnek vidlicí",
      "Кисть поперёк",
      "Короткий возврат",
      "После работы большими пальцами раскрой кисть. Большой палец отведён от остальных, кисть быстро меняет направление в районе колена.",
    ],
  ],
  "dk-p/9": [
    [
      "slalomFront",
      "Finské hnětení · slalom",
      "Кисти с двух сторон",
      "Проход к тазу",
      "На передней стороне бедра большие пальцы почти касаются друг друга и идут от области над коленом вверх по бедру.",
    ],
    [
      "spiralFront",
      "Finské hnětení · spirály",
      "Сближение",
      "Расхождение",
      "Во втором варианте каждый большой палец описывает свою небольшую петлю. Остальные пальцы остаются по бокам бедра.",
    ],
  ],
  "dk-p/11": [
    [
      "dough",
      "Zadělávání těsta",
      "Поддержка голени",
      "Вторая кисть у бедра",
      "Стопа на столе, колено согнуто. Одна рука поддерживает голень, другая движется у дальней стороны бедра. На схеме показана только расстановка рук, не способ удара.",
    ],
  ],
  "dk-p/12": [
    [
      "roll",
      "Rychlé válení",
      "Ладони по бокам",
      "Смена направления",
      "Пока колено ещё согнуто, обе ладони переходят на боковые поверхности бедра. Они быстро смещаются в противоположных направлениях, затем меняются ролями.",
    ],
  ],
};
// Разбор обеих фаз — один и тот же для экрана, увеличения и печати.
for (const key of Object.keys(waveGuides)) {
  const wave = [
    "knead",
    "Vlnovité hnětení",
    "Левая от себя, правая к себе",
    "Левая к себе, правая от себя",
    "Кисти работают одновременно. Волна возникает из-за смены направлений, а не потому, что руки скользят по волнистой линии.",
  ];
  demos[key] = [wave, ...(demos[key] || [])];
}
function phasePair(d) {
  if (d[0] === "scapula") return scapulaTriplet();
  return `<div class="pair${handsOnly.includes(d[0]) ? " hands" : ""}">${[0, 1].map((t) => `<div>${studyArt(d[0], t)}<span>${t + 1} · ${d[2 + t]}</span></div>`).join("")}</div>`;
}
function practice(key, paper = false) {
  if (key === "sije/3")
    return `<div class="practice"><div class="overline">Где менять контакт</div><div class="demo">${paper ? scapulaTriplet() : `<button class="zoom-pair" data-demo="sije/3" data-idx="0" aria-label="Три участка растирания">${scapulaTriplet()}<span>Увеличить ↗</span></button>`}</div></div>`;
  const ds = demos[key];
  if (!ds) return "";
  return `<div class="practice"><div class="overline">Как работают руки</div>${ds.map((d, i) => (d[0].startsWith("twist") ? twistStudy(key, i, d, paper) : d[0] === "rock" ? `<div class="demo cradle-demo">${paper ? `<div class="stamp"><strong>Kolíbka · Колыбелька</strong></div>${phasePair(d)}` : `${cradleStudy()}<button class="zoom-pair cradle-zoom" data-demo="${key}" data-idx="${i}">Сравнить два положения ↗</button>`}<p>${d[4]}</p></div>` : d[0] === "knead" ? `<div class="demo phase-review"><div class="stamp"><strong lang="cs">${d[1]}</strong></div>${paper ? phasePair(d) : `<button class="zoom-pair" data-demo="${key}" data-idx="${i}" aria-label="Сравнить две фазы волны">${phasePair(d)}<span>Сравнить фазы ↗</span></button>`}</div>` : `<div class="demo"><div class="stamp"><strong lang="cs">${d[1]}</strong></div>${paper ? phasePair(d) : `<button class="zoom-pair" data-demo="${key}" data-idx="${i}" aria-label="Увеличить схему ${d[1]}">${phasePair(d)}<span>Увеличить ↗</span></button>`}<p>${d[4]}</p></div>`)).join("")}<small>Цвета различают кисти. Схема не задаёт силу и темп.</small></div>`;
}
function studyModal(title, html) {
  const dialog = document.getElementById("study");
  dialog.innerHTML = `<form method="dialog"><h2>${title}</h2><button aria-label="Закрыть">×</button></form>${html}`;
  dialog.showModal();
  dialog.scrollTop = 0;
}
function showIndex() {
  studyModal(
    "Разборы движений",
    `<button class="source-switch" id="to-book">По учебнику · с. 19–46 →</button><p>Выбери приём, чтобы открыть схему. Слева указан номер этапа в комплексе.</p>` +
      lessons
        .filter((l) => demosFor(l))
        .map(
          (l) =>
            `<h3>${l[1]} · <span lang="cs">${l[2]}</span></h3>` +
            l[4]
              .map((s, i) =>
                (demos[l[0] + "/" + (i + 1)] || [])
                  .map(
                    (d, j) =>
                      `<a href="#${l[0]}/${i + 1}" data-scroll="${j}"><span class="step-ref">${num(i + 1)}</span><div><b lang="cs">${d[1]}</b><br>${s[1]}</div></a>`,
                  )
                  .join(""),
              )
              .join(""),
        )
        .join(""),
  );
}
function demosFor(l) {
  return Object.keys(demos).some((k) => k.startsWith(l[0] + "/"));
}
function openDemo(btn) {
  const [key, index] = btn.dataset.demo.split("/"),
    l = lessons.find((l) => l[0] === key),
    d = demos[btn.dataset.demo][btn.dataset.idx];
  studyModal(
    d[1],
    `<p>${l[1]} · ${d[0] === "knead" ? waveGuides[btn.dataset.demo][0] : l[4][index - 1][1]}</p><div class="large-pair">${phasePair(d)}</div><p>${d[4]}</p><small>${d[0] === "scapula" ? "Цвета и номера соответствуют трём участкам на схеме спины." : "Цвета различают кисти, а не силу давления. Схемы — для повторения после занятия."}</small>`,
  );
}
document.getElementById("show-study").onclick = showIndex;
document.getElementById("guide").addEventListener("click", (e) => {
  const b = e.target.closest("[data-demo]");
  if (b) openDemo(b);
});
let focusDemo = null;
function scrollToDemo() {
  if (focusDemo === null) return;
  const wave = document.querySelector("#guide .wave-box");
  if (document.querySelector("#guide .scapula"))
    document.querySelector("#guide .scapula").scrollIntoView({ block: "start" });
  else if (wave && focusDemo === 0) wave.scrollIntoView({ block: "start" });
  else document.querySelectorAll("#guide .demo")[focusDemo]?.scrollIntoView({ block: "center" });
  focusDemo = null;
}
document.getElementById("study").addEventListener("click", (e) => {
  const a = e.target.closest("a[data-scroll]");
  if (!a) return;
  e.preventDefault();
  document.getElementById("study").close();
  focusDemo = Number(a.dataset.scroll);
  if (location.hash === a.hash) scrollToDemo();
  else location.hash = a.hash;
});
