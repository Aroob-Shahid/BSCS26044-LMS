
// Sample assignment data
let assignments = [

    {
        id: 1,
        title: "C++ Programming Task",
        course: "CS101",
        description: "Complete the programming exercises using C++.",
        dueDate: "2026-12-20",
        completed: false
    },

    {
        id: 2,
        title: "AI Research Report",
        course: "CS150",
        description: "Prepare a short report about applications of AI.",
        dueDate: "2026-12-22",
        completed: false
    },

    {
        id: 3,
        title: "Integration Worksheet",
        course: "MTH101",
        description: "Solve the assigned integration questions.",
        dueDate: "2026-12-25",
        completed: true
    }

];

// Get HTML elements
const assignmentList = document.getElementById("assignmentList");

const showAssignmentForm =
    document.getElementById("showAssignmentForm");

const cancelAssignmentForm =
    document.getElementById("cancelAssignmentForm");

const assignmentFormSection =
    document.getElementById("assignmentFormSection");

const assignmentForm =
    document.getElementById("assignmentForm");

// Course names
const courseNames = {
    CS101: "Programming Fundamentals",
    CS150: "ICT and AI",
    MTH101: "Calculus",
    ENG101: "English"
};

// Display all assignments
function displayAssignments() {

    assignmentList.innerHTML = "";

    for (let i = 0; i < assignments.length; i++) {

        const assignment = assignments[i];

        const card = document.createElement("div");
        card.className = "assignment-card";

        const title = document.createElement("h3");
        title.textContent = assignment.title;

        const course = document.createElement("p");
        course.textContent =
            "Course: " + courseNames[assignment.course];

        const description = document.createElement("p");
        description.textContent = assignment.description;

        const dueDate = document.createElement("p");
        dueDate.textContent = "Due Date: " + assignment.dueDate;

        const status = document.createElement("span");

        if (assignment.completed) {

            status.className = "assignment-status completed-status";
            status.textContent = "Completed";

        } else {

            status.className = "assignment-status pending-status";
            status.textContent = "Pending";

        }

        card.appendChild(title);
        card.appendChild(course);
        card.appendChild(description);
        card.appendChild(dueDate);
        card.appendChild(status);

        // Add completion button only for pending assignments
        if (!assignment.completed) {

            const completeButton = document.createElement("button");

            completeButton.textContent = "Mark as Completed";
            completeButton.className = "complete-assignment-btn";

            completeButton.addEventListener("click", function () {

                assignment.completed = true;

                displayAssignments();

            });

            card.appendChild(completeButton);

        }

        assignmentList.appendChild(card);

    }

    updateAssignmentSummary();

}

// Update assignment counts
function updateAssignmentSummary() {

    let pending = 0;
    let completed = 0;

    for (let i = 0; i < assignments.length; i++) {

        if (assignments[i].completed) {
            completed++;
        } else {
            pending++;
        }

    }

    document.getElementById("totalAssignments").textContent =
        assignments.length;

    document.getElementById("pendingAssignments").textContent =
        pending;

    document.getElementById("completedAssignments").textContent =
        completed;

}

// Show the add assignment form
showAssignmentForm.addEventListener("click", function () {

    assignmentFormSection.style.display = "block";

    assignmentFormSection.scrollIntoView({
        behavior: "smooth"
    });

});

// Cancel the form
cancelAssignmentForm.addEventListener("click", function () {

    assignmentFormSection.style.display = "none";

    assignmentForm.reset();

});

// Add a new assignment
assignmentForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const title =
        document.getElementById("assignmentTitle").value.trim();

    const course =
        document.getElementById("assignmentCourse").value;

    const description =
        document.getElementById("assignmentDescription").value.trim();

    const dueDate =
        document.getElementById("assignmentDueDate").value;

    // Add the new assignment
    const newAssignment = {

        id: Date.now(),
        title: title,
        course: course,
        description: description,
        dueDate: dueDate,
        completed: false

    };

    assignments.push(newAssignment);

    // Update the page
    displayAssignments();

    // Reset and hide the form
    assignmentForm.reset();

    assignmentFormSection.style.display = "none";

    alert("Assignment added successfully!");

});

// Set the minimum due date to today
const today = new Date().toISOString().split("T")[0];

document.getElementById("assignmentDueDate").min = today;

// Display assignments when the page opens
displayAssignments();
