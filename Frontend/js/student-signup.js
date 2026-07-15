document.addEventListener("DOMContentLoaded", function () {

    const signupForm = document.getElementById("signupForm");

    signupForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const registerNo = document.getElementById("registerNo").value.trim();
        const department = document.getElementById("department").value.trim();
        const semester = document.getElementById("semester").value;
        const password = document.getElementById("password").value.trim();
        const confirmPassword = document.getElementById("confirmPassword").value.trim();

        if (
            name === "" ||
            email === "" ||
            registerNo === "" ||
            department === "" ||
            semester === "" ||
            password === "" ||
            confirmPassword === ""
        ) {
            alert("Please fill all fields.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

     const student = {
    name: name,
    email: email,
    registerNo: registerNo,
    department: department,
    semester: semester,
    password: password
};
        localStorage.setItem("student", JSON.stringify(student));

        alert("Registration Successful!");

        window.location.href = "student-login.html";

    });

});