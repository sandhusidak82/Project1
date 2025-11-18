// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.11.1/firebase-auth.js";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyC9P2BhjL0dCOQ0ElDjiEjs5mMn5DHXars",
    authDomain: "ngo1-f9a6e.firebaseapp.com",
    projectId: "ngo1-f9a6e",
    storageBucket: "ngo1-f9a6e.appspot.com",
    messagingSenderId: "309726258338",
    appId: "1:309726258338:web:57ae10fa3641ad709763fb",
    measurementId: "G-K6GFYNZPF7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const submit = document.getElementById('submitl');
const errorContainer = document.createElement("div");
errorContainer.id = "error-messages";
errorContainer.style.color = "red";
errorContainer.style.marginTop = "10px";
errorContainer.style.zIndex = '9999';

document.querySelector(".sign-in-htm").appendChild(errorContainer);

submit.addEventListener("click", function (event) {
    event.preventDefault();

    const email = document.getElementById('emaill').value.trim();
    const password = document.getElementById('passl').value.trim();
    const errorMessages = [];

    // Clear previous errors
    errorContainer.innerHTML = "";

    // Form validation
    if (!email || !validateEmail(email)) {
        errorMessages.push("Please enter a valid email.");
    }

    if (!password) {
        errorMessages.push("Password cannot be empty.");
    }

    // Display errors if any
    if (errorMessages.length > 0) {
        errorMessages.forEach(message => {
            const errorElement = document.createElement("p");
            errorElement.textContent = message;
            errorContainer.appendChild(errorElement);
        });
        return;
    }

    // Firebase Sign In
    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // Signed in
            const user = userCredential.user;
            errorContainer.innerHTML = "<p style='color: green;'>Sign In Successful!</p>";
            setTimeout(() => {
                window.location.href = 'indexlogout.html';
            }, 1000);
            localStorage.setItem('signin', true);
        })
        .catch((error) => {
            const errorMessage = error.message;
            errorContainer.innerHTML = `<p>${errorMessage}</p>`;
        });
});

// Helper function to validate email
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}
