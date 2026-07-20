const form=document.getElementById("recommendationForm");

form.addEventListener("submit",async(e)=>{

e.preventDefault();

const response=await fetch(

"http://localhost:5000/api/recommendation",

{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

height:height.value,

weight:weight.value,

goal:goal.value

})

}

);

const data=await response.json();

document.getElementById("result").innerHTML=`

<h5>BMI : ${data.bmi}</h5>

<p>${data.message}</p>

`;

});