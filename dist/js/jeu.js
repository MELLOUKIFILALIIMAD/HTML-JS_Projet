// Fonction pour afficher la section sélectionnée et cacher le reste
function showContent(sectionId) {
    // Cacher toutes les sections
    const sections = document.querySelectorAll(".content-section");
    sections.forEach(section => (section.style.display = "none"));

    // Vérifier si la section demandée existe
    const selectedSection = document.getElementById(sectionId);

    if (selectedSection) {
        // Afficher la section demandée
        selectedSection.style.display = "block";

        // Sauvegarder la section actuelle dans sessionStorage
        sessionStorage.setItem("currentSection", sectionId);
    } else {
        console.error(`La section avec l'ID "${sectionId}" n'existe pas sur cette page.`);
    }
}


// Ajouter la fonction au scope global si nécessaire
window.showContent = showContent;

window.onload = function() {
    // Charger la dernière section visitée depuis sessionStorage
    const savedSection = sessionStorage.getItem("currentSection");

    // Vérifier si la section existe sur cette page
    const sectionExists = savedSection && document.getElementById(savedSection);

    if (sectionExists) {
        // Afficher la section sauvegardée
        showContent(savedSection);
    } else {
        // Par défaut, afficher une section disponible (par exemple "start-screen")
        showContent("start-screen");
    }
    // Charger le pseudo depuis localStorage
    const savedPseudo = localStorage.getItem("pseudo");

    if (savedPseudo) {
        // Mettre à jour tous les éléments de classe "pseudo"
        document.querySelectorAll(".pseudo").forEach(element => {
            element.textContent = savedPseudo;
        });
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const stats = ["Force", "Intelligence", "Agilité"]; // Tableau de noms de statistiques
    const HP = "Santé";

    const hpInput = document.getElementById(HP);
    const hpDisplay = document.getElementById(`${HP.toLowerCase()}Value`);
    const initialHP = localStorage.getItem(HP);
    hpInput.value = initialHP;
    hpDisplay.textContent = initialHP;


    // Mettre à jour la Santé basée sur la Force
    function updateHP(forceValue) {
        const newHP = 10 + (forceValue * 2); // HP de base = 10 et 2 HP additionels par point de Force
        hpInput.value = newHP;
        hpDisplay.textContent = newHP;
        localStorage.setItem(HP, newHP);
    }

    // Initialiser la Santé à base de la force initiale
    const initialForce = parseInt(document.getElementById("Force").value, 0);
    // Initialiser l'HP
    updateHP(initialForce);
    // Initialiser les stats
    stats.forEach(stat => {
        const input = document.getElementById(stat);
        const display = document.getElementById(`${stat.toLowerCase()}Value`);

        // Récupérer et appliquer la valeur stockée ou définir la valeur par défaut
        const storedValue = localStorage.getItem(stat) || 0;
        input.value = storedValue;
        display.textContent = storedValue;

        // Ajouter un écouteur d'événements pour mettre à jour l'affichage et sessionStorage
        input.addEventListener("input", () => {
            const value = parseInt(input.value, 0);
            display.textContent = value;
            localStorage.setItem(stat, value);

            // Si Force change, mettre à jour Santé
            if (stat === "Force") {
                updateHP(value);
            }
        });
    });

});