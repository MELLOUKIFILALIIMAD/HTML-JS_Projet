/**
 * Fonction pour afficher la section sélectionnée et cacher le reste.
 *
 * @function showContent
 * @param {string} sectionId - L'ID de la section à afficher.
 * @returns {void} - ne retourne rien
 * @example
 * sectionId = Histoire
 * Output: [
 *  Section affichée = Histoire
 * ]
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
        localStorage.setItem("currentSection", sectionId);
    }
}

// Boutons de navigation
const buttons = {
    Accueil: document.getElementById("S1"),
    Histoire: document.getElementById("S2"),
    Aide: document.getElementById("S3"),
    Jeu: document.getElementById("S4"),
};

/**
 * Ajouter un événement à chaque bouton pour afficher la section correspondante.
 */
buttons.Accueil.addEventListener("click", () => showContent("Accueil"));
buttons.Histoire.addEventListener("click", () => showContent("Histoire"));
buttons.Aide.addEventListener("click", () => showContent("Aide"));
buttons.Jeu.addEventListener("click", () => showContent("Jeu"));

/**
 * Fonction pour désactiver les boutons de changement de section.
 * @function disableSectionButtons
 * @returns {void}
 */
function disableSectionButtons() {
    const buttons = document.querySelectorAll(".section-change-btn");
    buttons.forEach(button => {
        button.disabled = true;
    });
}

/**
 * Fonction pour activer les boutons de changement de section.
 * @function enableSectionButtons
 * @returns {void}
 */
function enableSectionButtons() {
    const buttons = document.querySelectorAll(".section-change-btn");
    buttons.forEach(button => {
        button.disabled = false;
    });
}

/**
 * Fonction pour appliquer le pseudo entré par l'utilisateur.
 * Met à jour les éléments avec la classe ".pseudo" et sauvegarde le pseudo dans localStorage.
 * @function applyPseudo
 * @returns {void}
 */
function applyPseudo() {
    const pseudo = document.getElementById("pseudoInput").value;
    document.querySelectorAll(".pseudo").forEach(element => {
        element.textContent = pseudo;
    });
    localStorage.setItem("pseudo", pseudo);

    // Activer les boutons de changement de section une fois le pseudo défini
    enableSectionButtons();
}

/**
 * Fonction pour retirer le pseudo défini par l'utilisateur.
 * Réinitialise le contenu des éléments et localStorage.
 * @function removePseudoµ
 * @returns {void}
 */
function removePseudo() {
    document.querySelectorAll(".pseudo").forEach(element => {
        element.textContent = ""; // Effacer le pseudo affiché
    });
    document.getElementById("pseudoInput").value = ""; // Effacer le champ d'input
    localStorage.clear();

    // Désactiver les boutons de changement de section
    disableSectionButtons();
}

// Pouvoir utiliser la commande showContent("IdSection") en console
window.showContent = showContent;

window.onload = function() {
    /**
     * Au chargement de la page, afficher la section sauvegardée ou une section par défaut.
     */

    // Récupérer l'identifiant de la section sauvegardée dans localStorage
    const savedSection = localStorage.getItem("currentSection");

    // Vérifier si la section existe sur cette page
    const sectionExists = savedSection && document.getElementById(savedSection);

    if (sectionExists) {
        // Afficher la section sauvegardée
        showContent(savedSection);
    } else {
        // Par défaut, afficher une section disponible (par exemple "Accueil")
        showContent("Accueil");
    }

    /**
     * Récupérer le pseudo sauvegardé dans localStorage et l'appliquer si disponible.
     */
    const savedPseudo = localStorage.getItem("pseudo");

    // Si un pseudo est sauvegardé, mettre à jour tous les éléments avec la classe ".pseudo"
    if (savedPseudo) {
        document.querySelectorAll(".pseudo").forEach(element => {
            element.textContent = savedPseudo;
        });

        // Si pseudo existe:
        enableSectionButtons();
    } else {
        // Si aucun pseudo défini:
        disableSectionButtons();
    }

    /**
     * Ajouter un écouteur d'événement pour la soumission du formulaire de pseudo.
     */
    document.getElementById("pseudoForm").addEventListener("submit", function(event) {
        event.preventDefault(); // Empêcher le comportement par défaut de soumission du formulaire
        applyPseudo();
        showContent("Histoire");
    });

    /**
     * Ajouter un écouteur d'événement pour réinitialiser le pseudo.
     */
    document.getElementById("resetPseudo").addEventListener("click", function(event) {
        event.preventDefault(); // Empêcher le comportement par défaut du bouton
        removePseudo();
        showContent("Accueil"); // Maintenir la page d'Accueil en cas de soucis
    });
};
