// Fonction pour afficher la section sélectionnée et cacher le reste
// Fonction redondante mais pas d'autre solution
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

// Ajouter un eventlistener à chaque bouton
buttons.Accueil.addEventListener("click", () => showContent("Accueil"));
buttons.Histoire.addEventListener("click", () => showContent("Histoire"));
buttons.Aide.addEventListener("click", () => showContent("Aide"));
buttons.Jeu.addEventListener("click", () => showContent("Jeu"));

// Fonction pour désactiver les boutons de changement de section
function disableSectionButtons() {
    const buttons = document.querySelectorAll(".section-change-btn");
    buttons.forEach(button => {
        button.disabled = true;
    });
}

// Fonction pour activer les boutons de changement de section
function enableSectionButtons() {
    const buttons = document.querySelectorAll(".section-change-btn");
    buttons.forEach(button => {
        button.disabled = false;
    });
}

function applyPseudo() {
    const pseudo = document.getElementById("pseudoInput").value;
    document.querySelectorAll(".pseudo").forEach(element => {
        element.textContent = pseudo;
    });
    localStorage.setItem("pseudo", pseudo); // Save the pseudo to localStorage

    // Activer les boutons de changement de section une fois le pseudo défini
    enableSectionButtons();
}

function removePseudo() {
    document.querySelectorAll(".pseudo").forEach(element => {
        element.textContent = ""; // Effacer le pseudo affiché
    });
    document.getElementById("pseudoInput").value = ""; // Effacer le champs d'input
    localStorage.clear(); // Réinitialiser le localStorage quand le bouton est clické

    // Désactiver les boutons de changement de section
    disableSectionButtons();
}

// Attachez explicitement des fonctions à l'objet window si nécessaire globalement
window.showContent = showContent;

window.onload = function() {
    // Récupérer l'identifiant de la section sauvegardée dans localStorage
    const savedSection = localStorage.getItem("currentSection");

    // Vérifier si la section existe sur cette page
    const sectionExists = savedSection && document.getElementById(savedSection);

    if (sectionExists) {
        // Afficher la section sauvegardée
        showContent(savedSection);
    } else {
        // Par défaut, afficher une section disponible (par exemple "start-screen")
        showContent("Accueil");
    }
    // Récupérer le pseudo sauvegardé dans localStorage
    const savedPseudo = localStorage.getItem("pseudo");

    // Si un pseudo est sauvegardé, mettre à jour tous les éléments avec l'id "pseudo" pour afficher ce pseudo
    if (savedPseudo) {
        document.querySelectorAll(".pseudo").forEach(element => {
            element.textContent = savedPseudo;
        });

        // Activer les boutons de changement de section si le pseudo existe
        enableSectionButtons();
    } else {
        // Désactiver les boutons de changement de section si aucun pseudo n'est défini
        disableSectionButtons();
    }

    // Ajouter un écouteur d'événement pour la soumission du formulaire
    document.getElementById("pseudoForm").addEventListener("submit", function(event) {
        event.preventDefault(); // Empêcher le comportement par défaut de soumission du formulaire
        applyPseudo(); // Appeler la fonction pour appliquer et sauvegarder le pseudo
        showContent("Histoire"); // Afficher la section 'Histoire'
    });

    document.getElementById("resetPseudo").addEventListener("click", function(event) {
        event.preventDefault(); // Empêcher le comportement par défaut du bouton
        removePseudo(); // Supprimer le pseudo
        showContent("Accueil"); // Maintenir la page d'Accueil en cas de soucis
    });
};
