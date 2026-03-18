import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { 
  getFirestore,
  collection,
  addDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCJ92KLRA7_gHI8io_giXQH2aUpKCkm9SY",
  authDomain: "trainingpage-a7ed0.firebaseapp.com",
  projectId: "trainingpage-a7ed0",
  storageBucket: "trainingpage-a7ed0.firebasestorage.app",
  messagingSenderId: "308836232213",
  appId: "1:308836232213:web:ab2ef64be466bf702ff21c",
  measurementId: "G-CQW9XHDY0L"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);


// PROGRAMMER
const programs = {
  upper: [
    { name: "Armbøjninger", sets: 3 },
    { name: "Smalle armbøjninger", sets: 2 },
    { name: "Pike push-up", sets: 2 },
    { name: "Dips", sets: 2 }
  ],
  lower: [
    { name: "Squats", sets: 3 },
    { name: "Lunges", sets: 3 },
    { name: "Bulgarian split squats", sets: 2 },
    { name: "Planke", sets: 3 },
    { name: "Leg raises", sets: 3 }
  ]
};

// DAG
const today = new Date();
const day = today.getDay();

let todaysProgram;
let type;
let dayName;

if ([0,1,3,5].includes(day)) {
  todaysProgram = programs.upper;
  type = "upper";
  dayName = "Overkrop 💪";
} else {
  todaysProgram = programs.lower;
  type = "lower";
  dayName = "Ben & Core 🦵";
}

document.getElementById("dayTitle").textContent = dayName;

// UI
const exerciseName = document.getElementById("exerciseName");
const setsContainer = document.getElementById("setsContainer");
const nextBtn = document.getElementById("nextBtn");
const progressText = document.getElementById("progress");
const progressFill = document.getElementById("progressFill");
const doneScreen = document.getElementById("doneScreen");
const exerciseBox = document.getElementById("exerciseBox");

let currentExercise = 0;

// DATA
let workoutData = {
  date: today.toISOString(),
  type: type,
  exercises: []
};

// RENDER
function renderExercise() {
  const ex = todaysProgram[currentExercise];

  exerciseName.textContent = ex.name;
  setsContainer.innerHTML = "";

  progressText.textContent = `${currentExercise + 1} / ${todaysProgram.length}`;
  progressFill.style.width =
    ((currentExercise + 1) / todaysProgram.length) * 100 + "%";

  if (currentExercise === todaysProgram.length - 1) {
    nextBtn.textContent = "Færdig";
  } else {
    nextBtn.textContent = "Næste";
  }

  for (let i = 1; i <= ex.sets; i++) {
    const input = document.createElement("input");
    input.placeholder = `Sæt ${i} - reps`;
    input.type = "number";
    setsContainer.appendChild(input);
  }
}

// CLICK
nextBtn.addEventListener("click", async () => {
  const inputs = setsContainer.querySelectorAll("input");

  let sets = [];
  let filled = true;

  inputs.forEach(input => {
    if (!input.value) filled = false;
    sets.push(Number(input.value));
  });

  if (!filled) {
    alert("Udfyld alle sæt 💪");
    return;
  }

  workoutData.exercises.push({
    name: todaysProgram[currentExercise].name,
    sets: sets
  });

  if (currentExercise === todaysProgram.length - 1) {

    try {
      await addDoc(collection(db, "sessions"), workoutData);
      console.log("🔥 GEMT I FIREBASE:", workoutData);
    } catch (err) {
      console.error("❌ Fejl ved gem:", err);
    }

    exerciseBox.classList.add("hidden");
    doneScreen.classList.remove("hidden");
    return;
  }

  currentExercise++;
  renderExercise();
});

// START
renderExercise();