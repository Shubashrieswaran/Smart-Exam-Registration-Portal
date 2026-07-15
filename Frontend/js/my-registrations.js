document.addEventListener("DOMContentLoaded", function () {

    const paymentStatus =
        localStorage.getItem("paymentStatus") || "Paid";

    const paymentAmount =
        localStorage.getItem("paymentAmount") || "1500";

    document.getElementById("registrationStatus").innerHTML =
        "Registered";

    document.getElementById("paymentStatus").innerHTML =
        paymentStatus;

    document.getElementById("hallStatus").innerHTML =
        "Generated";

    document.getElementById("feePaid").innerHTML =
        "₹" + paymentAmount;

});