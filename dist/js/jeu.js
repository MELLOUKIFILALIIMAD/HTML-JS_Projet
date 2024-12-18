/**
 * Fonction pour afficher la section sélectionnée et cacher le reste.
 *
 * @function showContent
 * @param {string} sectionId - L'ID de la section à afficher.
 * @returns {void}
 */
function showContent(sectionId) {
    // Cacher toutes les sections
    const sections = document.querySelectorAll(".section");
    sections.forEach(section => (section.style.display = "none"));

    // Vérifier si la section demandée existe
    const selectedSection = document.getElementById(sectionId);

    if (selectedSection) {
        // Afficher la section demandée
        selectedSection.style.display = "block";

        // Sauvegarder la section actuelle dans sessionStorage
        sessionStorage.setItem("currentSection2", sectionId);
    }
}

/**
 * Retourner à la page de choix quand l'utilisateur perd au jeu
 * @function recommencer
 * @returns {null} {void}
 */
function recommencer(){
    const recommencerjeu = document.getElementById("recommencer");
    if (recommencerjeu) {
        alert("Vous êtes mort, vous devez maintenant recommencer depuis le debut. Veuillez choisir vos stats.");
    }
    return null;
}

/**
 * @constant {Object} buttons
 * @property {HTMLElement} Debut - Bouton pour continuer vers Introduction
 * @property {HTMLElement} commencer - Bouton pour commencer chapitre1
 * @property {HTMLElement} chemin1 - Bouton pour aller au chemin 1
 * @property {HTMLElement} chemin2 - Bouton pour aller au chemin 2
 * @property {HTMLElement} jeu1 - Bouton pour commencer le jeu 1
 * @property {HTMLElement} jeu2 - Bouton pour commencer le jeu 2
 * @property {HTMLElement} Retour1 - Bouton pour retourner vers Prologue
 * @property {HTMLElement} Retour2 - Bouton pour retourner vers Introduction
 * @property {HTMLElement} Retour3 - Bouton pour retourner vers le chapitre 1.5
 * @property {HTMLElement} Fin - Bouton pour le chapitre final
 */
const buttons = {
    Debut: document.getElementById("Debut"),
    commencer: document.getElementById("Commencer"),
    chemin1: document.getElementById("chemin1"),
    chemin2: document.getElementById("chemin2"),
    jeu1: document.getElementById("jeu1"),
    jeu2: document.getElementById("jeu2"),
    Retour1: document.getElementById("Retour1"),
    Retour2: document.getElementById("Retour2"),
    Retour3: document.getElementById("Retour3"),
    Fin: document.getElementById("Fin"),
};

/**
 * Donner aux boutons la fonction pour clicker dessus et se diriger vers la page destinée
 */
buttons.Debut.addEventListener("click", () => showContent("introduction"));
buttons.commencer.addEventListener("click", () => showContent("chapitre1"));
buttons.chemin1.addEventListener("click", () => showContent("chapitre1.5"));
buttons.chemin2.addEventListener("click", () => showContent("Defaite"));
buttons.jeu1.addEventListener("click", () => showContent("chapitre2"));
buttons.jeu2.addEventListener("click", () => showContent("chapitre3"));
buttons.Retour1.addEventListener("click", () => showContent("prologue"));
buttons.Retour2.addEventListener("click", () => showContent("introduction"));
buttons.Retour3.addEventListener("click", () => showContent("chapitre1.5"));
buttons.Fin.addEventListener("click", () => showContent("chapitre4"));


/**
 * Affiche une alerte expliquant les touches à utiliser pour jouer.
 *
 * @function alertejeu
 * @param {Event} event - L'événement déclenché (prévention du comportement par défaut).
 * @returns {void}
 */
function alertejeu(event) {
    event.preventDefault();
    const Commencer = document.getElementById("jeu2");
    if (Commencer) {
        // Alerte message pour afficher quels touches utiliser pour jouer
        alert("Utilisez les flèches pour bouger votre personnage, Evitez les lasers!");
        alert("Survivez 30 secondes pour réussir.");
    }
}

/**
 * Alerte message pour afficher que l'utilisateur a choisi la porte piege
 *
 * @function alertejeu1
 * @param {Event} event - L'événement déclenché (prévention du comportement par défaut).
 * @returns {void}
 */
function alertejeu1(event) {
    event.preventDefault();
    const Jeu1 = document.getElementById("jeu1");
    if (Jeu1) {
        alert("Quel dommage! Vous devez maintenant finir le jeu si vous ne voulez pas perdre des points de vie! Et vous ne pouvez pas revenir en arrière !");
    }
}

/**
 * Fonction pour pouvoir entrer la bonne réponse, si cela est vrai passe au jeu sinon affiche l'indice et message d'alerte
 *
 * @function verifierReponse
 * @param {Event} event - L'événement déclenché (prévention du comportement par défaut).
 * @returns {void}
 */
function verifierReponse(event) {
    event.preventDefault(); // Empêche la soumission par défaut du formulaire
    const userAnswer = document.getElementById("reponse").value.trim().toLowerCase(); // Transforme les majuscules en minuscules pour la réponse
    const correctAnswer = "souffle";

    if (userAnswer === correctAnswer) {
        alert("Bravo ! Bonne réponse.");
        showContent("chapitre3"); // Change de section si reponse correcte
    } else {
        alert("Mauvaise réponse. Essayez encore !");
        document.getElementById("indice").style.display = "block"; // Affiche l'indice si reponse fausse
    }
}

/**
 * Quand la page est chargé, vider le sessionStorage
 * @example
 * Eviter les problèmes de retour page (defaite)
 */
document.addEventListener("DOMContentLoaded", () => {
    sessionStorage.clear();
});

window.showContent = showContent;

window.onload = function() {
    // Charger la dernière section visitée depuis sessionStorage
    const savedSection = sessionStorage.getItem("currentSection2");

    // Vérifier si la section existe sur cette page
    const sectionExists = savedSection && document.getElementById(savedSection);

    if (sectionExists) {
        // Afficher la section sauvegardée
        showContent(savedSection);
    } else {
        showContent("prologue");
    }
    // Charger le pseudo depuis localStorage
    const savedPseudo = localStorage.getItem("pseudo");

    if (savedPseudo) {
        // Mettre à jour tous les éléments de classe "pseudo"
        document.querySelectorAll(".pseudo").forEach(element => {
            element.textContent = savedPseudo;
        });
    }

    const form = document.getElementById("RéponseForm");
    form.addEventListener("submit", verifierReponse); // Appuyer sur Entrer pour passer à la suite

    const commencer = document.getElementById("jeu2");
    commencer.addEventListener("click", alertejeu); // Clicker sur le bouton pour afficher l'alerte

    const jeu1 = document.getElementById("jeu1");
    jeu1.addEventListener("click", alertejeu1); // idem

    const recommencerlejeu = document.getElementById("recommencer");
    recommencerlejeu.addEventListener("click", recommencer); // idem
};