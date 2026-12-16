
import { auth, db } from "./firebase.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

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

// Overview elements
const enrolledCoursesCount = document.getElementById("enrolledCoursesCount");
const totalAssignmentsCount = document.getElementById("totalAssignmentsCount");
const pendingAssignmentsCount = document.getElementById("pendingAssignmentsCount");
const completedAssignmentsCount = document.getElementById("completedAssignmentsCount");

// Lists
const dashboardCourseList = document.getElementById("dashboardCourseList");
const dashboardAssignmentList = document.getElementById("dashboardAssignmentList");

// Load profile information
function loadProfile(user) {

    const name = user.displayName || "Student";

    welcomeMessage.textContent = "Welcome, " + name + "!";
    profileName.textContent = name;
    profileEmail.textContent = user.email || "";

    studentAvatar.textContent = name.charAt(0).toUpperCase();
}

// Load courses from Firestore
async function loadDashboardCourses() {

    dashboardCourseList.innerHTML = "";

    const snapshot = await getDocs(collection(db, "courses"));

    enrolledCoursesCount.textContent = snapshot.size;

    if (snapshot.empty) {
        dashboardCourseList.textContent = "No courses available yet.";
        return;
    }

    snapshot.forEach(function (courseDocument) {

        const course = courseDocument.data();

        const card = document.createElement("div");
        card.className = "course-card";

        const code = document.createElement("p");
        code.className = "course-code";
        code.textContent = course.code;

        const name = document.createElement("h3");
        name.textContent = course.name;

        const instructor = document.createElement("p");
        instructor.textContent = "Instructor: " + course.instructor;

        const description = document.createElement("p");
        description.textContent =
            course.description || "No description available.";

        const link = document.createElement("a");
        link.href = "course-details.html?code=" +
            encodeURIComponent(course.code);
        link.textContent = "View Details";

        card.appendChild(code);
        card.appendChild(name);
        card.appendChild(instructor);
        card.appendChild(description);
        card.appendChild(link);

        dashboardCourseList.appendChild(card);
    });
}

// Load assignments from Firestore
async function loadDashboardAssignments() {

    dashboardAssignmentList.innerHTML = "";

    const snapshot = await getDocs(collection(db, "assignments"));

    let pending = 0;
    let completed = 0;

    snapshot.forEach(function (assignmentDocument) {

        const assignment = assignmentDocument.data();

        if (assignment.status === "Completed") {
            completed++;
        } else {
            pending++;
        }
    });

    totalAssignmentsCount.textContent = snapshot.size;
    pendingAssignmentsCount.textContent = pending;
    completedAssignmentsCount.textContent = completed;

    if (snapshot.empty) {
        dashboardAssignmentList.textContent =
            "No assignments available yet.";
        return;
    }

    // Show the most recent five assignments.
    const assignments = snapshot.docs.slice(0, 5);

    assignments.forEach(function (assignmentDocument) {

        const assignment = assignmentDocument.data();

        const card = document.createElement("div");
        card.className = "assignment-card";

        const title = document.createElement("h3");
        title.textContent = assignment.title;

        const course = document.createElement("p");
        course.textContent =
            "Course: " + (assignment.courseName || assignment.courseCode);

        const deadline = document.createElement("p");
        deadline.textContent =
            "Due Date: " + (assignment.dueDate || "Not specified");

        const status = document.createElement("p");
        status.textContent =
            "Status: " + (assignment.status || "Pending");

        card.appendChild(title);
        card.appendChild(course);
        card.appendChild(deadline);
        card.appendChild(status);

        dashboardAssignmentList.appendChild(card);
    });
}

// Load dashboard after authentication
onAuthStateChanged(auth, async function (user) {

    if (!user) {
        window.location.replace("login.html");
        return;
    }

    loadProfile(user);

    try {
        await loadDashboardCourses();
        await loadDashboardAssignments();

    } catch (error) {
        console.error("Dashboard loading error:", error);

        dashboardCourseList.textContent =
            "Could not load courses. Check your Firestore setup.";

        dashboardAssignmentList.textContent =
            "Could not load assignments. Check your Firestore setup.";
    }
});

// Logout
if (logoutButton) {

    logoutButton.addEventListener("click", async function (event) {

        event.preventDefault();

        try {
            await signOut(auth);
            window.location.href = "login.html";

        } catch (error) {
            console.error("Logout error:", error);
            alert("Could not log out. Please try again.");
        }
    });
}
