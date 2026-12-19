// Вид с тыла верхней кисти. Сначала нижняя кисть, затем верхняя:
// между пальцами верхней кисти видна нижняя.
function eightHands(detail = true, single = false) {
  const fingers = [
    [35, 154, 10],
    [53, 168, 4],
    [71, 178, 5],
    [89, 186, 2],
    [107, 187, 2],
    [125, 179, 1],
    [143, 169, -4],
    [161, 152, -6],
  ];
  const cues = fingers
    .map(([x, y, tilt], i) =>
      single && i % 2
        ? ""
        : `<g data-digit="${i % 2 ? "lower" : "upper"}" transform="translate(${x} ${y}) rotate(${tilt})"><path d="M-5 -6 Q-6 -14 -4 -16 Q0 -18 4 -16 Q6 -13 5 -6 Q0 -2 -5 -6Z" fill="${i % 2 ? "#d1f2e8" : "#ffdbc1"}"/><path d="M-5 -22 Q0 -24 5 -22M-3.7 -38 Q0 -40 3.7 -38M-2.5 -35 Q0 -36 2.5 -35"/></g>`,
    )
    .join("");
  return `<g class="${single ? "four-hand" : "eight-hands"}" stroke-linejoin="round" stroke-linecap="round" stroke-width="${detail ? 2 : 2.7}">
 ${
   single
     ? ""
     : `<g fill="#72c5ba" stroke="#185e57"><path d="M36 1L30 37Q12 58 6 96Q2 113 12 114Q19 116 25 101L34 79L44 97L44 158Q44 169 53 169Q62 169 62 158L66 103Q68 96 75 102L80 176Q80 187 89 187Q98 187 98 176L100 106Q101 99 107 104L116 169Q117 180 125 180Q135 180 134 168L132 102Q133 98 138 102L152 143Q153 155 162 153Q173 152 170 138L159 79Q156 57 131 32L124 1Z"/>
 <path d="M14 92Q20 92 23 97M8 107Q9 98 13 100L18 103L15 110Q10 112 8 107" fill="none" stroke-width="1.3"/></g>`
 }
 <g fill="#f6a474" stroke="#8e4624"><path d="M71 1L65 25Q30 44 29 82L26 142Q25 154 34 155Q44 156 45 144L57 100Q59 95 62 101L62 168Q62 179 71 179Q80 179 80 169L92 105Q94 99 97 105L98 177Q98 188 107 188Q116 188 116 177L124 102Q126 96 129 102L134 159Q135 170 144 170Q153 169 152 157L150 91Q150 82 154 83L168 108Q175 120 184 114Q190 109 185 96L171 59Q165 44 149 29L146 1Z"/>
 ${detail ? `<path d="M66 26Q99 33 143 28M46 78Q54 72 62 80M79 77Q90 72 97 80M114 79Q124 74 131 81M151 82Q154 70 148 59M169 95Q175 91 182 92M176 110L173 103Q174 99 181 99L184 107Q183 112 176 110" stroke-width="1.35" fill="none"/>` : ""}</g>
 ${detail ? `<g fill="none" stroke="#624e3b" stroke-opacity=".7" stroke-width="1.15">${cues}</g>` : ""}</g>`;
}
function eightView() {
  return `<svg class="eight-view" role="img" aria-label="Две кисти одна поверх другой. Четыре оранжевых и четыре бирюзовых пальца чередуются. Большие пальцы по бокам." viewBox="0 0 192 194">${eightHands()}</svg>`;
}
function eightPanel(paper) {
  const view = eightView();
  return `<div class="eight-panel">${paper ? view : `<button class="eight-zoom" aria-label="Увеличить постановку восьми пальцев">${view}<span>Увеличить ↗</span></button>`}<div><b>Одна кисть поверх другой</b><p>Пальцы верхней кисти лежат в промежутках между пальцами нижней. Все восемь работают вместе. Большие пальцы остаются по бокам.</p></div></div>`;
}
document.addEventListener("click", (e) => {
  if (e.target.closest("#guide .eight-zoom"))
    studyModal(
      "Восемь пальцев",
      `<div class="eight-large">${eightView()}<div class="eight-key"><b>Верхняя кисть</b><b>Нижняя кисть</b></div><p>Посмотри на кончики пальцев: цвета чередуются. Кисти движутся вместе, а не по очереди.</p></div>`,
    );
});
