
// NIVARE HOME PAGE JAVASCRIPT

document.addEventListener("DOMContentLoaded", () => {

    // Burger image animation interaction
    const burger = document.querySelector(".burger-image");

    if (burger) {
        burger.addEventListener("click", () => {
            burger.classList.toggle("burger-active");
        });
    }

    // Explore Menu button
    const exploreBtn = document.querySelector(".explore");

    if (exploreBtn) {
        exploreBtn.addEventListener("click", (event) => {
            event.preventDefault();
            window.location.href = "menu.html";
        });
    }

    // Create Your Meal button
    const createBtn = document.querySelector(".create");

    if (createBtn) {
        createBtn.addEventListener("click", (event) => {
            event.preventDefault();
            window.location.href = "designer.html";
        });
    }

    console.log("NIVARÉ Home Page Loaded Successfully!");

});
