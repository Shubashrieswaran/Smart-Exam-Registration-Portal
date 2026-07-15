document.addEventListener("DOMContentLoaded", function () {

    const passwordForm = document.getElementById("passwordForm");

    passwordForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const currentPassword =
            document.getElementById("currentPassword").value.trim();

        const newPassword =
            document.getElementById("newPassword").value.trim();

        const confirmPassword =
            document.getElementById("confirmPassword").value.trim();

        const student =
            JSON.parse(localStorage.getItem("student"));

        if (!student) {

            alert("Please login first.");

            window.location.href = "student-login.html";

            return;

        }

        if (currentPassword !== student.password) {

            alert("Current password is incorrect.");

            return;

        }

        if (newPassword.length < 6) {

            alert("Password must contain at least 6 characters.");

            return;

        }

        if (newPassword !== confirmPassword) {

            alert("New Password and Confirm Password do not match.");

            return;

        }

        student.password = newPassword;

        localStorage.setItem(
            "student",
            JSON.stringify(student)
        );

        alert("Password changed successfully!");

        window.location.href = "profile.html";

    });

});