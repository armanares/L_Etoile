
import "./style.css";

import loadHome from "./home.js";
import loadMenu from "./menu.js";
import loadAbout from "./about.js";

// Select navigation buttons
const homeBtn = document.querySelector("#home-btn");
const menuBtn = document.querySelector("#menu-btn");
const aboutBtn = document.querySelector("#about-btn");

// Function to display the selected page
function showPage(page) {

    if (page === "home") {
        loadHome();
    }

    if (page === "menu") {
        loadMenu();
    }

    if (page === "about") {
        loadAbout();
    }

    // Highlight the active navigation button
    homeBtn.classList.toggle("active", page === "home");
    menuBtn.classList.toggle("active", page === "menu");
    aboutBtn.classList.toggle("active", page === "about");

    // Start the page from the top
    window.scrollTo(0, 0);
}

// Home button
homeBtn.addEventListener("click", () => {
    showPage("home");
});

// Menu button
menuBtn.addEventListener("click", () => {
    showPage("menu");
});

// About button
aboutBtn.addEventListener("click", () => {
    showPage("about");
});

// Handle the Check our menu button
document.querySelector("#content").addEventListener("click", (event) => {

    if (event.target.closest("#check-menu")) {
        showPage("menu");
    }

});

// Display homepage when website loads
showPage("home");

/*
import "./style.css";

import loadHome from "./home.js";
import loadMenu from "./menu.js";
import loadAbout from "./about.js";


const homeBtn = document.querySelector("#home-btn");
const menuBtn = document.querySelector("#menu-btn");
const aboutBtn = document.querySelector("#about-btn");


    // Highlight the active navigation button
    homeBtn.classList.toggle("active", page === "home");
    menuBtn.classList.toggle("active", page === "menu");
    aboutBtn.classList.toggle("active", page === "about");

    // Start the page from the top
    window.scrollTo(0, 0);

// Home button
homeBtn.addEventListener("click", () => {
    loadHome
    homeBtn.classList.toggle("active", page === "home");
    window.scrollTo(0, 0);
});

// Menu button
menuBtn.addEventListener("click", () => {
    loadMenu();
    menuBtn.classList.toggle("active", page === "menu");
    window.scrollTo(0, 0);

});

// About button
aboutBtn.addEventListener("click", () => {
    loadAbout();
    aboutBtn.classList.toggle("active", page === "about");
    window.scrollTo(0, 0);
});

// Handle the Check our menu button
document.querySelector("#content").addEventListener("click", (event) => {

    if (event.target.closest("#check-menu")) {
        showPage("menu");
    }

});

// Display homepage when website loads
showPage("home");

*/