const nutritionForm = document.getElementById("nutritionForm");
const nutritionTable = document.getElementById("nutritionTable");

nutritionForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const mealType = document.getElementById("mealType").value;
    const foodName = document.getElementById("foodName").value;
    const calories = document.getElementById("calories").value;
    const protein = document.getElementById("protein").value;

    const response = await fetch("http://localhost:5000/api/nutrition", {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify({

            mealType,
            foodName,
            calories,
            protein

        })

    });

    if (response.ok) {

        alert("Meal Saved");

        nutritionForm.reset();

        loadMeals();

    }

});

async function loadMeals() {

    const response = await fetch("http://localhost:5000/api/nutrition");

    const data = await response.json();

    nutritionTable.innerHTML = "";

    data.forEach(item => {

        nutritionTable.innerHTML += `

        <tr>

            <td>${item.id}</td>

            <td>${item.mealType}</td>

            <td>${item.foodName}</td>

            <td>${item.calories}</td>

            <td>${item.protein}</td>

            <td>

                <button class="btn btn-danger btn-sm">

                    Delete

                </button>

            </td>

        </tr>

        `;

    });

}

loadMeals();

async function loadMeals() {

    const response = await fetch("http://localhost:5000/api/nutrition");

    const data = await response.json();

    nutritionTable.innerHTML = "";

    data.forEach(item => {

        nutritionTable.innerHTML += `

        <tr>

        <td>${item.id}</td>

        <td>${item.mealType}</td>

        <td>${item.foodName}</td>

        <td>${item.calories}</td>

        <td>${item.protein}</td>

        <td>

        <button
        class="btn btn-warning btn-sm"
        onclick="editMeal(${item.id},
        '${item.mealType}',
        '${item.foodName}',
        ${item.calories},
        ${item.protein})">

        Edit

        </button>

        <button
        class="btn btn-danger btn-sm"
        onclick="deleteMeal(${item.id})">

        Delete

        </button>

        </td>

        </tr>

        `;

    });

}

async function editMeal(id, mealType, foodName, calories, protein){

    document.getElementById("mealType").value = mealType;
    document.getElementById("foodName").value = foodName;
    document.getElementById("calories").value = calories;
    document.getElementById("protein").value = protein;

    nutritionForm.onsubmit = async(e)=>{

        e.preventDefault();

        await fetch(`http://localhost:5000/api/nutrition/${id}`,{

            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                mealType:mealType.value,
                foodName:foodName.value,
                calories:calories.value,
                protein:protein.value

            })

        });

        alert("Meal Updated");

        nutritionForm.reset();

        loadMeals();

    }

}

async function deleteMeal(id){

    if(!confirm("Delete this meal?")) return;

    await fetch(`http://localhost:5000/api/nutrition/${id}`,{

        method:"DELETE"

    });

    alert("Meal Deleted");

    loadMeals();

}