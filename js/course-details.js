
// Get the course code from the URL
const parameters = new URLSearchParams(window.location.search);

const selectedCode = parameters.get("code");

// Store course information
const courses = {

    CS101: {
        name: "Programming Fundamentals",
        instructor: "Dr. Umar Suleman",
        description: "Learn programming concepts, problem solving and C++."
    },

    CS150: {
        name: "ICT and AI",
        instructor: "Professor Sarfraz Raza",
        description: "Explore information technology and artificial intelligence."
    },

    MTH101: {
        name: "Calculus",
        instructor: "Miss Zahra Zulfiqar",
        description: "Study limits, derivatives and integration."
    },

    ENG101: {
        name: "English",
        instructor: "Abdul Aziz Mufti",
        description: "Improve academic writing and communication skills."
    }

};

// Find the selected course
const selectedCourse = courses[selectedCode];

// Display the course information
if (selectedCourse) {

    document.getElementById("courseCode").textContent = selectedCode;

    document.getElementById("courseName").textContent =
        selectedCourse.name;

    document.getElementById("courseDescription").textContent =
        selectedCourse.description;

    document.getElementById("courseInstructor").textContent =
        "Instructor: " + selectedCourse.instructor;

} else {

    // Display an error if the course does not exist
    document.getElementById("courseCode").textContent = "";

    document.getElementById("courseName").textContent =
        "Course Not Found";

    document.getElementById("courseDescription").textContent =
        "The selected course could not be found.";

    document.getElementById("courseInstructor").textContent = "";

}
