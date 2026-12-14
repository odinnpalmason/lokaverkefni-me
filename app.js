const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbx2G7fmyZ_AkQRJtbF5u-su53K7RCzwydJtyOxv0V-GdDuoRBMaVxveDbVW32twVK3P1Q/exec";
function showDay(day){

  document.getElementById("day1").style.display = "none";
  document.getElementById("day2").style.display = "none";
  document.getElementById("day3").style.display = "none";

  document.getElementById("day" + day).style.display = "block";

  document.querySelectorAll(".tab")
    .forEach(tab => tab.classList.remove("active"));

  document.querySelectorAll(".tab")[day - 1]
    .classList.add("active");
}
function createExercise(ex){

return `
<div class="exercise">

<h2>${ex.id} - ${ex.name}</h2>

<p class="reps">
${ex.reps} • ${ex.sets} sett
</p>

<iframe
width="100%"
height="315"
src="https://www.youtube.com/embed/${ex.video}"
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
}

const days = {

1:[
{id:"A1",name:"Rúlla undir il",reps:"30 sek",sets:"3",video:"xdWWKVLjBX4"},
{id:"A2",name:"Jafnvægisbelgur",reps:"30 sek",sets:"3",video:"HF_e-P-i9mQ"},
{id:"A3",name:"Mjaðma liffta",reps:"10",sets:"3",video:"k4MwT1xTHMo"},
{id:"B1",name:"Brjóst pressa",reps:"10",sets:"3",video:"nrwcQcbF9bg"},
{id:"B2",name:"Axla pressa",reps:"10",sets:"3",video:"NXyCfejJPRk"},
{id:"B3",name:"Tricep extension með hand lóð",reps:"10",sets:"3",video:"SFgtxZMlHV8"},
{id:"C1",name:"Framstig",reps:"5 á löpp",sets:"3",video:"1w1bDExCows"},
{id:"C2",name:"Bóndaganga",reps:"20 skref",sets:"3",video:"_iKrmRWXFHs"},
{id:"C3",name:"Nára teygja",reps:"10",sets:"3",video:"32OcK7gGXA4"}
],

2:[
{id:"A1",name:"Mjaðmaliðkun",reps:"20",sets:"3",video:"td1R7CWb2OY"},
{id:"A2",name:"Planki",reps:"30 sek",sets:"3",video:"uuWxRVSI5Ps"},
{id:"A3",name:"Ein löpp hæll í gólf",reps:"10",sets:"3",video:"TGVROsZSBP0"},
{id:"B1",name:"Lat pull down",reps:"10",sets:"3",video:"HAOFz3o-dSY"},
{id:"B2",name:"Bak æfingar",reps:"10",sets:"3",video:"Hf8jfvxIQuo"},
{id:"B3",name:"Stretch band isometric",reps:"10 sek",sets:"3",video:"apQSGjesZcM"},
{id:"C1",name:"Hnébeygja",reps:"10",sets:"3",video:"kMx_BBWId7c"},
{id:"C2",name:"Axlaflug",reps:"10",sets:"3",video:"zxAaEAlGtLo"},
{id:"C3",name:"Tricep extension með kapal",reps:"10",sets:"3",video:"vCo5Q6J3-Lw"}
],

3:[
{id:"A1",name:"Hamstring liðkun",reps:"20",sets:"3",video:"VpqqNv9Bbsk"},
{id:"A2",name:"Hip flexor rock",reps:"20",sets:"3",video:"52DFWyxrvlM"},
{id:"A3",name:"Bicep curl á einni löpp",reps:"10",sets:"3",video:"v6XQn2Um-Hc"},
{id:"B1",name:"Kálfa æfingar",reps:"10",sets:"3",video:"mKqeFxBqKK0"},
{id:"B2",name:"Fluga",reps:"10",sets:"3",video:"2Ra-UldUnko"},
{id:"B3",name:"Palla stig",reps:"10",sets:"3",video:"0Gj-qDHibTg"},
{id:"C1",name:"Hanga",reps:"20 sek",sets:"3",video:"BGfBYbOS2Qw"},
{id:"C2",name:"Leg extension",reps:"10",sets:"3",video:"SvGteuRubCc"},
{id:"C3",name:"Hliðar planki",reps:"20 sek",sets:"3",video:"LQtP7ME89Ks"}
]

};

function renderDay(dayNumber){

let html = "";

days[dayNumber].forEach(ex => {
html += createExercise(ex);
});

document.getElementById(
"day" + dayNumber
).innerHTML = html;

}

function showDay(day){

document
.querySelectorAll(".day")
.forEach(d =>
d.classList.remove("active")
);

document
.querySelectorAll(".tab")
.forEach(t =>
t.classList.remove("active")
);

document
.getElementById(
"day" + day
)
.classList.add("active");

document
.querySelectorAll(".tab")[day-1]
.classList.add("active");

}

renderDay(1);
renderDay(2);
renderDay(3);

showDay(1);
showDay(1);
function initializeStorage() {

  document.querySelectorAll("input").forEach((input, index) => {

    const key = "weight_" + index;

    input.value =
      localStorage.getItem(key) || "";

    input.addEventListener("input", () => {

      localStorage.setItem(
        key,
        input.value
      );

    });

  });

  document.querySelectorAll(".done-btn").forEach((btn, index) => {

    const key = "done_" + index;

    if (localStorage.getItem(key) === "true") {

      btn.classList.add("done");
      btn.textContent = "Klárað ✅";

    }

    btn.addEventListener("click", () => {

      btn.classList.toggle("done");

      const isDone =
        btn.classList.contains("done");

      localStorage.setItem(
        key,
        isDone
      );

      btn.textContent =
        isDone
          ? "Klárað ✅"
          : "Klára æfingu";

      updateProgress();

    });

  });

  updateProgress();
}

function updateProgress() {

  const total =
    document.querySelectorAll(".done-btn")
    .length;

  const done =
    document.querySelectorAll(".done")
    .length;

  const percent =
    Math.round(
      (done / total) * 100
    );

  const bar =
    document.getElementById(
      "progressBar"
    );

  if (bar) {

    bar.style.width =
      percent + "%";

    bar.textContent =
      percent + "%";

  }

}

resetWeeklyProgress();
initializeStorage();
function sendWorkoutToGoogle(day, exercise, weights, completed) {
  const data = {
    day: day,
    exercise: exercise,
    set1: weights[0] ?? "",
    set2: weights[1] ?? "",
    set3: weights[2] ?? "",
    completed: completed
  };

  return fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "text/plain"
    },
    body: JSON.stringify(data)
  });
}


function sendExerciseToSheets(button) {
  const card = button.closest(".exercise");
  if (!card) return;

  const dayElement = card.closest(".day");
  const day = dayElement ? dayElement.id : "";

  const exercise = card.querySelector("h2")?.textContent.trim() || "";
  const inputs = card.querySelectorAll('input[type="number"]');

  const weights = Array.from(inputs).map(input => input.value);

  const data = {
    day: day,
    exercise: exercise,
    set1: weights[0] || "",
    set2: weights[1] || "",
    set3: weights[2] || "",
    completed: true
  };

  return fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "text/plain"
    },
    body: JSON.stringify(data)
  });
}
document.querySelectorAll(".done-btn").forEach(button => {
  button.addEventListener("click", function () {
    if (this.dataset.sent === "true") return;

    this.dataset.sent = "true";

    sendExerciseToSheets(this).catch(error => {
      this.dataset.sent = "false";
      console.error("Sending mistókst:", error);
    });
  });
});
// VIKULEG ENDURSTILLING FRAMVINDU

function getWeekKey() {
  // Notum íslenskan tíma.
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Atlantic/Reykjavik",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());

  const values = Object.fromEntries(
    parts.map(part => [part.type, part.value])
  );

  const date = new Date(Date.UTC(
    Number(values.year),
    Number(values.month) - 1,
    Number(values.day)
  ));

  // Finna mánudag núverandi viku.
  const weekday = date.getUTCDay();
  const daysSinceMonday = (weekday + 6) % 7;

  date.setUTC
