
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDFJzxesKN5tjLEszrNv2i6rDfRulPlxng",
    authDomain: "itu-connect-f3533.firebaseapp.com",
    projectId: "itu-connect-f3533",
    storageBucket: "itu-connect-f3533.firebasestorage.app",
    messagingSenderId: "1014731886779",
    appId: "1:1014731886779:web:d21be7871c3e207e50599e"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
