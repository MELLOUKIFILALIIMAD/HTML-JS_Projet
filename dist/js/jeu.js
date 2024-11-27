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
        sessionStorage.setItem("currentSection", sectionId);
    } else {
        console.error(`La section avec l'ID "${sectionId}" n'existe pas sur cette page.`);
    }
}

function alertejeu(event) {
    event.preventDefault();
    const Commencer = document.getElementById("Commencer");
    if (Commencer) {
        alert("Utilisez les flèches pour bouger votre personnage, Evitez les lasers!");
    }
}

function alertejeu1(event) {
    event.preventDefault();
    const Jeu1 = document.getElementById("jeu1alerte");
    if (Jeu1) {
        alert("Quel dommage! Vous devez maintenant finir le jeu si vous ne voulez pas perdre des points de vie! Et vous ne pouvez pas revenir en arrière !");
    }
}

function verifierReponse(event) {
    event.preventDefault(); // Empêche la soumission par défaut du formulaire
    const userAnswer = document.getElementById("reponse").value.trim().toLowerCase();
    const correctAnswer = "souffle";

    if (userAnswer === correctAnswer) {
        alert("Bravo ! Bonne réponse.");
        showContent("accesjeu"); // Change de section
    } else {
        alert("Mauvaise réponse. Essayez encore !");
        document.getElementById("indice").style.display = "block"; // Affiche l'indice
    }
}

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
    form.addEventListener("submit", verifierReponse);

    const commencer = document.getElementById("Commencer");
    commencer.addEventListener("click", alertejeu);

    const jeu1 = document.getElementById("jeu1alerte");
    jeu1.addEventListener("click", alertejeu1);
};