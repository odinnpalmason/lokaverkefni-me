const day1Exercises = [
["A1","Rúlla undir il","30 sek","3","xdWWKVLjBX4"],
["A2","Jafnvægisbelgur","30 sek","3","HF_e-P-i9mQ"],
["A3","Mjaðma liffta","10","3","k4MwT1xTHMo"],
["B1","Brjóst pressa","10","3","nrwcQcbF9bg"],
["B2","Axla pressa","10","3","NXyCfejJPRk"],
["B3","Tricep extension með hand lóð","10","3","SFgtxZMlHV8"],
["C1","Framstig","5 á löpp","3","1w1bDExCows"],
["C2","Bóndaganga","20 skref","3","_iKrmRWXFHs"],
["C3","Nára teygja","10","3","32OcK7gGXA4"]
];

let html = "";

day1Exercises.forEach(ex => {

html += `
<div class="exercise">

<h2>${ex[0]} - ${ex[1]}</h2>

<p class="reps">
${ex[2]} • ${ex[3]} sett
</p>

<iframe
width="100%"
height="315"
src="https://www.youtube.com/embed/${ex[4]}"
frameborder="0"
allowfullscreen>
</iframe>

<br><br>

<input
type="number"
placeholder="Sett 1 kg">

<br><br>

<input
type="number"
placeholder="Sett 2 kg">

<br><br>

<input
type="number"
placeholder="Sett 3 kg">

<br><br>

<button class="done-btn">
Klárað ✅
</button>

</div>
`;

});

document.getElementById("day1").innerHTML = html;
