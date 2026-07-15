document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("marksheetForm");
    const fileInput = document.getElementById("marksheet");
    const fileName = document.getElementById("fileName");
    const nextBtn = document.getElementById("nextBtn");

    fileInput.addEventListener("change", function () {

        const file = fileInput.files[0];

        if (!file) return;

        const allowedTypes = [
            "application/pdf",
            "image/jpeg",
            "image/png"
        ];

        if (!allowedTypes.includes(file.type)) {

            alert("Please upload PDF, JPG or PNG.");

            fileInput.value = "";

            fileName.textContent = "";

            return;
        }

        if (file.size > 5 * 1024 * 1024) {

            alert("Maximum file size is 5 MB.");

            fileInput.value = "";

            fileName.textContent = "";

            return;
        }

        fileName.textContent = "Selected File : " + file.name;

    });

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        if (fileInput.files.length === 0) {

            alert("Please select a marksheet.");

            return;

        }

        alert("Marksheet Uploaded Successfully!");

        nextBtn.disabled = false;

    });

    nextBtn.addEventListener("click", function () {

        window.location.href = "arrear.html";

    });

});