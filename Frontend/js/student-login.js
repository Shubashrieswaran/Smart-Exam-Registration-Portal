document
.getElementById("loginForm")
.addEventListener(
"submit",
function(event){


event.preventDefault();


let email =
document.getElementById("email").value;


let password =
document.getElementById("password").value;



if(email=="" || password==""){


alert("Please enter email and password");

return;

}



// Save student details

saveStudentData();



alert("Login Successful");



window.location.href =
"student-dashboard.html";


});