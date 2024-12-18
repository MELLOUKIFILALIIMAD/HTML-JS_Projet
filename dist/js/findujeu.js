const container = document.getElementById("lignes");
const shield = document.getElementById("shield");


/**
 * Génère plusieurs lignes depuis le centre de la page
 */
for (let i = 0; i < 600; i++) {
    const line = document.createElement("div"); // Crée un élément <div> à chaque itération
    line.classList.add("line"); // Ajoute une classe "line" à cet élément
    line.style.transform = `translate(-50%, -50%) rotate(${i * (360 / 300)}deg)`; // Répartit les lignes en cercle
    container.appendChild(line); // Ajoute le div à l'intérieur de l'élément "container"
}

// Ajout d'une lueur dorée autour du bouclier
setTimeout(() => {
    shield.style.boxShadow = "0 0 50px rgba(255, 215, 0, 1), 0 0 100px rgba(255, 215, 0, 0.5)";
}, 3000); // Lueur après 3 secondes

// Téléportation et interaction du bouclier
let hoverStartTime = null;

/**
 * Déplace le bouclier à un endroit aléatoire
 * @function teleportShield
 * @returns {void}
 */
function teleportShield() {
    const randomX = Math.random() * (window.innerWidth - 200);
    const randomY = Math.random() * (window.innerHeight - 200);
    shield.style.left = `${randomX}px`;
    shield.style.top = `${randomY}px`;
}

/**
 * Si la souris survole le bouclier plus que 200ms => bouclier se téléporte
 */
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

/**
 * Si la souris survole sans clicker le bouclier en moins de 200ms, bouclier se téléporte
 */
shield.addEventListener("mouseleave", () => {
    hoverStartTime = null;
});

/**
 * Redirection vers la dernière page si utilisateur clique sur le bouclier
 */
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