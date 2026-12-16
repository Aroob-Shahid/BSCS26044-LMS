
import { auth } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

// Dashboard elements
const welcomeMessage = document.getElementById("welcomeMessage");
const studentAvatar = document.getElementById("studentAvatar");
const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const logoutButton = document.getElementById("logoutButton");

// Check login status
onAuthStateChanged(auth, function(user) {

    if (user) {

        const name = user.displayName || "Student";

        if (welcomeMessage) {
            welcomeMessage.textContent = "Welcome Back, " + name + "!";
        }

        if (studentAvatar) {
            studentAvatar.textContent = name.charAt(0).toUpperCase();
        }

        if (profileName) {
            profileName.textContent = name;
        }

        if (profileEmail) {
            profileEmail.textContent = user.email || "Not available";
        }

    } else {

        window.location.replace("login.html");

    }

});

// Logout functionality
if (logoutButton) {

    logoutButton.addEventListener("click", async function() {

        try {

            await signOut(auth);
            window.location.href = "login.html";

        } catch (error) {

            alert("Logout failed: " + error.message);

        }

    });

}
