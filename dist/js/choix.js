import { initializeStats } from './stats.js'; // Importer la fonction
import { recommencer } from './jeu.js';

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
    }
}

recommencer.addEventListener("click", () => {
    showContent("next");
})

// Appeler les ids pour attribuer aux boutons le lien
const buttons = {
    Start: document.getElementById("Start"),
    Game: document.getElementById("Game"),
    Retour: document.getElementById("Retour"),
};

// Donner aux boutons la fonction pour clicker dessus et se diriger vers la page destinée
buttons.Start.addEventListener("click", () => showContent("game"));
buttons.Game.addEventListener("click", () => showContent("next"));
buttons.Retour.addEventListener("click", () => showContent("game"));

// Ajouter la fonction au scope global si nécessaire
window.showContent = showContent;

window.onload = function () {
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

    // Initialiser les stats quand le DOM est lancé complètement
    initializeStats(); // Appeler la fonction depuis stats.js
};
