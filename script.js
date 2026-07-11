var menuButton = document.getElementById("menuButton");
var navLinks = document.getElementById("navLinks");
var revealItems = document.querySelectorAll(".reveal");
var sectionItems = document.querySelectorAll(".section");
var navItems = document.querySelectorAll(".nav-links a");

menuButton.onclick = function () {
    navLinks.classList.toggle("show-menu");
};

for (var i = 0; i < navItems.length; i++) {
    navItems[i].onclick = function () {
        navLinks.classList.remove("show-menu");
    };
}

function showRevealItems() {
    for (var i = 0; i < revealItems.length; i++) {
        var windowHeight = window.innerHeight;
        var itemTop = revealItems[i].getBoundingClientRect().top;

        if (itemTop < windowHeight - 80) {
            revealItems[i].classList.add("show");
        }
    }
}

function setActiveLink() {
    var currentId = "";

    for (var i = 0; i < sectionItems.length; i++) {
        var sectionTop = sectionItems[i].offsetTop;

        if (window.scrollY >= sectionTop - 120) {
            currentId = sectionItems[i].getAttribute("id");
        }
    }

    for (var j = 0; j < navItems.length; j++) {
        navItems[j].classList.remove("active");

        if (navItems[j].getAttribute("href") == "#" + currentId) {
            navItems[j].classList.add("active");
        }
    }
}

window.onscroll = function () {
    showRevealItems();
    setActiveLink();
};

showRevealItems();
setActiveLink();
