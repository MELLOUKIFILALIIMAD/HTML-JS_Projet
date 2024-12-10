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
    } else {
        console.error(`La section avec l'ID "${sectionId}" n'existe pas sur cette page.`);
    }
}

function recommencer(){
    const recommencerjeu = document.getElementById("recommencer");
    if (recommencerjeu) {
        alert("Vous êtes mort, vous devez maintenant recommencer depuis le debut. Veuillez choisir vos stats.");
        alert("Veuillez choisir different statistiques");
        return recommencerjeu;
    }
    return null;
}

// Appeler les ids pour attribuer aux boutons le lien
const buttons = {
    Debut: document.getElementById("Debut"),
    Portes: document.getElementById("Portes"),
    jeu1alerte: document.getElementById("jeu1alerte"),
    Jeu2: document.getElementById("Jeu2"),
    Begin: document.getElementById("Begin"),
    Retour1: document.getElementById("Retour1"),
    Retour2: document.getElementById("Retour2"),
    Retour3: document.getElementById("Retour3"),
    Retour4: document.getElementById("Retour4"),
    Fin: document.getElementById("Fin")
};

// Donner aux boutons la fonction pour clicker dessus et se diriger vers la page destinée
buttons.Debut.addEventListener("click", () => showContent("donjon"));
buttons.Portes.addEventListener("click", () => showContent("porte"));
buttons.jeu1alerte.addEventListener("click", () => showContent("jeu1"));
buttons.Jeu2.addEventListener("click", () => showContent("accesjeu"));
buttons.Begin.addEventListener("click", () => showContent("jeu"));
buttons.Retour1.addEventListener("click", () => showContent("prologue"));
buttons.Retour2.addEventListener("click", () => showContent("donjon"));
buttons.Retour3.addEventListener("click", () => showContent("porte"));
buttons.Retour4.addEventListener("click", () => showContent("accesjeu"));
buttons.Fin.addEventListener("click", () => showContent("finjeu"));



// Alerte message pour afficher quels touches utiliser pour jouer
function alertejeu(event) {
    event.preventDefault();
    const Commencer = document.getElementById("Commencer");
    if (Commencer) {
        alert("Utilisez les flèches pour bouger votre personnage, Evitez les lasers!");
        alert("Survivez 60 secondes pour réussir.");
    }
}

// Alerte message pour afficher que l'utilisateur a choisi la porte piege
function alertejeu1(event) {
    event.preventDefault();
    const Jeu1 = document.getElementById("jeu1alerte");
    if (Jeu1) {
        alert("Quel dommage! Vous devez maintenant finir le jeu si vous ne voulez pas perdre des points de vie! Et vous ne pouvez pas revenir en arrière !");
    }
}

// fonction pour pouvoir entrer la bonne réponse, si cela est vrai passe au jeu sinon affiche l'indice et message d'alerte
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

function pagechoix() {
    const choix = document.getElementById("pagechoix");
    if (choix) {
        sessionStorage.clear();
    }
}


document.addEventListener("DOMContentLoaded", () => {
    sessionStorage.clear(); // vide les données stockées dans le sessionStorage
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

    const choix = document.getElementById("pagechoix");
    choix.addEventListener("click", pagechoix);

    const form = document.getElementById("RéponseForm");
    form.addEventListener("submit", verifierReponse);

    const commencer = document.getElementById("Commencer");
    commencer.addEventListener("click", alertejeu);

    const jeu1 = document.getElementById("jeu1alerte");
    jeu1.addEventListener("click", alertejeu1);

    const recommencerlejeu = document.getElementById("recommencer");
    recommencerlejeu.addEventListener("click", recommencer);
};