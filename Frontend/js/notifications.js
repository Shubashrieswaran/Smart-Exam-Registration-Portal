document.addEventListener("DOMContentLoaded", function () {

    const payment = localStorage.getItem("paymentAmount");

    if (payment) {
        console.log("Payment Completed");
    }

});