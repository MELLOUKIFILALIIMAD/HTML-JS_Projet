import { initializeStats } from './stats.js'; // Importer la fonction

/**
 * Fonction pour afficher la section sélectionnée et cacher le reste.
 *
 * @function showContent
 * @param {string} sectionId - L'ID de la section à afficher.
 */
function showContent(sectionId) {
    // Cacher toutes les sections
    const sections = document.querySelectorAll(".content-section");
    sections.forEach(section => (section.style.display = "none"));

    // Vérifier si la section demandée existe
    const selectedSection = document.getElementById(sectionId);

    if (selectedSection) {
        // Afficher la section demandée
        selectedSection.style.display = "block";

        // Sauvegarder la section actuelle dans localStorage
        localStorage.setItem("currentSection1", sectionId);
    }
}

// Appeler les ids pour attribuer aux boutons le lien
const buttons = {
    Start: document.getElementById("Start"),
    Game: document.getElementById("Game"),
    Retour: document.getElementById("Retour"),
};

/**
 * Ajouter un événement à chaque bouton pour afficher la section correspondante.
 */
buttons.Start.addEventListener("click", () => showContent("game"));
buttons.Game.addEventListener("click", () => showContent("next"));
buttons.Retour.addEventListener("click", () => showContent("game"));

// Ajouter la fonction au scope global si nécessaire
window.showContent = showContent;

window.onload = function () {
    /**
     * Au chargement de la page, afficher la section sauvegardée ou une section par défaut.
     */


    // Charger la dernière section visitée depuis localStorage
    const savedSection = localStorage.getItem("currentSection1");

    // Vérifier si la section existe sur cette page
    const sectionExists = savedSection && document.getElementById(savedSection);

    if (sectionExists) {
        // Afficher la section sauvegardée
        showContent(savedSection);
    } else {
        // Par défaut, afficher une section disponible (par exemple "start-screen")
        showContent("start-screen");
    }

    /**
     * @constant
     * Récupérer le pseudo sauvegardé dans localStorage et l'appliquer si disponible.
     */
    const savedPseudo = localStorage.getItem("pseudo");

    if (savedPseudo) {
        // Mettre à jour tous les éléments de classe "pseudo"
        document.querySelectorAll(".pseudo").forEach(element => {
            element.textContent = savedPseudo;
        });
    }

    /**
     * Ajouter la fonction au chargement de la page
     */
    initializeStats(); // Appeler la fonction depuis stats.js
};
