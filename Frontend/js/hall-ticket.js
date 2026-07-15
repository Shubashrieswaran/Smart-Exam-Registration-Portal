document.addEventListener("DOMContentLoaded",function(){

const student=getStudentData();

if(!student){

alert("Please Login First");

window.location.href="student-login.html";

return;

}

document.getElementById("studentName").value=student.name;

document.getElementById("registerNo").value=student.registerNo;

document.getElementById("department").value=student.department;

document.getElementById("semester").value=student.semester;

let hallTicket =
localStorage.getItem("hallTicketNo");


if(!hallTicket){

    hallTicket =
    "HT" + Math.floor(Math.random()*100000);


    localStorage.setItem(
        "hallTicketNo",
        hallTicket
    );

}


document.getElementById("hallTicketNo").value =
hallTicket;

document.getElementById("examDate").value=
"25 July 2026";

document.getElementById("examTime").value=
"10:00 AM";

document.getElementById("examCentre").value=
"KSRCT Examination Cell";

});