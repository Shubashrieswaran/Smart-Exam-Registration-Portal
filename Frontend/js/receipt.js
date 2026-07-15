document.addEventListener("DOMContentLoaded", function () {

    const student = JSON.parse(localStorage.getItem("student"));

    if(student){

        document.getElementById("studentName").value =
        student.name;

        document.getElementById("registerNo").value =
        student.registerNo;

        document.getElementById("department").value =
        student.department;

        document.getElementById("semester").value =
        student.semester;

    }

    document.getElementById("transactionId").value =
    localStorage.getItem("transactionId");

    document.getElementById("paymentDate").value =
    localStorage.getItem("paymentDate");

    document.getElementById("paymentMethod").value =
    localStorage.getItem("paymentMethod");

    document.getElementById("paymentAmount").value =
    "₹" + localStorage.getItem("paymentAmount");

    document.getElementById("paymentStatus").value =
    "SUCCESS";

});