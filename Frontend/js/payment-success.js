document.addEventListener("DOMContentLoaded", function () {

    // Get data from localStorage
    const transactionId = localStorage.getItem("transactionId");
    const paymentAmount = localStorage.getItem("paymentAmount");
    const paymentDateTime = localStorage.getItem("paymentDate");
    const paymentMethod = localStorage.getItem("paymentMethod") || "UPI";

    // Default values
    let paymentDate = "";
    let paymentTime = "";

    if (paymentDateTime) {

        const date = new Date(paymentDateTime);

        paymentDate = date.toLocaleDateString();

        paymentTime = date.toLocaleTimeString();

    }

    document.getElementById("transactionId").value =
        transactionId || "Not Available";

    document.getElementById("paymentDate").value =
        paymentDate;

    document.getElementById("paymentTime").value =
        paymentTime;

    document.getElementById("paymentStatus").value =
        "SUCCESS";

    document.getElementById("paymentAmount").value =
        "₹" + (paymentAmount || "0");

    document.getElementById("paymentMethod").value =
        paymentMethod;

});