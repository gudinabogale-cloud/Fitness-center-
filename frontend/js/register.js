const form = document.getElementById("registerForm");

form.addEventListener("submit", async(e)=>{

    e.preventDefault();

    const response = await fetch(

        "http://localhost:5000/api/auth/register",

        {

            method:"POST",

            headers:{

                "Content-Type":"application/json"

            },

            body:JSON.stringify({

                fullname:fullname.value,

                email:email.value,

                password:password.value

            })

        }

    );

    const data = await response.json();

    alert(data.message);

});