document.addEventListener(
"DOMContentLoaded",
function(){


let student =
getStudentData();



document.getElementById("name").innerHTML =
student.name;



document.getElementById("registerNo").innerHTML =
student.registerNo;



document.getElementById("email").innerHTML =
student.email;



document.getElementById("department").innerHTML =
student.department;



document.getElementById("semester").innerHTML =
student.semester;


});