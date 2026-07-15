document.addEventListener("DOMContentLoaded", function () {

    const arrears = JSON.parse(localStorage.getItem("arrears")) || [];

    // Fee Structure
    const CURRENT_SEMESTER_FEE = 1200;
    const THEORY_FEE = 250;
    const LAB_FEE = 300;
    const INTEGRATED_FEE = 500;

    let theoryCount = 0;
    let labCount = 0;
    let integratedCount = 0;

    arrears.forEach(subject => {

        if(subject.type === "Theory")
            theoryCount++;

        if(subject.type === "Laboratory")
            labCount++;

        if(subject.type === "Integrated")
            integratedCount++;

    });

    const theoryFee = theoryCount * THEORY_FEE;

    const labFee = labCount * LAB_FEE;

    const integratedFee = integratedCount * INTEGRATED_FEE;

    const total =
        CURRENT_SEMESTER_FEE +
        theoryFee +
        labFee +
        integratedFee;

    document.getElementById("currentFee").textContent =
        CURRENT_SEMESTER_FEE;

    document.getElementById("theoryFee").textContent =
        theoryFee;

    document.getElementById("labFee").textContent =
        labFee;

    document.getElementById("integratedFee").textContent =
        integratedFee;

    document.getElementById("totalFee").textContent =
        total;

    localStorage.setItem("totalFee", total);

    document.getElementById("payBtn")
    .addEventListener("click", function(){

        window.location.href="payment.html";

    });

});