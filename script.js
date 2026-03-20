// ================= ANIMAÇÃO =================
const elementos = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    const topo = window.scrollY + window.innerHeight;

    elementos.forEach(sec => {
        if (topo > sec.offsetTop + 100) {
            sec.style.opacity = 1;
            sec.style.transform = "translateY(0)";
        }
    });
});

elementos.forEach(sec => {
    sec.style.opacity = 0;
    sec.style.transform = "translateY(50px)";
    sec.style.transition = "all 0.6s ease";
});

// ================= DARK MODE =================
const toggle = document.getElementById("darkModeToggle");

// carregar preferência salva
if (localStorage.getItem("dark-mode") === "true") {
    document.body.classList.add("dark-mode");
    toggle.textContent = "☀️";
}

toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    // salvar preferência
    localStorage.setItem("dark-mode", isDark);

    // trocar ícone
    toggle.textContent = isDark ? "☀️" : "🌙";
});