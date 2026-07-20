const form = document.getElementById("activityForm");

const table = document.getElementById("activityTable");

form.addEventListener("submit", async(e)=>{

e.preventDefault();

const activityData={

date:date.value,

activity:activity.value,

duration:duration.value,

calories:calories.value

};

const response=await fetch(

"http://localhost:5000/api/activity",

{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify(activityData)

}

);

if(response.ok){

alert("Activity Added");

loadActivities();

form.reset();

}

});

async function loadActivities(){

const response=await fetch(

"http://localhost:5000/api/activity"

);

const data=await response.json();

table.innerHTML="";

data.forEach(item=>{

table.innerHTML += `

<tr>

<td>${item.date}</td>

<td>${item.activity}</td>

<td>${item.duration}</td>

<td>${item.calories}</td>

<td>

<button
class="btn btn-warning btn-sm"
onclick="editActivity(${item.id},
'${item.date}',
'${item.activity}',
${item.duration},
${item.calories})">

Edit

</button>

<button
class="btn btn-danger btn-sm"
onclick="deleteActivity(${item.id})">

Delete

</button>

</td>

</tr>

`;

});

}

loadActivities();


async function editActivity(

id,
date,
activity,
duration,
calories

){

document.getElementById("date").value=date;

document.getElementById("activity").value=activity;

document.getElementById("duration").value=duration;

document.getElementById("calories").value=calories;

form.onsubmit=async(e)=>{

e.preventDefault();

await fetch(

`http://localhost:5000/api/activity/${id}`,

{

method:"PUT",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

date,

activity:document.getElementById("activity").value,

duration:document.getElementById("duration").value,

calories:document.getElementById("calories").value

})

}

);

alert("Activity Updated");

form.reset();

loadActivities();

};

}

async function deleteActivity(id){

const confirmDelete=confirm(

"Are you sure you want to delete this activity?"

);

if(!confirmDelete){

return;

}

await fetch(

`http://localhost:5000/api/activity/${id}`,

{

method:"DELETE"

}

);

alert("Activity Deleted");

loadActivities();

}