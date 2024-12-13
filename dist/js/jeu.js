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

// Donner aux boutons la fonction pour clicker dessus et se diriger vers la page destinée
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


// Alerte message pour afficher quels touches utiliser pour jouer
function alertejeu(event) {
    event.preventDefault();
    const Commencer = document.getElementById("jeu2");
    if (Commencer) {
        alert("Utilisez les flèches pour bouger votre personnage, Evitez les lasers!");
        alert("Survivez 60 secondes pour réussir.");
    }
}

// Alerte message pour afficher que l'utilisateur a choisi la porte piege
function alertejeu1(event) {
    event.preventDefault();
    const Jeu1 = document.getElementById("jeu1");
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
        showContent("chapitre3"); // Change de section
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

    const commencer = document.getElementById("jeu2");
    commencer.addEventListener("click", alertejeu);

    const jeu1 = document.getElementById("jeu1");
    jeu1.addEventListener("click", alertejeu1);

    const recommencerlejeu = document.getElementById("recommencer");
    recommencerlejeu.addEventListener("click", recommencer);
};