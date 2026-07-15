document.addEventListener("DOMContentLoaded", function () {

    const paymentForm = document.getElementById("paymentForm");

   // Load student details
const student = JSON.parse(localStorage.getItem("student"));

if(student){

    document.getElementById("registerNo").value =
    student.registerNo;

    document.getElementById("studentName").value =
    student.name;

    document.getElementById("department").value =
    student.department;

    document.getElementById("semester").value =
    student.semester;

}

// Load fees
const total = localStorage.getItem("totalFee") || "1500";

document.getElementById("amount").value = "₹" + total;

document.getElementById("totalFee").innerHTML = "₹" + total;

// Demo values for review
document.getElementById("currentSemesterFee").innerHTML = "₹1000";
document.getElementById("arrearFee").innerHTML = "₹500";

    document.getElementById("amount").value = "₹" + total;

    paymentForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const cardName = document.getElementById("cardName").value.trim();
        const cardNumber = document.getElementById("cardNumber").value.trim();
        const expiry = document.getElementById("expiry").value;
        const cvv = document.getElementById("cvv").value.trim();

        if (
            cardName === "" ||
            cardNumber === "" ||
            expiry === "" ||
            cvv === ""
        ) {
            alert("Please fill all payment details.");
            return;
        }

        if (!/^[0-9]{16}$/.test(cardNumber)) {
            alert("Card Number should contain exactly 16 digits.");
            return;
        }

        if (!/^[0-9]{3}$/.test(cvv)) {
            alert("CVV should contain exactly 3 digits.");
            return;
        }

        // Generate Transaction ID
        const transactionId = "TXN" + Date.now();

        // Get selected payment method
        const paymentMethod = document.querySelector('input[name="payment"]:checked').parentElement.textContent.trim();

        // Save payment details
        localStorage.setItem("transactionId", transactionId);
        localStorage.setItem("paymentAmount", total);
        localStorage.setItem("paymentDate", new Date().toString());
        localStorage.setItem("paymentMethod", paymentMethod);
        localStorage.setItem("paymentStatus", "SUCCESS");

        alert("Payment Successful!");

        window.location.href = "payment-success.html";

    });

});