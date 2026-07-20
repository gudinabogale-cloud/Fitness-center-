console.log("Dashboard Loaded");

// Weekly Calories Chart

const calorieChart = new Chart(
document.getElementById("calorieChart"),

{

type:"line",

data:{

labels:[
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],

datasets:[{

label:"Calories",

data:[
420,
550,
610,
700,
650,
800,
720
],

borderWidth:3,

fill:false

}]

}

});

// Workout Chart

const workoutChart = new Chart(
document.getElementById("workoutChart"),

{

type:"doughnut",

data:{

labels:[
"Cardio",
"Strength",
"Yoga",
"Cycling"
],

datasets:[{

data:[
35,
30,
20,
15
]

}]

}

});