import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  doc,
  getDoc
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

// 🔽 RESTEN ER DIN OPRINDELIGE KODE

const weekEl = document.getElementById("week");
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {
  window.location.href = "training.html";
});

async function renderWeek() {
  const snapshot = await getDocs(collection(db, "sessions"));

  const sessions = [];
  snapshot.forEach(doc => sessions.push(doc.data()));

  const today = new Date();
  const todayIndex = today.getDay();

  const days = ["Søn", "Man", "Tir", "Ons", "Tor", "Fre", "Lør"];

  weekEl.innerHTML = "";

  for (let i = 0; i < 7; i++) {
    const dayDiv = document.createElement("div");
    dayDiv.className = "day";

    const circle = document.createElement("div");
    circle.className = "circle";

    const date = new Date();
    date.setDate(today.getDate() - todayIndex + i);

    const hasWorkout = sessions.some(s => {
      return new Date(s.date).toDateString() === date.toDateString();
    });

    if (i < todayIndex) {
      if (hasWorkout) {
        circle.textContent = "✔";
        circle.classList.add("done");
      } else {
        circle.textContent = "✖";
        circle.classList.add("missed");
      }
    } else if (i === todayIndex) {
      circle.classList.add("today");

      if (hasWorkout) {
        circle.textContent = "✔";
        circle.classList.add("done");
      } else {
        circle.textContent = "•";
      }
    }

    const label = document.createElement("div");
    label.textContent = days[i];

    dayDiv.appendChild(circle);
    dayDiv.appendChild(label);
    weekEl.appendChild(dayDiv);
  }
}

async function loadStreak() {
  const ref = doc(db, "stats", "streak");
  const snap = await getDoc(ref);

  if (snap.exists()) {
    document.getElementById("streak").textContent = snap.data().count;
  }
}

renderWeek();
loadStreak();