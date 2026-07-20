console.log("Fitness Center Loaded");

document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".activity-card");

    cards.forEach((card) => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-15px) scale(1.03)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0) scale(1)";

        });

    });

});

function calculateBMI(){

    const height =
        parseFloat(document.getElementById("height").value);

    const weight =
        parseFloat(document.getElementById("weight").value);

    const result =
        document.getElementById("bmiResult");

    if(!height || !weight){

        result.innerHTML =
        "<span style='color:red;'>Please enter height and weight.</span>";

        return;

    }

    const bmi =
        weight / ((height / 100) * (height / 100));

    let category = "";

    if(bmi < 18.5){

        category = "Underweight";

    }

    else if(bmi < 25){

        category = "Normal Weight";

    }

    else if(bmi < 30){

        category = "Overweight";

    }

    else{

        category = "Obese";

    }

    result.innerHTML =

    `
        <div class="alert alert-success">

            <h4>Your BMI: ${bmi.toFixed(1)}</h4>

            <strong>${category}</strong>

        </div>
    `;

}