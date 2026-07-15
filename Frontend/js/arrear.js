document.addEventListener("DOMContentLoaded", function () {

    // Demo data (later comes from OCR)
    const arrears = {

        theory: [
            {
                code: "CS401",
                subject: "Database Management Systems"
            }
        ],

        laboratory: [
            {
                code: "CS451",
                subject: "DBMS Laboratory"
            }
        ],

        integrated: [
            {
                code: "CS481",
                subject: "Mini Project"
            }
        ]

    };

    localStorage.setItem("arrears", JSON.stringify(arrears));

    const theoryTable = document.getElementById("theoryTable");
    const labTable = document.getElementById("labTable");
    const integratedTable = document.getElementById("integratedTable");

    arrears.theory.forEach(subject => {

        theoryTable.innerHTML += `
            <tr>
                <td>${subject.code}</td>
                <td>${subject.subject}</td>
            </tr>
        `;

    });

    arrears.laboratory.forEach(subject => {

        labTable.innerHTML += `
            <tr>
                <td>${subject.code}</td>
                <td>${subject.subject}</td>
            </tr>
        `;

    });

    arrears.integrated.forEach(subject => {

        integratedTable.innerHTML += `
            <tr>
                <td>${subject.code}</td>
                <td>${subject.subject}</td>
            </tr>
        `;

    });

    document.getElementById("theoryCount").textContent =
        arrears.theory.length;

    document.getElementById("labCount").textContent =
        arrears.laboratory.length;

    document.getElementById("integratedCount").textContent =
        arrears.integrated.length;

});