// Check login
if (!localStorage.getItem("isLoggedIn")) {
    window.location.href = "index.html";
}

const courses = [
    "Web Development",
    "Python Programming",
    "Data Structures",
    "Database Management",
    "Communication Skills"
];

const courseList = document.getElementById("courseList");

courses.forEach(course => {
    const li = document.createElement("li");
    li.textContent = course;
    courseList.appendChild(li);
});

function logout() {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "index.html";
}
