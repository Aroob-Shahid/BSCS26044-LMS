
import { auth, db } from "./firebase.js";

import {
    collection,
    addDoc,
    getDocs,
    query,
    where,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const showFormBtn = document.getElementById("showFormBtn");
const cancelFormBtn = document.getElementById("cancelFormBtn");
const courseFormSection = document.getElementById("courseFormSection");
const addCourseForm = document.getElementById("addCourseForm");
const courseList = document.getElementById("courseList");

const defaultCourses = [
    {
        name: "Programming Fundamentals",
        code: "CS101",
        instructor: "Dr. Umar Suleman",
        description: "Introduction to programming concepts, problem solving and C++."
    },
    {
        name: "ICT and AI",
        code: "CS150",
        instructor: "Professor Sarfraz Raza",
        description: "Introduction to information and communication technology and artificial intelligence."
    },
    {
        name: "Calculus",
        code: "MTH101",
        instructor: "Miss Zahra Zulfiqar",
        description: "Study of limits, derivatives and integrals."
    },
    {
        name: "English",
        code: "ENG101",
        instructor: "Abdul Aziz Mufti",
        description: "Development of English language and communication skills."
    }
];

// Add the initial courses only if the database is empty.
async function seedCourses() {
    const snapshot = await getDocs(collection(db, "courses"));

    if (!snapshot.empty) {
        return;
    }

    for (const course of defaultCourses) {
        await addDoc(collection(db, "courses"), {
            ...course,
            createdAt: serverTimestamp()
        });
    }
}

function displayCourse(course, id) {
    const card = document.createElement("div");
    card.className = "course-card";

    const code = document.createElement("p");
    code.className = "course-code";
    code.textContent = course.code;

    const name = document.createElement("h3");
    name.textContent = course.name;

    const description = document.createElement("p");
    description.textContent = course.description || "No description available.";

    const instructor = document.createElement("p");
    instructor.textContent = "Instructor: " + course.instructor;

    const detailsLink = document.createElement("a");
    detailsLink.href = "course-details.html?code=" +
        encodeURIComponent(course.code);
    detailsLink.textContent = "View Details";

    card.appendChild(code);
    card.appendChild(name);
    card.appendChild(description);
    card.appendChild(instructor);
    card.appendChild(detailsLink);

    courseList.appendChild(card);
}

async function loadCourses() {
    courseList.innerHTML = "";

    const snapshot = await getDocs(collection(db, "courses"));

    if (snapshot.empty) {
        courseList.textContent = "No courses available.";
        return;
    }

    snapshot.forEach(function (courseDocument) {
        displayCourse(courseDocument.data(), courseDocument.id);
    });
}

if (showFormBtn) {
    showFormBtn.addEventListener("click", function () {
        courseFormSection.style.display = "block";
    });
}

if (cancelFormBtn) {
    cancelFormBtn.addEventListener("click", function () {
        courseFormSection.style.display = "none";
        addCourseForm.reset();
    });
}

if (addCourseForm) {
    addCourseForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const name = document.getElementById("courseName").value.trim();
        const code = document.getElementById("courseCode").value.trim().toUpperCase();
        const instructor = document.getElementById("instructor").value.trim();
        const description = document.getElementById("courseDescription").value.trim();

        if (!name || !code || !instructor || !description) {
            alert("Please fill in all course fields.");
            return;
        }

        try {
            const existingCourse = query(
                collection(db, "courses"),
                where("code", "==", code)
            );

            const duplicateCheck = await getDocs(existingCourse);

            if (!duplicateCheck.empty) {
                alert("A course with this code already exists.");
                return;
            }

            await addDoc(collection(db, "courses"), {
                name: name,
                code: code,
                instructor: instructor,
                description: description,
                createdAt: serverTimestamp()
            });

            addCourseForm.reset();
            courseFormSection.style.display = "none";

            await loadCourses();

            alert("Course added successfully!");

        } catch (error) {
            console.error("Error adding course:", error);
            alert("Could not add the course. Check your Firestore setup and rules.");
        }
    });
}

onAuthStateChanged(auth, async function (user) {
    if (!user) {
        window.location.replace("login.html");
        return;
    }

    try {
        await seedCourses();
        await loadCourses();
    } catch (error) {
        console.error("Error loading courses:", error);
        courseList.textContent =
            "Could not load courses. Check your Firestore database and security rules.";
    }
});
