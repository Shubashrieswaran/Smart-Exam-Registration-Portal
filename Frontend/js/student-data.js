// Store Student Data

function saveStudentData(){

    let student = {

        name: "Shubashri",

        registerNo: "2303737710422114",

        email: "shubashri2006@gmail.com",

        department: "Computer Science Engineering",

        semester: "7"

    };


    localStorage.setItem(
        "student",
        JSON.stringify(student)
    );

}



// Retrieve Student Data

function getStudentData(){

    return JSON.parse(
        localStorage.getItem("student")
    );

}