import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCJ92KLRA7_gHI8io_giXQH2aUpKCkm9SY",
  authDomain: "trainingpage-a7ed0.firebaseapp.com",
  projectId: "trainingpage-a7ed0",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const historyList = document.getElementById("historyList");

// 🔥 HENT DATA
async function loadHistory() {
  const snapshot = await getDocs(collection(db, "sessions"));

  let sessions = [];
  snapshot.forEach(doc => sessions.push(doc.data()));

  // sortér nyeste først
  sessions.sort((a, b) => new Date(b.date) - new Date(a.date));

  render(sessions);
}

// 🔥 VIS LISTE
function render(sessions) {
  historyList.innerHTML = "";

  sessions.forEach(session => {
    const div = document.createElement("div");
    div.classList.add("card");

    const date = new Date(session.date).toLocaleDateString("da-DK");

    div.innerHTML = `
      <strong>${date}</strong><br>
      ${session.type === "upper" ? "Overkrop" : "Ben & Core"}
    `;

    div.onclick = () => openModal(session);

    historyList.appendChild(div);
  });
}

// 🔥 MODAL
window.openModal = function(session) {
  const modal = document.getElementById("modal");
  const body = document.getElementById("modalBody");
  const title = document.getElementById("modalTitle");

  title.textContent = new Date(session.date).toLocaleDateString("da-DK");

  body.innerHTML = "";

  session.exercises.forEach(ex => {
    const div = document.createElement("div");
    div.classList.add("exercise");

    div.innerHTML = `
      <strong>${ex.name}</strong><br>
      ${ex.sets.map((s, i) => `Sæt ${i+1}: ${s}`).join("<br>")}
    `;

    body.appendChild(div);
  });

  modal.classList.remove("hidden");
}

// 🔥 LUK MODAL
window.closeModal = function() {
  document.getElementById("modal").classList.add("hidden");
}

// START
loadHistory();
document.getElementById("modal").addEventListener("click", (e) => {
    if (e.target.id === "modal") {
      closeModal();
    }
  });