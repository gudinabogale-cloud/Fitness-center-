const form=document.getElementById("loginForm");

form.addEventListener("submit",async(e)=>{

e.preventDefault();

const response=await fetch(

"http://localhost:5000/api/auth/login",

{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

email:email.value,

password:password.value

})

}

);

const data=await response.json();

if(data.success){

localStorage.setItem("token",data.token);

localStorage.setItem("fullname",data.fullname);

window.location="dashboard.html";

}else{

alert(data.message);

}

});