function showMessage() {
    alert("Welcome to Bright Future Coaching Institute!");
}

document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.querySelector('#contactForm input[type="text"]').value;

    alert("Thank you, " + name + "! Your message has been submitted successfully.");

});