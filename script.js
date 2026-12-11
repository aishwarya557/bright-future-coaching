
function showMessage() {
    alert("Welcome to Bright Future Coaching Institute!");
}

document.getElementById("contactForm").addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = document.querySelector('#contactForm input[type="text"]').value;
    const email = document.querySelector('#contactForm input[type="email"]').value;
    const message = document.querySelector("#contactForm textarea").value;

    const enquiry = {
        name: name,
        email: email,
        message: message
    };

    try {
        const response = await fetch("https://coaching-backend-production.up.railway.app/api/enquiries", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(enquiry)
        });

        if (response.ok) {
            alert("Thank you, " + name + "! Your enquiry has been saved successfully.");
            document.getElementById("contactForm").reset();
        } else {
            alert("Something went wrong. Please try again.");
        }

    } catch (error) {
        alert("Unable to connect to the server. Please try again later.");
        console.error(error);
    }

});
