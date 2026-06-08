const loginBtn =
document.getElementById("loginBtn");

const registerBtn =
document.getElementById("registerBtn");

const loginForm =
document.getElementById("loginForm");

const registerForm =
document.getElementById("registerForm");

const slider =
document.getElementById("slider");

const message =
document.getElementById("message");

loginBtn.onclick=()=>{

slider.style.left="0";

loginForm.classList.add("active");

registerForm.classList.remove("active");

};

registerBtn.onclick=()=>{

slider.style.left="50%";

registerForm.classList.add("active");

loginForm.classList.remove("active");

};

// Register

registerForm.addEventListener(
"submit",
(e)=>{

e.preventDefault();

const username =
document.getElementById("username").value;

const password =
document.getElementById("password").value;

localStorage.setItem(
"username",
username
);

localStorage.setItem(
"password",
password
);

message.innerHTML=
"✅ Registration Successful";

setTimeout(()=>{

slider.style.left="0";

loginForm.classList.add("active");

registerForm.classList.remove("active");

},1500);

}
);

// Login

loginForm.addEventListener(
"submit",
(e)=>{

e.preventDefault();

const username =
document.getElementById("loginUsername").value;

const password =
document.getElementById("loginPassword").value;

const savedUser =
localStorage.getItem("username");

const savedPass =
localStorage.getItem("password");

if(
username===savedUser &&
password===savedPass
){

message.innerHTML=
"🎉 Login Successful";

setTimeout(()=>{

window.location.href=
"dashboard.html";

},1500);

}
else{

message.innerHTML=
"❌ Invalid Username Or Password";

}

}
);