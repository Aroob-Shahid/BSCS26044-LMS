
// Get HTML elements
const showFormBtn = document.getElementById("showFormBtn");
const cancelFormBtn = document.getElementById("cancelFormBtn");

const courseFormSection = document.getElementById("courseFormSection");
const addCourseForm = document.getElementById("addCourseForm");

const courseList = document.getElementById("courseList");

// Show the course form
showFormBtn.addEventListener("click", function () {

    courseFormSection.style.display = "block";

    courseFormSection.scrollIntoView({
        behavior: "smooth"
    });

});

// Hide the course form
cancelFormBtn.addEventListener("click", function () {

    courseFormSection.style.display = "none";

    addCourseForm.reset();

});

// Save a new course
addCourseForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get information from input fields
    const courseName = document.getElementById("courseName").value.trim();
    const courseCode = document.getElementById("courseCode").value.trim().toUpperCase();
    const instructor = document.getElementById("instructor").value.trim();
    const description = document.getElementById("courseDescription").value.trim();

    // Check whether the course code already exists
    const existingCourses = document.querySelectorAll(".course-code");

    for (let i = 0; i < existingCourses.length; i++) {

        if (existingCourses[i].textContent.trim().toUpperCase() === courseCode) {

            alert("A course with this code already exists!");
            return;

        }

    }

    // Create a new course card
    const courseCard = document.createElement("div");

    courseCard.className = "course-card";

    // Create course code
    const code = document.createElement("span");

    code.className = "course-code";
    code.textContent = courseCode;

    // Create course name
    const name = document.createElement("h3");

    name.textContent = courseName;

    // Create course description
    const courseDescription = document.createElement("p");

    courseDescription.textContent = description;

    // Create instructor information
    const teacher = document.createElement("p");

    teacher.className = "course-instructor";
    teacher.textContent = "Instructor: " + instructor;

    // Create View Details link
    const detailsLink = document.createElement("a");

    detailsLink.href = "course-details.html?code=" + encodeURIComponent(courseCode);
    detailsLink.textContent = "View Details →";

    // Add all elements to the course card
    courseCard.appendChild(code);
    courseCard.appendChild(name);
    courseCard.appendChild(courseDescription);
    courseCard.appendChild(teacher);
    courseCard.appendChild(detailsLink);

    // Display the new course
    courseList.appendChild(courseCard);

    // Clear the form
    addCourseForm.reset();

    // Hide the form
    courseFormSection.style.display = "none";

    alert("Course added successfully!");

});
