

/* =====================================================
                    BMI CALCULATOR
===================================================== */

async function calculateBMI() {

    let weight = parseFloat(
        document.getElementById("weight").value
    );

    let height = parseFloat(
        document.getElementById("height").value
    );

    let result = document.getElementById("result");


    if (
        weight <= 0 ||
        height <= 0 ||
        isNaN(weight) ||
        isNaN(height)
    ) {

        result.innerHTML =
            "Please enter valid weight and height.";

        return;
    }


    // Convert CM to Meter

    height = height / 100;


    try {

        const response = await fetch(
            "http://127.0.0.1:5000/api/bmi",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    weight: weight,
                    height: height
                })
            }
        );


        const data = await response.json();


        let bmi = data.bmi;

        let category = "";


        if (bmi < 18.5) {

            category = "Underweight";

        }

        else if (bmi < 25) {

            category = "Normal Weight";

        }

        else if (bmi < 30) {

            category = "Overweight";

        }

        else {

            category = "Obese";

        }


        result.innerHTML =
            "Your BMI is " +
            bmi.toFixed(1) +
            " — " +
            category;

    }

    catch (error) {

        result.innerHTML =
            "Unable to connect to Python backend.";

        console.error(error);

    }

}



/* =====================================================
                CONTACT FORMs
===================================================== */

const contactForm =
    document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        async function(event) {

            event.preventDefault();

            const formData = {
                name: contactForm.querySelector('[name="name"]').value,
                email: contactForm.querySelector('[name="email"]').value,
                goal: contactForm.querySelector('[name="goal"]').value,
                message: contactForm.querySelector('[name="message"]').value
            };

            try {

                const response = await fetch(
                    "http://127.0.0.1:5000/api/contact",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(formData)
                    }
                );

                const data = await response.json();

                if (response.ok && data.success) {

                    alert("Thank you! Your message has been submitted successfully.");

                    contactForm.reset();

                } else {

                    alert("Message could not be submitted.");

                }

            } catch (error) {

                alert("Unable to connect to Python backend.");

                console.error(error);

            }

        }
    );

}
console.log("Contact Form JavaScript is Working!");



/* =====================================================
                NEWSLETTER
===================================================== */

const newsletterForm =
    document.getElementById("newsletterForm");

if (newsletterForm) {

    newsletterForm.addEventListener(
        "submit",
        async function(event) {

            event.preventDefault();

            const email =
                document.getElementById("newsletterEmail").value;

            if (email.trim() === "") {

                alert("Please enter your email address.");
                return;

            }

            try {

                const response = await fetch(
                    "http://127.0.0.1:5000/api/newsletter",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            email: email
                        })
                    }
                );

                const data = await response.json();

                if (response.ok && data.success) {

                    alert("Thank you for subscribing to FitZone!");

                    newsletterForm.reset();

                } else {

                    alert(data.message);

                }

            } catch (error) {

                alert("Unable to connect to Python backend.");

                console.error(error);

            }

        }
    );

}




/* =====================================================
                PLAN BUTTONS
===================================================== */

const planButtons =
    document.querySelectorAll(".plan-btn");

planButtons.forEach(function(button) {

    button.addEventListener(
        "click",
        async function() {

            const planName =
                this.closest(".plan-card")
                .querySelector(".plan-name")
                .innerText.trim();

            console.log("Selected Plan: " + planName);

            try {

                const response = await fetch(
                    "http://127.0.0.1:5000/api/plan",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            plan_name: planName
                        })
                    }
                );

                const data = await response.json();

                if (response.ok && data.success) {

                    console.log("Plan saved successfully!");

                } else {

                    console.log("Plan could not be saved.");

                }

            } catch (error) {

                console.error("Backend connection error:", error);

            }

        }
    );

});
