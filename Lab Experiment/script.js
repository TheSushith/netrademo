
// Get the menu button and navigation bar

const menuToggle = document.getElementById("menuToggle");

const navbar = document.getElementById("navbar");


// Open and close the mobile navigation menu

menuToggle.addEventListener("click", function () {

    navbar.classList.toggle("active");

    const isOpen = navbar.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// Close menu after clicking a navigation link

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navbar.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// Restaurant order button demonstration

const orderButtons = document.querySelectorAll(".order-btn");

orderButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const restaurantName =
            button.closest(".restaurant-card")
            .querySelector("h3").textContent;

        alert("You selected " + restaurantName + "!");

    });

});
