Idée de Projet de fin d'année: La Quête du Magicien

Résumé de l'Histoire
Dans un royaume autrefois prospère, une légende évoque un bouclier sacré capable de restaurer la paix et l'abondance. Ce bouclier est caché dans la mystérieuse Forêt des Brumes, un lieu rempli de dangers et de choix déterminants. En tant que jeune mage ou magicienne, tu es déterminé(e) à retrouver cet artefact précieux. À l’entrée de la forêt, trois chemins se présentent à toi :

Le Chemin des Ombres : Un chemin rapide, mais truffé de créatures redoutables.
Le Sentier Lumineux : Un parcours qui semble sûr, mais qui est souvent le repaire de bandits.
La Voie des Ancêtres : Un sentier ancien et mystérieux, riche en secrets.
Chaque chemin offre des défis uniques qui influenceront ton aventure. Au terme de ton périple, tu devras affronter un Gardien magique au Temple des Brumes pour tenter de récupérer le bouclier et ramener la paix au royaume.

Idée de Mini-Jeu
Mini-Jeu : Évasion de la Caverne

Mécanique : Lorsque le joueur progresse dans l'histoire et atteint la caverne mystérieuse, il doit choisir entre deux entrées : gauche ou droite. Chaque entrée a ses propres conséquences :

Entrée de gauche : Le joueur active un piège qui lui inflige des dégâts. Il devra alors naviguer avec prudence pour éviter de perdre des points de santé.

Entrée de droite : Le joueur découvre un parchemin magique, mais il doit faire preuve de ruse pour le récupérer en évitant les dangers présents.

Le succès ou l'échec dans le mini-jeu influencera l’état du personnage, notamment les points de santé et la possibilité d’acquérir des objets, affectant ainsi les choix futurs dans l'aventure.

Utilisation du Formulaire Initial et Stockage de l'État du Jeu
Le formulaire initial sera utilisé pour personnaliser le personnage du joueur en fonction de ses caractéristiques principales (force, intelligence, agilité). Voici comment cela fonctionnera :

Formulaire Initial : À l’entrée du jeu, le joueur remplira un formulaire pour sélectionner son personnage et ses caractéristiques. Il choisira une classe (mage ou magicienne) et définira une spécialisation (force, intelligence ou agilité). Ces choix détermineront les options disponibles durant l'aventure.

Stockage de l'État du Jeu :

Session Storage : L'état du jeu (caractéristiques du personnage, choix effectués, points de santé, objets récupérés) sera stocké dans le sessionStorage du navigateur. Cela permettra de conserver les données même si le joueur navigue entre les différentes pages ou sections du jeu.
Mise à jour dynamique : À chaque étape clé, le jeu mettra à jour les informations dans le sessionStorage. Si le joueur revient en arrière ou recharge la page, il pourra reprendre là où il s'est arrêté.
Récupération de l'état : Lors du chargement d'une nouvelle page, le jeu lira les données stockées pour afficher les choix et les conséquences de manière appropriée.
Cette approche permet d’offrir une expérience interactive fluide, où les choix du joueur ont un impact direct sur l’aventure, tout en garantissant que les informations essentielles sont préservées tout au long du jeu.

