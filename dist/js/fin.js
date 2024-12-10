const lignesSection = document.getElementById("lignes");
const shieldSection = document.getElementById("shield");
const header = document.querySelector("header");

// Verifie si l'element existe
const isVisible = (element) => {
    return element && element.offsetParent !== null; // Confirmer que l'élément existe et est visible
};

// Lorsque l'une des sections est visible, modifiez les styles du header
if (isVisible(lignesSection) || isVisible(shieldSection)) {
    header.style.padding = "0";
    header.style.display = "none";
}

const container = document.getElementById("lignes");
const shield = document.getElementById("shield");

// Génère plusieurs lignes depuis le centre
for (let i = 0; i < 600; i++) {
    const line = document.createElement("div");
    line.classList.add("line");
    line.style.transform = `translate(-50%, -50%) rotate(${i * (360 / 300)}deg)`; // Répartit les lignes en cercle
    container.appendChild(line);
}

// Ajout d'une lueur dorée autour du bouclier
setTimeout(() => {
    shield.style.boxShadow = "0 0 50px rgba(255, 215, 0, 1), 0 0 100px rgba(255, 215, 0, 0.5)";
}, 3000); // Lueur après 3 secondes

// Téléportation et interaction du bouclier
let hoverStartTime = null;

// Déplace le bouclier à un endroit aléatoire
function teleportShield() {
    const randomX = Math.random() * (window.innerWidth - 200);
    const randomY = Math.random() * (window.innerHeight - 200);
    shield.style.left = `${randomX}px`;
    shield.style.top = `${randomY}px`;
}

// Si la souris survole trop longtemps, téléporte le bouclier
shield.addEventListener("mouseenter", () => {
    hoverStartTime = Date.now();

    setTimeout(() => {
        const hoverDuration = Date.now() - hoverStartTime;

        // Si la souris est encore sur le bouclier après 200ms, téléporte
        if (hoverDuration >= 200) {
            teleportShield();
        }
    }, 200);
});

// Si la souris quitte le bouclier avant 200ms, réinitialise
shield.addEventListener("mouseleave", () => {
    hoverStartTime = null;
});

// Redirection si l'utilisateur clique sur le bouclier
shield.addEventListener("click", () => {
    const hoverDuration = hoverStartTime ? Date.now() - hoverStartTime : 0;

    // Si cliqué avant que le bouclier ne se téléporte, redirige
    if (hoverDuration < 200) {
        for (let i = 0; i < 1500; i++) {
            const line = document.createElement("div");
            line.classList.add("line");
            line.style.transform = `translate(-50%, -50%) rotate(${i * (360 / 3000)}deg)`; // Répartit les lignes en cercle
            container.appendChild(line);
        }

        const shield = document.getElementById("shield");
        shield.style.display = "none"; // Bouclier disparait quand il est cliqué

        // Redirige vers la page finale après un délai
        setTimeout(() => {
            window.location.href = "../html/fin.html"; // Remplace par la page finale
        }, 2000); // Délai pour que l'animation soit visible
    }
});

// Initialisation de la position du bouclier
teleportShield();