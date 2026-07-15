document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("forgotPasswordForm")
        .addEventListener("submit", function (e) {

            e.preventDefault();

            const registerNo =
                document.getElementById("registerNo").value.trim();

            const email =
                document.getElementById("email").value.trim();

            const newPassword =
                document.getElementById("newPassword").value.trim();

            const confirmPassword =
                document.getElementById("confirmPassword").value.trim();

            const student =
                JSON.parse(localStorage.getItem("student"));

            if (!student) {
                alert("No student account found.");
                return;
            }

            if (
                registerNo !== student.registerNo ||
                email !== student.email
            ) {
                alert("Register Number or Email is incorrect.");
                return;
            }

            if (newPassword !== confirmPassword) {
                alert("Passwords do not match.");
                return;
            }

            student.password = newPassword;

            localStorage.setItem(
                "student",
                JSON.stringify(student)
            );

            alert("Password Updated Successfully!");

            window.location.href = "student-login.html";

        });

});