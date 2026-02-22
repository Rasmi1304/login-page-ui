import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.2/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAu4tJp77Sg5VHmHF1PZP5eD2cSYXUi-dw",
  authDomain: "sign-in-7f923.firebaseapp.com",
  projectId: "sign-in-7f923",
  appId: "1:710782202562:web:ca66a66eece6964853c15b"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

document.getElementById("submit").addEventListener("click", (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("Account created successfully");
      window.location.href = "/index.html";
    })
    .catch(err => alert(err.message));
});
