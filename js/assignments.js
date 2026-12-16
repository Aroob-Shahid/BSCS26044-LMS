
import { auth, db } from "./firebase.js";

import {
    collection,
    addDoc,
    getDocs,
    query,
    where,
    doc,
    updateDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

// HTML elements
const showAssignmentForm = document.getElementById("showAssignmentForm");
const cancelAssignmentForm = document.getElementById("cancelAssignmentForm");
const assignmentFormSection = document.getElementById("assignmentFormSection");
const assignmentForm = document.getElementById("assignmentForm");
const assignmentList = document.getElementById("assignmentList");
const assignmentCourse = document.getElementById("assignmentCourse");

// Summary elements
const totalAssignments = document.getElementById("totalAssignments");
const pendingAssignments = document.getElementById("pendingAssignments");
const completedAssignments = document.getElementById("completedAssignments");

// Store loaded courses
let courses = [];

// Load courses from Firestore into the dropdown
async function loadCourses() {
    try {
        const snapshot = await getDocs(collection(db, "courses"));

        courses = [];

        assignmentCourse.innerHTML =
            '<option value="">Select a course</option>';

        snapshot.forEach(function(courseDocument) {
            const course = courseDocument.data();

            courses.push(course);

            const option = document.createElement("option");
            option.value = course.code;
            option.textContent = course.name + " (" + course.code + ")";

            assignmentCourse.appendChild(option);
        });

        if (courses.length === 0) {
            assignmentCourse.innerHTML =
                '<option value="">No courses available - add a course first</option>';
        }

    } catch (error) {
        console.error("Error loading courses:", error);
        alert("Could not load courses: " + error.message);
    }
}

// Display an assignment card
function displayAssignment(assignment, assignmentId) {
    const card = document.createElement("div");
    card.className = "assignment-card";

    const title = document.createElement("h3");
    title.textContent = assignment.title;

    const course = document.createElement("p");
    course.textContent =
        "Course: " + assignment.courseName + " (" + assignment.courseCode + ")";

    const description = document.createElement("p");
    description.textContent = assignment.description;

    const dueDate = document.createElement("p");
    dueDate.textContent = "Due Date: " + assignment.dueDate;

    const status = document.createElement("span");
    status.className =
        assignment.status === "Completed"
            ? "status completed"
            : "status pending";

    status.textContent = assignment.status;

    card.appendChild(title);
    card.appendChild(course);
    card.appendChild(description);
    card.appendChild(dueDate);
    card.appendChild(status);

    if (assignment.status !== "Completed") {
        const completeButton = document.createElement("button");

        completeButton.type = "button";
        completeButton.textContent = "Mark as Completed";
        completeButton.className = "complete-btn";

        completeButton.addEventListener("click", function() {
            markCompleted(assignmentId);
        });

        card.appendChild(completeButton);
    }

    assignmentList.appendChild(card);
}

// Load assignments from Firestore
async function loadAssignments() {
    try {
        const snapshot = await getDocs(collection(db, "assignments"));

        assignmentList.innerHTML = "";

        let total = 0;
        let pending = 0;
        let completed = 0;

        snapshot.forEach(function(assignmentDocument) {
            const assignment = assignmentDocument.data();

            displayAssignment(assignment, assignmentDocument.id);

            total++;

            if (assignment.status === "Completed") {
                completed++;
            } else {
                pending++;
            }
        });

        totalAssignments.textContent = total;
        pendingAssignments.textContent = pending;
        completedAssignments.textContent = completed;

        if (total === 0) {
            const message = document.createElement("p");
            message.textContent = "No assignments have been added yet.";
            assignmentList.appendChild(message);
        }

    } catch (error) {
        console.error("Error loading assignments:", error);
        alert("Could not load assignments: " + error.message);
    }
}

// Show assignment form
if (showAssignmentForm) {
    showAssignmentForm.addEventListener("click", function() {
        assignmentFormSection.style.display = "block";

        assignmentFormSection.scrollIntoView({
            behavior: "smooth"
        });
    });
}

// Hide assignment form
if (cancelAssignmentForm) {
    cancelAssignmentForm.addEventListener("click", function() {
        assignmentFormSection.style.display = "none";
        assignmentForm.reset();
    });
}

// Add a new assignment
if (assignmentForm) {
    assignmentForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const title =
            document.getElementById("assignmentTitle").value.trim();

        const courseCode = assignmentCourse.value;

        const description =
            document.getElementById("assignmentDescription").value.trim();

        const dueDate =
            document.getElementById("assignmentDueDate").value;

        const selectedCourse = courses.find(function(course) {
            return course.code === courseCode;
        });

        if (!title || !courseCode || !description || !dueDate) {
            alert("Please complete all assignment fields.");
            return;
        }

        if (!selectedCourse) {
            alert("Please select a valid course.");
            return;
        }

        try {
            await addDoc(collection(db, "assignments"), {
                title: title,
                courseCode: courseCode,
                courseName: selectedCourse.name,
                description: description,
                dueDate: dueDate,
                status: "Pending",
                createdBy: auth.currentUser.uid,
                createdAt: serverTimestamp()
            });

            assignmentForm.reset();
            assignmentFormSection.style.display = "none";

            await loadAssignments();

            alert("Assignment added successfully!");

        } catch (error) {
            console.error("Error adding assignment:", error);
            alert("Could not add assignment: " + error.message);
        }
    });
}

// Mark assignment as completed
async function markCompleted(assignmentId) {
    try {
        await updateDoc(doc(db, "assignments", assignmentId), {
            status: "Completed",
            completedAt: serverTimestamp()
        });

        await loadAssignments();

        alert("Assignment marked as completed!");

    } catch (error) {
        console.error("Error updating assignment:", error);
        alert("Could not update assignment: " + error.message);
    }
}

// Check login and load data
onAuthStateChanged(auth, async function(user) {
    if (user) {
        await loadCourses();
        await loadAssignments();
    } else {
        window.location.replace("login.html");
    }
});
