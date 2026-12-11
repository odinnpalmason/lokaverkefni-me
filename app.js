function showDay(day) {
  document.querySelectorAll('.day')
    .forEach(d => d.classList.remove('active'));

  document.querySelectorAll('.tab')
    .forEach(t => t.classList.remove('active'));

  document.getElementById('day' + day)
    .classList.add('active');

  document.querySelectorAll('.tab')[day - 1]
    .classList.add('active');
}

document.getElementById('day1').innerHTML = `
<div class="exercise">
  <h2>A1 - Rúlla undir il</h2>
  <p class="reps">30 sek • 3 sett</p>

  <div class="weights">
    <label>Sett 1 (kg)</label>
    <input type="number">

    <label>Sett 2 (kg)</label>
    <input type="number">

    <label>Sett 3 (kg)</label>
    <input type="number">
  </div>

  <button class="done-btn">
    Klárað ✅
  </button>
</div>
`;

showDay(1);
