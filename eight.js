// Вид с тыла верхней кисти: между её пальцами видна нижняя.
function eightView() {
  return `<img class="eight-view" src="${artSrc("eightGrip.svg")}" alt="Две кисти одна поверх другой. Четыре оранжевых и четыре бирюзовых пальца чередуются. Большие пальцы по бокам." width="192" height="194" />`;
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
