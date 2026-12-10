
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Mobile Menu
menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    menuBtn.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

// Close menu after clicking navigation link
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});

// Current Year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Download Resume
function downloadResume() {
    const link = document.createElement("a");

    link.href = "./Faik_Malek_Resume.pdf";
    link.download = "Faik_Malek_Resume.pdf";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
