
import { auth, db } from "./firebase.js";

import {
    collection,
    getDocs,
    query,
    where
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const courseCodeElement = document.getElementById("courseCode");
const courseNameElement = document.getElementById("courseName");
const courseDescriptionElement = document.getElementById("courseDescription");
const courseInstructorElement = document.getElementById("courseInstructor");
const courseAssignmentsElement = document.getElementById("courseAssignments");

const parameters = new URLSearchParams(window.location.search);
const selectedCode = parameters.get("code");

async function loadCourseDetails() {

    if (!selectedCode) {
        courseNameElement.textContent = "Course Not Found";
        courseDescriptionElement.textContent = "No course code was provided.";
        courseCodeElement.textContent = "";
        courseInstructorElement.textContent = "";
        courseAssignmentsElement.textContent = "";
        return;
    }

    const courseQuery = query(
        collection(db, "courses"),
        where("code", "==", selectedCode)
    );

    const courseSnapshot = await getDocs(courseQuery);

    if (courseSnapshot.empty) {
        courseCodeElement.textContent = "";
        courseNameElement.textContent = "Course Not Found";
        courseDescriptionElement.textContent =
            "The selected course does not exist.";
        courseInstructorElement.textContent = "";
        courseAssignmentsElement.textContent = "";
        return;
    }

    const course = courseSnapshot.docs[0].data();

    courseCodeElement.textContent = course.code;
    courseNameElement.textContent = course.name;
    courseDescriptionElement.textContent =
        course.description || "No description available.";
    courseInstructorElement.textContent = course.instructor;

    await loadCourseAssignments(course.code);
}

async function loadCourseAssignments(code) {

    courseAssignmentsElement.innerHTML = "";

    const assignmentQuery = query(
        collection(db, "assignments"),
        where("courseCode", "==", code)
    );

    const assignmentSnapshot = await getDocs(assignmentQuery);

    if (assignmentSnapshot.empty) {
        courseAssignmentsElement.textContent =
            "There are no assignments for this course yet.";
        return;
    }

    assignmentSnapshot.forEach(function (assignmentDocument) {

        const assignment = assignmentDocument.data();

        const card = document.createElement("div");
        card.className = "assignment-card";

        const title = document.createElement("h3");
        title.textContent = assignment.title;

        const description = document.createElement("p");
        description.textContent =
            assignment.description || "No description available.";

        const deadline = document.createElement("p");
        deadline.textContent =
            "Due Date: " + (assignment.dueDate || "Not specified");

        const status = document.createElement("p");
        status.textContent =
            "Status: " + (assignment.status || "Pending");

        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(deadline);
        card.appendChild(status);

        courseAssignmentsElement.appendChild(card);
    });
}

onAuthStateChanged(auth, async function (user) {

    if (!user) {
        window.location.replace("login.html");
        return;
    }

    try {
        await loadCourseDetails();
    } catch (error) {
        console.error("Error loading course details:", error);

        courseNameElement.textContent = "Unable to Load Course";
        courseDescriptionElement.textContent =
            "Please check your Firestore database and try again.";
        courseAssignmentsElement.textContent =
            "Assignments could not be loaded.";
    }
});
