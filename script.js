
// Welcome message
console.log("Welcome to Jayasri's Portfolio!");

// Smooth scrolling
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(event) {
        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Project welcome
window.addEventListener('load', function() {
    console.log("Portfolio loaded successfully!");
});
