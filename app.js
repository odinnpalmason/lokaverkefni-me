function showDay(day){

    document.querySelectorAll('.day')
    .forEach(d => d.classList.remove('active'));

    document.querySelectorAll('.tab')
    .forEach(t => t.classList.remove('active'));

    document
    .getElementById('day' + day)
    .classList.add('active');

    document
    .querySelectorAll('.tab')[day - 1]
    .classList.add('active');
}

const exercises = {

1: [
["A1","Rúlla undir il","30 sek","3"],
["A2","Jafnvægisbelgur","30 sek","3"],
["A3","Mjaðmalyfta","10 endurtekningar","3"]
],

2: [
["A1","Mjaðmaliðkun","20 endurtekningar","3"],
["A2","Planki","30 sek","3"],
["A3","Ein löpp hæll í gólf","10 endurtekningar","3"]
],

3: [
["A1","Hamstring liðkun","20 endurtekningar","3"],
["A2","Hip Flexor Rock","20 endurtekningar","3"],
["A3","Bicep Curl á einni löpp","10 endurtekningar","3"]
]

};

let totalExercises = 0;
let completedExercises = 0;

function createExercise(id,name,reps,sets){

return `
<div class="exercise">

<h2>${id} - ${name}</h2>

<p class="reps">
${reps} • ${sets} sett
</p>

<div class="weights">

<label>Sett 1 (kg)</label>
<input
type="number"
data-key="${id}_set1">

<label>Sett 2 (kg)</label>
<input
type="number"
data-key="${id}_set2">


