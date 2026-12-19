// Схемы наблюдаемых положений. Координаты условные, стрелки не кодируют силу или темп.
const studyArt = (() => {
  const path = (d, c = "") => `<path d="${d}" class="${c}"/>`;
  const group = (transform, content, cls = "") => `<g transform="${transform}" class="${cls}">${content}</g>`;
  const fill = (d, lines) => path(d, "body-shape") + path(lines, "crease");
  const ground = {
    back: fill(
      "M-5 32 Q44 44 96 22 Q151 0 171 45 L206 49 V94 L173 100 Q148 143 91 122 Q48 106 -5 116",
      "M-2 75 H164 M93 39 Q122 55 142 36 L148 58 M93 108 Q122 94 142 112 L148 90 M166 46 Q164 57 156 61 M166 99 Q164 90 156 88",
    ),
    neck: fill(
      "M14 148 L16 103 Q20 78 55 73 L76 60 Q82 48 80 -5 H131 Q127 51 134 60 L155 73 Q191 78 194 103 L196 148",
      "M105 58 V141 M72 65 Q80 86 94 95 M138 65 Q130 86 116 95 M39 90 Q63 88 76 108 M171 90 Q147 88 134 108",
    ),
    hip: fill(
      "M36 4 Q112 -3 171 21 Q206 65 178 105 Q146 135 99 120 L19 107 Q46 62 36 4Z",
      "M33 8 Q51 36 28 82 M113 124 Q166 111 152 71 M54 25 L91 22",
    ),
    leg: fill(
      "M-8 46 Q47 53 99 25 Q165 7 211 21 L211 123 Q159 132 94 117 Q46 99 -8 102",
      "M10 49 Q24 78 11 99 M76 51 Q124 30 175 44 M86 105 Q132 118 181 107",
    ),
    heel: fill(
      "M-10 14 Q48 -3 60 33 Q71 55 123 47 Q159 47 212 32 V126 Q160 109 112 106 L43 106 Q3 114 -10 106",
      "M28 26 Q10 57 44 65 Q63 70 124 65 M32 87 Q65 80 134 88 M45 105 L58 93",
    ),
    knee: fill(
      "M-5 37 Q42 42 65 30 Q90 20 121 32 L213 19 V125 L118 112 Q97 125 67 114 Q24 102 -6 105",
      "M93 43 Q124 49 111 87 L86 99 Q62 86 66 57 Z M57 49 Q38 71 56 94 M126 49 L165 40 M127 93 L171 104",
    ),
    bent: fill(
      "M-9 125 L45 41 Q68 3 104 35 L217 100 L215 153 L177 153 L83 82 Q76 77 72 90 L41 144 H-8Z",
      "M53 42 Q83 48 94 30 M83 83 Q86 70 99 63 M123 70 L197 118",
    ),
    foot: fill(
      "M205 42 L131 45 Q105 23 66 24 L29 22 C7 20 6 39 21 42 Q2 48 18 58 Q2 70 21 76 Q14 87 26 91 Q20 105 38 106 L75 113 Q108 119 133 101 L211 109",
      "M21 42 L47 42 M18 58 L43 58 M21 76 L44 74 M26 91 L41 89 M62 46 L116 63 M65 80 L120 79 M127 49 Q109 74 131 97",
    ),
  };
  const outlines = {
    open: [
      "M-15 74 L-13 26 Q-25 13 -28 4 L-37 -11 C-41 -20 -33 -24 -27 -17 L-18 -7 L-18 -41 Q-14 -51 -9 -43 L-8 -19 L-7 -51 Q-2 -59 2 -50 L3 -19 L4 -46 Q9 -54 13 -45 L13 -16 L15 -34 Q22 -40 23 -31 L22 0 Q21 13 15 25 L17 74",
      "M-17 -8 Q-11 -6 -10 4 M-12 28 L12 28 M-12 33 L9 33 M-15 -36 h4 M-4 -45 h4 M7 -40 h4 M17 -29 h4",
    ],
    fist: [
      "M-15 74 L-15 23 Q-26 7 -23 -16 Q-19 -28 -10 -23 Q-5 -33 3 -26 Q11 -31 15 -21 Q24 -21 24 -9 L23 8 Q22 19 15 24 L17 74",
      "M-22 -7 Q-16 -1 -10 -7 L-10 -22 M-10 -7 Q-4 -1 3 -8 V-25 M3 -8 Q9 -2 15 -9 V-21 M15 -9 Q19 -5 23 -9 M-23 4 Q-22 -4 -9 -3 L6 -3 Q9 5 -6 9 L-12 15 M-13 25 Q0 30 13 25",
    ],
    turned: [
      "M-15 78L-14 24Q-22 12 -22 -7L-21 -31Q-17 -41 -12 -33L-12 -42Q-8 -49 -3 -42L-2 -47Q4 -55 8 -46L9 -38Q16 -48 19 -38L18 -8Q22 -15 29 -16Q36 -11 28 -3L19 12L13 25L16 78",
      "M-12 -33L-12 -11M-3 -42L-3 -13M9 -38L9 -9M18 -8Q6 -2 9 13M-16 -4Q-6 2 5 1M-12 23H12",
    ],
    cup: [
      "M-15 74 L-13 25 Q-25 10 -22 -17 Q-20 -34 -12 -32 Q-5 -42 2 -36 Q10 -42 15 -31 Q22 -32 23 -15 Q22 9 14 25 L17 74",
      "M-12 -32 L-12 -17 M2 -36 V-18 M15 -31 L14 -16 M-17 -2 Q-5 -11 19 -6 M-13 26 L13 26",
    ],
  };
  outlines.forked = [
    outlines.open[0].replace(
      "Q-25 13 -28 4 L-37 -11 C-41 -20 -33 -24 -27 -17 L-18 -7",
      "Q-20 11 -27 10 L-50 6 C-60 3 -53 -6 -46 -5 L-26 -3 Q-18 -3 -18 -13",
    ),
    outlines.open[1],
  ];
  function hand(x, y, a, k = 0, kind = "open", z = 0.73, flip = k) {
    const [outline, detail] = outlines[kind];
    return group(
      `translate(${x} ${y}) rotate(${a}) scale(${flip ? -z : z} ${z})`,
      path(outline) + path(detail, "detail"),
      k ? "sea" : "clay",
    );
  }
  // Ладони обхватывают с двух сторон, большие пальцы видны сверху.
  function grip(x, y, spread = 0, shift = 0) {
    return [0, 1]
      .map((k) =>
        group(
          `translate(${x + (k ? shift : -shift)} ${y + (k ? spread : -spread)}) scale(1 ${k ? -1 : 1})`,
          path(
            "M-97 -26 L-38 -27 Q-5 -53 13 -38 L22 -29 Q28 -19 17 -18 L8 -21 L26 -12 C36 -7 30 2 22 0 L-8 -6 Q-27 0 -42 -5 L-97 4",
          ) + path("M7 -21 L-3 -22 M19 -32 L9 -29 M-40 -25 L-37 -7 M16 -12 Q23 -12 26 -5 L19 -5Z", "detail"),
          k ? "sea" : "clay",
        ),
      )
      .join("");
  }
  function lock(angle) {
    return group(
      `translate(115 76) rotate(${angle})`,
      group("", path("M-134 -14 L-45 -22 Q-15 -41 8 -22 L6 19 Q-20 29 -45 9 L-134 17Z"), "clay") +
        group("", path("M108 -14 L38 -21 Q14 -36 -4 -20 L-4 19 Q16 29 39 10 L108 18Z"), "sea") +
        Array.from({ length: 8 }, (_, i) =>
          group(
            `translate(0 ${-24 + i * 6.5}) scale(${i % 2 ? -1 : 1} 1)`,
            path("M-27 -2 Q-13 -7 14 -2 Q23 1 16 5 L-23 5") + path("M7 -1 l5 1", "detail"),
            i % 2 ? "sea" : "clay",
          ),
        ).join("") +
        group("", path("M-40 -16 Q-22 -38 0 -30 L13 -23 Q14 -16 4 -17 L-14 -20"), "clay"),
    );
  }
  const arrow = (x, y, angle, length) =>
    group(`translate(${x} ${y}) rotate(${angle})`, path(`M0 0H${length}m-7 -6 7 6 -7 6`, "pointer"));
  const wrap = (bg, art) =>
    `<svg viewBox="0 0 210 144" aria-hidden="true" class="sketch">${ground[bg]}${art}</svg>`;
  const p = hand,
    A = arrow;
  const torso = fill(
    "M76 -8V10Q75 17 48 19Q18 21 13 43L4 79L28 86L42 58Q43 80 52 106L47 153H163L158 106Q167 80 168 58L182 86L206 79L197 43Q192 21 162 19Q135 17 134 10V-8",
    "M105 32V86M52 30Q78 27 98 37M158 30Q132 27 112 37M49 85Q74 92 101 81M161 85Q136 92 109 81M100 42H110",
  );
  const belly = fill(
    "M35 -8Q53 63 30 123L32 155H178L180 123Q157 63 175 -8",
    "M38 3Q62 34 105 12Q148 34 172 3M33 122Q105 108 177 122M101 65Q105 73 109 65",
  );
  const palm = fill(
    "M74 155L77 123C73 105 67 103 66 78L65 42Q70 30 78 39L80 63L80 20Q86 8 93 19L95 56L96 10Q103 -1 110 10L111 55L113 17Q119 6 126 17L127 79L142 61Q154 55 156 68L140 92Q138 106 122 121L125 155Z",
    "M79 124Q102 129 121 123M126 78L119 87",
  );
  const arm = fill(
    "M-5 47Q20 40 47 52C92 48 141 21 183 37Q206 44 218 41V109Q191 106 168 113Q134 122 47 94L-5 107",
    "M42 53Q48 74 42 94M48 56Q54 75 48 92M174 50Q155 67 173 98",
  );
  const line = (d) => path(d, "pointer"),
    spot = (x, y, rx, ry = rx, a = 0) =>
      `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${x} ${y})" fill="#127269" stroke="#09483e" stroke-width="1.3" fill-opacity=".72"/>`;
  const pads = (t) =>
    [0, 1]
      .slice(0, t ? 2 : 1)
      .map((i) =>
        group(
          `translate(${t ? 69 + 72 * i : 105} 78) scale(${i ? -1 : 1} 1)`,
          p(0, 0, 0, 0, "open", 1, false) +
            [
              [-14, -40],
              [-3, -48],
              [8, -43],
              [19, -31],
            ]
              .map(([x, y]) => spot(x, y, 4))
              .join(""),
          i ? "second-hand" : "",
        ),
      )
      .join("");
  Object.assign(ground, { torso, belly, palm, arm, blank: "" });
  const books = {
    chestPath: (t) =>
      wrap(
        "torso",
        t
          ? line("M71 115Q94 115 97 92V47l-6 8m6 -8 6 8M139 115Q116 115 113 92V47l-6 8m6 -8 6 8")
          : line("M75 39Q49 36 53 71L62 106l-8 -6m8 6 4 -9M135 39Q161 36 157 71L148 106l8 -6m-8 6 -4 -9"),
      ),
    bellyTurn: (t) =>
      wrap(
        "belly",
        p(76, 71, 180, 0, t ? "open" : "turned", 0.71, false) +
          p(134, 71, 180, 1, t ? "open" : "turned", 0.71, true),
      ),
    bellyLoop: (t) =>
      wrap(
        "belly",
        t
          ? line(
              "M62 80C35 48 71 45 68 60S42 54 69 36S91 59 79 46S106 20 113 33S90 48 100 32S145 39 138 52S118 37 135 40S163 76 147 77S139 55 149 69Q155 84 134 97l4 -10m-4 10 11 1",
            )
          : line("M89 58a16 16 0 1 1 -17 -15l-7 -6m7 6 -7 6"),
      ),
    bellyPalm: (t) =>
      wrap(
        "belly",
        p(107, 70, 65, 0, t ? "open" : "forked", 1.04) +
          (t ? spot(107, 70, 16, 19, 70) : line("M93 34Q91 54 112 43")),
      ),
    loopsBack: (t) =>
      wrap(
        "back",
        group(
          `translate(25 ${t ? 97 : 50})`,
          line(
            "M0 4C12 -20 37 -5 23 5S10 -13 38 -7S45 16 39 5S53 -15 69 -6S72 13 65 5S76 -14 94 -6S98 13 91 5S107 -15 121 0l-9 1m9 -1 -1 -9",
          ),
        ),
      ),
    metatarsal: (t) =>
      wrap("foot", [43, 59, 77].map((y, i) => (t ? A(52, y, 12 - i * 8, 59) : spot(53, y, 3.4))).join("")),
    handGaps: (t) =>
      wrap(
        "palm",
        t
          ? line("M82 73L89 104M95 68L99 103M110 67L109 104")
          : path("M74 71L84 105M89 67L95 108M103 66V108M119 65L115 106", "crease") +
              [74, 89, 103, 119].map((x) => spot(x, 68, 3)).join(""),
      ),
    handPads: (t) =>
      wrap(
        "palm",
        path("M121 78Q100 86 102 117M74 79Q89 89 89 113", "crease") +
          (t ? spot(80, 95, 8, 20, -16) : spot(120, 99, 12, 22, 35)),
      ),
    armPass: (t) =>
      wrap("arm", t ? A(53, 75, 0, 109) : p(52, 64, 165, 1, "open", 0.67) + p(139, 83, -14, 0, "open", 0.72)),
    contacts: (t) => wrap("blank", pads(t)),
    contactsHeel: (t) =>
      wrap(
        "blank",
        t
          ? group(
              "translate(105 91)",
              path(
                "M-15 58L-15 18Q-37 -9 -25 -36L-15 -56Q-8 -65 -5 -59Q1 -71 6 -61Q14 -64 17 -53Q33 -20 14 20L16 58",
              ) +
                path("M-6 -59L-10 -32M6 -61L4 -31M16 -54L15 -32M-25 -30Q-15 -22 -10 -5", "detail") +
                [-13, -3, 6, 15].map((x, i) => spot(x, [-53, -59, -57, -50][i], 4)).join(""),
              "clay",
            )
          : p(104, 74, 0, 0, "open", 1.1) + spot(106, 91, 15, 8),
      ),
  };
  return {
    ...books,
    slide: (t) =>
      wrap(
        "back",
        p(t ? 146 : 62, 49, -90, 0, "open", 0.65) +
          p(t ? 146 : 62, 98, -90, 1, "open", 0.65) +
          A(t ? 115 : 60, 16, t ? 0 : 180, 35),
      ),
    dors: (t) =>
      wrap(
        "back",
        t
          ? p(128, 36, 111, 1, "open", 0.62) + p(108, 106, 86, 0, "open", 0.62) + A(88, 12, 180, 50)
          : p(91, 39, 100, 1, "cup", 0.73) + p(100, 109, 75, 0, "cup", 0.73) + A(125, 10, 0, 44),
      ),
    knead: (t) => waveFrame(t),
    iron: (t) =>
      wrap(
        "back",
        t
          ? p(122, 40, 118, 0, "open", 0.74) + A(112, 59, 180, 66)
          : p(76, 46, 135, 0, "fist", 0.88) + A(105, 54, 0, 51),
      ),
    sweep: (t) =>
      wrap(
        "back",
        p(79, t ? 41 : 87, 154, 0, "open", t ? 0.51 : 0.68) +
          p(140, t ? 86 : 38, -157, 1, "open", t ? 0.68 : 0.51) +
          A(t ? 155 : 61, 69, 90, 30),
      ),
    pressHip: (t) =>
      wrap(
        "hip",
        p(84, 55, 110, 0, "fist", 0.94) +
          p(136, 81, -52, 1, "fist", 0.94) +
          A(t ? 166 : 56, t ? 44 : 21, 90, 22),
      ),
    eight: (t) =>
      wrap(
        "hip",
        p(t ? 126 : 75, t ? 63 : 92, 130, 0, "open", 0.68) +
          p(t ? 146 : 95, t ? 48 : 77, 130, 1, "open", 0.68, 0) +
          (t ? path("M152 89a18 18 0 1 0 23 -19l3 9m-3 -9 10 -2", "pointer") : A(105, 105, -38, 49)),
      ),
    rock: (t) => wrap("heel", lock(t ? 11 : -11)),
    ach: (t) => wrap("heel", grip(t ? 129 : 87, 77, 6, 4) + A(84, 134, 0, 53)),
    round: (t) =>
      wrap(
        "leg",
        p(82, t ? 55 : 91, 165, 0, "open", 0.77) +
          p(132, t ? 91 : 55, 3, 1, "open", 0.77) +
          A(47, 70, t ? -90 : 90, 25) +
          A(169, 71, t ? 90 : -90, 25),
      ),
    slalom: (t) =>
      wrap(
        "leg",
        grip(t ? 140 : 79, t ? 64 : 80, 1) +
          path("M43 127 q15 -13 30 0 t30 0 t30 0 t30 0 l-2 8 m2 -8 -8 -3", "pointer"),
      ),
    spiral: (t) =>
      wrap(
        "leg",
        grip(t ? 137 : 93, 75, t ? 13 : 1) +
          path(
            "M71 127c-10 -12 -19 10 -1 9c24 -2 6 -26 -12 -13 M135 127c-10 -12 -19 10 -1 9c24 -2 6 -26 -12 -13",
            "pointer",
          ),
      ),
    toes: (t) => wrap("foot", grip(t ? 110 : 57, 68, 2, 4)),
    bend: (t) =>
      wrap("bent", p(43, 97, 52, 1, "open", 0.55) + p(t ? 79 : 66, t ? 40 : 27, 112, 0, "open", 0.59)),
    opposite: (t) => wrap("knee", grip(77, 71, 18, t ? 13 : -13)),
    fork: (t) => wrap("knee", p(t ? 101 : 133, 71, 90, 0, "open", 0.87, 1) + A(93, 119, t ? 180 : 0, 45)),
    dough: (t) =>
      wrap("bent", p(55, 108, 46, 1, "open", 0.64) + p(t ? 146 : 165, t ? 68 : 28, 110, 0, "open", 0.62)),
    roll: (t) =>
      wrap(
        "bent",
        p(t ? 140 : 86, t ? 50 : 24, 129, 1, "open", 0.65) +
          p(t ? 98 : 151, t ? 73 : 104, 124, 0, "open", 0.73) +
          A(161, 32, t ? 29 : 209, 31) +
          A(133, 122, t ? 209 : 29, 31),
      ),
  };
})();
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
      "Две кисти идут рядом. Четыре пальца одной и четыре другой работают как единая широкая полоса. После косого прохода следуют круги к наружной стороне бедра.",
    ],
  ],
  "dk-z/3": [
    [
      "rock",
      "Kolíbka",
      "Пальцы переплетены",
      "Перекат вместе",
      "Переплети пальцы обеих рук над участком у пятки. Кисти слегка покачиваются как одно целое, не размыкая пальцев. Слева на рисунке пятка, справа голень.",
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
      "round",
      "Krouživé hnětení",
      "Кисти смещены",
      "Обратная фаза",
      "Кисти лежат поперёк икры, одна чуть ближе к пятке. Встречное движение повторяется: одна рука идёт от себя, вторая к себе. Далее обе меняют направление.",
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
      "slalom",
      "Finské hnětení · slalom",
      "Выше колена",
      "К тазу",
      "Кисти охватывают бедро с двух сторон. Большие пальцы идут рядом по извилистой линии от области выше колена к тазу.",
    ],
    [
      "spiral",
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
      "slalom",
      "Finské hnětení · slalom",
      "Кисти с двух сторон",
      "Проход к тазу",
      "На передней стороне бедра большие пальцы почти касаются друг друга и идут от области над коленом вверх по бедру.",
    ],
    [
      "spiral",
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
  return `<div class="pair">${[0, 1].map((t) => `<div>${studyArt[d[0]](t)}<span>${t + 1} · ${d[2 + t]}</span></div>`).join("")}</div>`;
}
function practice(key, paper = false) {
  if (key === "sije/3")
    return `<div class="practice"><div class="overline">Где менять контакт</div><div class="demo">${paper ? scapulaTriplet() : `<button class="zoom-pair" data-demo="sije/3" data-idx="0" aria-label="Три участка растирания">${scapulaTriplet()}<span>Увеличить ↗</span></button>`}</div></div>`;
  const ds = demos[key];
  if (!ds) return "";
  return `<div class="practice"><div class="overline">Как работают руки</div>${ds.map((d, i) => (d[0] === "knead" ? `<div class="demo phase-review"><div class="stamp"><strong lang="cs">${d[1]}</strong></div>${paper ? phasePair(d) : `<button class="zoom-pair" data-demo="${key}" data-idx="${i}" aria-label="Сравнить две фазы волны">${phasePair(d)}<span>Сравнить фазы ↗</span></button>`}</div>` : `<div class="demo"><div class="stamp"><strong lang="cs">${d[1]}</strong></div>${paper ? phasePair(d) : `<button class="zoom-pair" data-demo="${key}" data-idx="${i}" aria-label="Увеличить схему ${d[1]}">${phasePair(d)}<span>Увеличить ↗</span></button>`}<p>${d[4]}</p></div>`)).join("")}<small>Цвета различают кисти. Схема не задаёт силу и темп.</small></div>`;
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
