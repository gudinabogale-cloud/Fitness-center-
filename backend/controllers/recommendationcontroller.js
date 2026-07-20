exports.generateRecommendation = (req,res)=>{

const {height,weight,goal}=req.body;

const bmi=(weight/((height/100)*(height/100))).toFixed(2);

let message="";

if(goal==="Weight Loss"){

message="30 minutes cardio + 1800 kcal/day diet.";

}else if(goal==="Muscle Gain"){

message="Strength training 5 days/week + high protein diet.";

}else{

message="Maintain current routine with balanced nutrition.";

}

res.json({

bmi,
message

});

};