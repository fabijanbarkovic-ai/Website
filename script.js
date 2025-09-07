let foodCount = 0; // števec za živila

function addFood() {
  foodCount++;
  const container = document.getElementById('foodContainer');

  const div = document.createElement('div');
  div.id = 'food' + foodCount;
  div.classList.add('food-item'); // dodamo class za CSS stil
  div.innerHTML = `
    <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center; margin-bottom:10px;">
      <input type="text" class="name" placeholder="Ime živila" style="flex:1;">
      <input type="number" class="kcal" placeholder="Kalorije/100g" style="width:120px;">
      <input type="number" class="protein" placeholder="Beljakovine/100g" style="width:120px;">
      <input type="number" class="carbs" placeholder="Ogljikovi hidrati/100g" style="width:120px;">
      <input type="number" class="fat" placeholder="Maščobe/100g" style="width:120px;">
      <input type="number" class="amount" placeholder="Količina (g)" style="width:120px;">
      <button type="button" onclick="removeFood('${div.id}')">Odstrani</button>
    </div>
  `;
  container.appendChild(div);
}

function removeFood(id) {
  const elem = document.getElementById(id);
  elem.remove();
}

function calculateNutrition() {
  const names = document.querySelectorAll('.name');
  const kcals = document.querySelectorAll('.kcal');
  const proteins = document.querySelectorAll('.protein');
  const carbs = document.querySelectorAll('.carbs');
  const fats = document.querySelectorAll('.fat');
  const amounts = document.querySelectorAll('.amount');

  let totalKcal = 0;
  let totalProtein = 0;
  let totalCarbs = 0;
  let totalFat = 0;

  for (let i = 0; i < names.length; i++) {
    if (names[i].value && amounts[i].value) {
      const factor = amounts[i].value / 100;
      totalKcal += kcals[i].value * factor;
      totalProtein += proteins[i].value * factor;
      totalCarbs += carbs[i].value * factor;
      totalFat += fats[i].value * factor;
    }
  }

  document.getElementById('results').innerHTML =
    `Kalorije: ${totalKcal.toFixed(0)} kcal<br>` +
    `Beljakovine: ${totalProtein.toFixed(1)} g<br>` +
    `Ogljikovi hidrati: ${totalCarbs.toFixed(1)} g<br>` +
    `Maščobe: ${totalFat.toFixed(1)} g`;
}

// dodamo eno začetno prazno živilo ob nalaganju strani
document.addEventListener('DOMContentLoaded', () => {
  addFood();
});
