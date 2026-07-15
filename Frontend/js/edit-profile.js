function updateProfile(){


let student =
getStudentData();



student.name =
document.getElementById("name").value;



student.email =
document.getElementById("email").value;



student.department =
document.getElementById("department").value;



student.semester =
document.getElementById("semester").value;



localStorage.setItem(
"student",
JSON.stringify(student)
);



alert(
"Profile Updated Successfully"
);



window.location.href =
"profile.html";


}