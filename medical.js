// ===============================
// MedCare Hospital - script.js
// ===============================

// Welcome Message
window.addEventListener("load", function () {
    console.log("Welcome to MedCare Hospital");
});

// ===============================
// Smooth Scroll
// ===============================
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
        let target = this.getAttribute("href");

        if (target.startsWith("#")) {
            e.preventDefault();

            document.querySelector(target).scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// ===============================
// Appointment Button
// ===============================
const appointmentButtons = document.querySelectorAll(".book-btn");

appointmentButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        alert("Appointment Booking Page Coming Soon!");

    });

});

// ===============================
// Contact Form Validation
// ===============================
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {

            alert("Please fill all fields.");

            return;

        }

        alert("Message Sent Successfully!");

        contactForm.reset();

    });

}

// ===============================
// Appointment Form Validation
// ===============================
const appointmentForm = document.getElementById("appointmentForm");

if (appointmentForm) {

    appointmentForm.addEventListener("submit", function (e) {

        e.preventDefault();

        let patient = document.getElementById("patient").value.trim();
        let phone = document.getElementById("phone").value.trim();
        let doctor = document.getElementById("doctor").value;

        if (patient === "") {

            alert("Enter Patient Name");

            return;

        }

        if (phone.length != 10) {

            alert("Enter Valid Mobile Number");

            return;

        }

        if (doctor === "") {

            alert("Select Doctor");

            return;

        }

        alert("Appointment Booked Successfully!");

        appointmentForm.reset();

    });

}

// ===============================
// Scroll To Top Button
// ===============================
const topButton = document.getElementById("topBtn");

window.onscroll = function () {

    if (topButton) {

        if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {

            topButton.style.display = "block";

        } else {

            topButton.style.display = "none";

        }

    }

};

if (topButton) {

    topButton.addEventListener("click", function () {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

}

// ===============================
// Statistics Counter Animation
// ===============================
const counters = document.querySelectorAll(".counter");

counters.forEach(function (counter) {

    counter.innerText = "0";

    const updateCounter = function () {

        const target = +counter.getAttribute("data-target");

        const current = +counter.innerText;

        const increment = target / 100;

        if (current < target) {

            counter.innerText = Math.ceil(current + increment);

            setTimeout(updateCounter, 20);

        } else {

            counter.innerText = target;

        }

    };

    updateCounter();

});