/* =====================================================
   NEXIQVERSE — QUIZVERSE ENGINE
   20 DOMAINES | 3 DIFFICULTÉS | 360 QUESTIONS
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // =================================================
    // 1. RÉCUPÉRATION DES ÉLÉMENTS HTML
    // =================================================

    const splashScreen = document.getElementById("splash-screen");

    const playButton = document.getElementById("play-button");
    const exploreButton = document.getElementById("explore-button");

    const quizButton = document.getElementById("quizverse-button");
    const duelButton = document.getElementById("duels-button");
    const tournamentButton = document.getElementById("tournaments-button");
    const competitionButton = document.getElementById("competitions-button");

    const difficultyScreen = document.getElementById("difficulty-screen");
    const questionScreen = document.getElementById("quiz-question-screen");
    const resultScreen = document.getElementById("quiz-result-screen");
    const challengeModeBanner = document.getElementById("challenge-mode-banner");
    const challengeResultSummary = document.getElementById("challenge-result-summary");
    const quizResultTitle = document.getElementById("quiz-result-title");
    const quizSectionHeading = document.querySelector("#quizverse-game .section-heading h2");
    const quizTopBar = document.querySelector(".quiz-top-bar");
    const quizProgressContainer = document.querySelector(".progress-container");
    const questionCard = document.querySelector("#quiz-question-screen .question-card");
    const challengeSetup = document.getElementById("challenge-setup");
    const challengeSetupTitle = document.getElementById("challenge-setup-title");
    const multiplayerPlayerName = document.getElementById("multiplayer-player-name");
    const roomConnectControls = document.getElementById("room-connect-controls");
    const createRoomButton = document.getElementById("create-room-button");
    const joinRoomButton = document.getElementById("join-room-button");
    const joinRoomCode = document.getElementById("join-room-code");
    const multiplayerConfigHelp = document.getElementById("multiplayer-config-help");
    const roomLobby = document.getElementById("room-lobby");
    const roomCodeDisplay = document.getElementById("room-code-display");
    const roomLobbyStatus = document.getElementById("room-lobby-status");
    const roomTeamRoster = document.getElementById("room-team-roster");
    const startOnlineGameButton = document.getElementById("start-online-game-button");
    const onlineDifficultyButtons = document.querySelectorAll(".online-difficulty-button");
    const onlineDifficultyStatus = document.getElementById("online-difficulty-status");
    const levelProgression = document.getElementById("level-progression");
    const levelProgressionStatus = document.getElementById("level-progression-status");
    const startNextLevelButton = document.getElementById("start-next-level-button");
    const multiplayerError = document.getElementById("multiplayer-error");
    const buzzerPanel = document.getElementById("buzzer-panel");
    const buzzerStatus = document.getElementById("buzzer-status");
    const buzzerButtons = document.querySelectorAll(".buzzer-button");
    const buzzerPlayerOne = document.getElementById("buzzer-player-one");
    const buzzerPlayerTwo = document.getElementById("buzzer-player-two");
    const buzzerAnswerForm = document.getElementById("buzzer-answer-form");
    const buzzerAnswerInput = document.getElementById("buzzer-answer-input");

    const difficultyButtons = document.querySelectorAll(".difficulty-button");
    const difficultyProgressLabels =
        document.querySelectorAll(".difficulty-progress");
    const levelAvailabilityNote = document.getElementById("level-availability-note");
    const levelResumePanel = document.getElementById("level-resume-panel");
    const levelResumeStatus = document.getElementById("level-resume-status");
    const continueLevelButton = document.getElementById("continue-level-button");
    const restartProgressionButton =
        document.getElementById("restart-progression-button");
    const levelResultSummary = document.getElementById("level-result-summary");

    const questionNumber = document.getElementById("question-number");
    const quizScore = document.getElementById("quiz-score");
    const quizTimer = document.getElementById("quiz-timer");
    const progressBar = document.getElementById("quiz-progress-bar");

    const questionText = document.getElementById("quiz-question");
    const answersContainer = document.getElementById("quiz-answers");
    const feedback = document.getElementById("quiz-feedback");

    const hintButton = document.getElementById("hint-button");
    const hintBox = document.getElementById("hint-box");
    const hintText = document.getElementById("hint-text");
    const nextHintButton = document.getElementById("next-hint-button");
    const revealAnswerButton = document.getElementById("reveal-answer-button");

    const nextQuestionButton = document.getElementById("next-question-button");

    const finalScore = document.getElementById("final-score");
    const restartButton = document.getElementById("restart-quiz-button");
    const backToGamesButton = document.getElementById("back-to-games-button");
    const backToGamesFromDifficultyButton =
        document.getElementById("back-to-games-from-difficulty-button");

    const languageButton = document.getElementById("language-button");
    const languageSelect = document.getElementById("language-select");
    const profileButton = document.getElementById("profile-button");
    const editProfileButton = document.getElementById("edit-profile");
    const competitionSectionButton = document.getElementById("competition-button");
    const tournamentSectionButton = document.getElementById("start-tournament-button");
    const accountEmail = document.getElementById("account-email");
    const accountPassword = document.getElementById("account-password");
    const signInButton = document.getElementById("sign-in-button");
    const createAccountButton = document.getElementById("create-account-button");
    const signOutButton = document.getElementById("sign-out-button");
    const accountStatus = document.getElementById("account-status");
    const heroPlayerXp = document.getElementById("hero-player-xp");
    const rankingPlayerXp = document.getElementById("ranking-player-xp");
    const profilePlayerXp = document.getElementById("profile-player-xp");
    const profilePlayerPoints = document.getElementById("profile-player-points");
    const profileSetupOverlay = document.getElementById("profile-setup-overlay");
    const profileSetupForm = document.getElementById("profile-setup-form");
    const profileDisplayName = document.getElementById("profile-display-name");
    const profileAvatarChoice = document.getElementById("profile-avatar-choice");
    const profilePhotoUpload = document.getElementById("profile-photo-upload");
    const profilePhotoPreview = document.getElementById("profile-photo-preview");
    const profilePhotoFallback = document.getElementById("profile-photo-fallback");
    const removeProfilePhotoButton =
        document.getElementById("remove-profile-photo");
    const profileSaveButton =
        profileSetupForm.querySelector('button[type="submit"]');
    const profileSetupTitle = document.getElementById("profile-setup-title");
    const profileSetupStatus = document.getElementById("profile-setup-status");
    let playerProfile = null;
    let pendingProfilePhoto = null;


    // =================================================
    // 2. DONNÉES DES DOMAINES
    // =================================================

    const domainNames = {
        culture: "Culture générale",
        mathematics: "Mathématiques",
        computer: "Informatique",
        programming: "Programmation",
        science: "Sciences",
        physics: "Physique",
        chemistry: "Chimie",
        biology: "Biologie",
        history: "Histoire",
        geography: "Géographie",
        astronomy: "Astronomie",
        literature: "Littérature",
        philosophy: "Philosophie",
        economics: "Économie",
        technology: "Technologie",
        sport: "Sport",
        art: "Art et musique",
        languages: "Langues",
        cinema: "Cinéma et divertissement",
        logic: "Logique et raisonnement"
    };


    // =================================================
    // 3. BANQUE DE QUESTIONS
    //
    // Format :
    // [Question, [réponses], bonne réponse, [3 indices]]
    //
    // La bonne réponse commence à 0.
    // =================================================

    const questionBank = {

        // =============================================
        // CULTURE GÉNÉRALE
        // =============================================

        culture: {

            easy: [
                [
                    "Quelle est la capitale de la France ?",
                    ["Madrid", "Paris", "Rome", "Berlin"],
                    1,
                    ["C'est une grande ville européenne.", "Elle est célèbre pour sa tour Eiffel.", "Son nom commence par P."]
                ],
                [
                    "Combien y a-t-il de jours dans une semaine ?",
                    ["5", "6", "7", "8"],
                    2,
                    ["C'est moins de dix.", "Il y a cinq jours ouvrables habituels.", "La semaine comprend sept jours."]
                ]
            ],

            medium: [
                [
                    "Quel est le plus grand océan du monde ?",
                    ["Atlantique", "Indien", "Arctique", "Pacifique"],
                    3,
                    ["Il couvre une immense partie de la planète.", "Il se situe entre l'Asie et les Amériques.", "Son nom commence par P."]
                ],
                [
                    "Combien de continents compte-t-on généralement ?",
                    ["5", "6", "7", "8"],
                    2,
                    ["L'Afrique et l'Europe en font partie.", "L'Asie est l'un d'eux.", "On en compte sept dans le modèle le plus courant."]
                ]
            ],

            hard: [
                [
                    "Quel est le plus petit pays du monde ?",
                    ["Monaco", "Vatican", "Malte", "Luxembourg"],
                    1,
                    ["Il se trouve en Europe.", "Il est entièrement enclavé dans Rome.", "C'est un État dirigé par le pape."]
                ],
                [
                    "Quelle civilisation a construit Machu Picchu ?",
                    ["Les Mayas", "Les Aztèques", "Les Incas", "Les Romains"],
                    2,
                    ["Elle s'est développée en Amérique du Sud.", "Son territoire principal se situait dans les Andes.", "Il s'agit de la civilisation inca."]
                ]
            ]
        },


        // =============================================
        // MATHÉMATIQUES
        // =============================================

        mathematics: {

            easy: [
                [
                    "Combien font 8 × 7 ?",
                    ["48", "54", "56", "64"],
                    2,
                    ["Le résultat est supérieur à 50.", "C'est le double de 28.", "8 multiplié par 7 donne 56."]
                ],
                [
                    "Combien vaut la moitié de 100 ?",
                    ["25", "40", "50", "60"],
                    2,
                    ["Il faut diviser par deux.", "C'est un nombre entier.", "La moitié de 100 est 50."]
                ]
            ],

            medium: [
                [
                    "Quelle est la valeur de 12² ?",
                    ["124", "144", "132", "154"],
                    1,
                    ["Il faut multiplier 12 par lui-même.", "12 × 10 = 120.", "12 × 12 = 144."]
                ],
                [
                    "Combien vaut 25 % de 200 ?",
                    ["25", "40", "50", "75"],
                    2,
                    ["25 % représente un quart.", "Divise 200 par 4.", "La réponse est 50."]
                ]
            ],

            hard: [
                [
                    "Quelle est la dérivée de f(x) = x² ?",
                    ["x", "2x", "x³", "2"],
                    1,
                    ["Utilise la règle de dérivation des puissances.", "On multiplie par l'exposant.", "La dérivée est 2x."]
                ],
                [
                    "Quelle est la somme des angles d'un triangle euclidien ?",
                    ["90°", "180°", "270°", "360°"],
                    1,
                    ["Elle est indépendante de la forme du triangle.", "Un angle plat mesure 180°.", "La somme vaut 180°."]
                ]
            ]
        },


        // =============================================
        // INFORMATIQUE
        // =============================================

        computer: {

            easy: [
                [
                    "Que signifie CPU ?",
                    ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Power Unit"],
                    0,
                    ["C'est un composant de l'ordinateur.", "Il est souvent appelé processeur.", "Son nom anglais signifie unité centrale de traitement."]
                ],
                [
                    "Quel appareil permet de déplacer le curseur à l'écran ?",
                    ["Clavier", "Souris", "Imprimante", "Microphone"],
                    1,
                    ["Il se tient généralement dans la main.", "Il possède souvent deux boutons.", "C'est la souris."]
                ]
            ],

            medium: [
                [
                    "Combien de bits contient un octet ?",
                    ["4", "8", "16", "32"],
                    1,
                    ["C'est une unité informatique.", "Un demi-octet contient quatre bits.", "Un octet contient huit bits."]
                ],
                [
                    "Quel système d'exploitation est développé par Microsoft ?",
                    ["Linux", "macOS", "Windows", "Android"],
                    2,
                    ["Il est très utilisé sur les PC.", "Il existe plusieurs versions de ce système.", "C'est Windows."]
                ]
            ],

            hard: [
                [
                    "Quel protocole permet de sécuriser les communications Web ?",
                    ["HTTP", "FTP", "HTTPS", "SMTP"],
                    2,
                    ["Il est utilisé dans les adresses Web.", "Il ajoute une couche de sécurité à HTTP.", "Il s'agit de HTTPS."]
                ],
                [
                    "Quel est le rôle principal de la RAM ?",
                    ["Stocker définitivement les fichiers", "Conserver temporairement les données utilisées", "Refroidir le processeur", "Afficher les images"],
                    1,
                    ["C'est une mémoire.", "Elle est volatile.", "Elle conserve temporairement les données en cours d'utilisation."]
                ]
            ]
        },


        // =============================================
        // PROGRAMMATION
        // =============================================

        programming: {

            easy: [
                [
                    "Quel langage est principalement utilisé pour structurer une page Web ?",
                    ["HTML", "Python", "C", "SQL"],
                    0,
                    ["Il utilise des balises.", "Il travaille avec CSS et JavaScript.", "C'est HTML."]
                ],
                [
                    "Quel mot-clé permet de déclarer une variable en JavaScript ?",
                    ["print", "let", "echo", "class"],
                    1,
                    ["Il existe aussi const et var.", "Il commence par la lettre L.", "C'est let."]
                ]
            ],

            medium: [
                [
                    "Quelle est la valeur de typeof 42 en JavaScript ?",
                    ["string", "boolean", "number", "object"],
                    2,
                    ["42 est un nombre.", "JavaScript possède un type numérique.", "Le résultat est number."]
                ],
                [
                    "Quel symbole permet de comparer strictement deux valeurs en JavaScript ?",
                    ["=", "==", "===", "!="],
                    2,
                    ["Il comporte trois caractères identiques.", "Il vérifie aussi le type.", "C'est ===."]
                ]
            ],

            hard: [
                [
                    "Quelle structure JavaScript permet de parcourir un tableau avec un indice ?",
                    ["if", "for", "switch", "try"],
                    1,
                    ["C'est une boucle.", "Elle peut contenir une initialisation, une condition et une mise à jour.", "C'est la boucle for."]
                ],
                [
                    "Que retourne Array.isArray([]) ?",
                    ["false", "null", "undefined", "true"],
                    3,
                    ["La méthode vérifie si une valeur est un tableau.", "Les crochets créent un tableau vide.", "Le résultat est true."]
                ]
            ]
        },


        // =============================================
        // SCIENCES
        // =============================================

        science: {

            easy: [
                [
                    "Quelle étoile éclaire la Terre ?",
                    ["Sirius", "Le Soleil", "Véga", "Polaris"],
                    1,
                    ["Elle se trouve au centre de notre système solaire.", "Elle nous apporte lumière et chaleur.", "C'est le Soleil."]
                ],
                [
                    "Quel organe permet principalement de respirer ?",
                    ["Le cœur", "Le foie", "Les poumons", "L'estomac"],
                    2,
                    ["Il se trouve dans la poitrine.", "Il échange les gaz avec le sang.", "Ce sont les poumons."]
                ]
            ],

            medium: [
                [
                    "Quelle particule porte une charge électrique négative ?",
                    ["Proton", "Neutron", "Électron", "Photon"],
                    2,
                    ["Elle se trouve autour du noyau atomique.", "Sa charge est opposée à celle du proton.", "C'est l'électron."]
                ],
                [
                    "Quel gaz les plantes absorbent-elles principalement pour la photosynthèse ?",
                    ["Oxygène", "Azote", "Dioxyde de carbone", "Hydrogène"],
                    2,
                    ["Il est présent dans l'atmosphère.", "Sa formule est CO₂.", "C'est le dioxyde de carbone."]
                ]
            ],

            hard: [
                [
                    "Quelle est l'unité SI de la quantité de matière ?",
                    ["Le gramme", "La mole", "Le litre", "Le kelvin"],
                    1,
                    ["Elle est utilisée en chimie.", "Elle est représentée par le symbole mol.", "C'est la mole."]
                ],
                [
                    "Quel phénomène explique la séparation de la lumière blanche par un prisme ?",
                    ["La réflexion", "La diffraction", "La dispersion", "L'absorption"],
                    2,
                    ["Les différentes couleurs ne sont pas déviées de la même façon.", "Le phénomène sépare les longueurs d'onde.", "C'est la dispersion."]
                ]
            ]
        },


        // =============================================
        // PHYSIQUE
        // =============================================

        physics: {

            easy: [
                [
                    "Quelle est l'unité de la force ?",
                    ["Watt", "Newton", "Joule", "Volt"],
                    1,
                    ["Elle porte le nom d'un célèbre scientifique.", "Son symbole est N.", "C'est le newton."]
                ],
                [
                    "À quelle vitesse approximative se déplace la lumière dans le vide ?",
                    ["300 km/s", "3 000 km/s", "300 000 km/s", "3 000 000 km/s"],
                    2,
                    ["Elle est extrêmement rapide.", "Elle parcourt environ 300 000 kilomètres en une seconde.", "La réponse est 300 000 km/s."]
                ]
            ],

            medium: [
                [
                    "Quelle formule représente la deuxième loi de Newton ?",
                    ["F = m × a", "P = m × g", "E = m × c", "V = R × I"],
                    0,
                    ["Elle relie force, masse et accélération.", "Multiplie la masse par l'accélération.", "La formule est F = m × a."]
                ],
                [
                    "Quelle est l'unité de puissance électrique ?",
                    ["Volt", "Ampère", "Watt", "Ohm"],
                    2,
                    ["Elle mesure un débit d'énergie.", "Son symbole est W.", "C'est le watt."]
                ]
            ],

            hard: [
                [
                    "Quelle est la valeur approximative de la constante de Planck ?",
                    ["6,626 × 10⁻³⁴ J·s", "9,81 m/s²", "1,602 × 10⁻¹⁹ C", "3 × 10⁸ m/s"],
                    0,
                    ["Elle intervient en physique quantique.", "Son symbole est h.", "Sa valeur est environ 6,626 × 10⁻³⁴ J·s."]
                ],
                [
                    "Quelle équation célèbre relie masse et énergie ?",
                    ["F = ma", "E = mc²", "P = UI", "V = RI"],
                    1,
                    ["Elle est associée à Einstein.", "Elle contient la vitesse de la lumière au carré.", "C'est E = mc²."]
                ]
            ]
        },


        // =============================================
        // CHIMIE
        // =============================================

        chemistry: {

            easy: [
                [
                    "Quelle est la formule chimique de l'eau ?",
                    ["CO₂", "H₂O", "O₂", "NaCl"],
                    1,
                    ["Elle contient de l'hydrogène.", "Elle contient aussi de l'oxygène.", "Sa formule est H₂O."]
                ],
                [
                    "Quel symbole représente l'oxygène ?",
                    ["Ox", "O", "Og", "Oy"],
                    1,
                    ["Il est présent dans l'air.", "Son symbole ne contient qu'une lettre.", "C'est O."]
                ]
            ],

            medium: [
                [
                    "Quel est le pH d'une solution neutre à 25 °C ?",
                    ["0", "5", "7", "14"],
                    2,
                    ["Il se trouve au milieu de l'échelle habituelle de 0 à 14.", "Il n'est ni acide ni basique.", "Le pH est 7."]
                ],
                [
                    "Quel est le symbole chimique du sodium ?",
                    ["S", "So", "Na", "N"],
                    2,
                    ["Il provient de son nom latin natrium.", "Il entre dans la composition du sel de table.", "C'est Na."]
                ]
            ],

            hard: [
                [
                    "Combien de protons possède un atome de carbone ?",
                    ["4", "6", "8", "12"],
                    1,
                    ["Son numéro atomique est 6.", "Le numéro atomique correspond au nombre de protons.", "Il possède six protons."]
                ],
                [
                    "Quelle liaison implique le partage de paires d'électrons ?",
                    ["Ionique", "Covalente", "Métallique", "Hydrogène"],
                    1,
                    ["Elle unit souvent des non-métaux.", "Les atomes mettent des électrons en commun.", "C'est une liaison covalente."]
                ]
            ]
        },


        // =============================================
        // BIOLOGIE
        // =============================================

        biology: {

            easy: [
                [
                    "Quelle est l'unité de base du vivant ?",
                    ["Atome", "Cellule", "Organe", "Tissu"],
                    1,
                    ["Elle constitue les êtres vivants.", "Elle peut être observée au microscope.", "C'est la cellule."]
                ],
                [
                    "Quel organe pompe le sang dans le corps humain ?",
                    ["Poumon", "Cerveau", "Cœur", "Rein"],
                    2,
                    ["Il fonctionne en permanence.", "Il appartient au système circulatoire.", "C'est le cœur."]
                ]
            ],

            medium: [
                [
                    "Quel organite produit une grande partie de l'ATP dans les cellules ?",
                    ["Noyau", "Mitochondrie", "Ribosome", "Lysosome"],
                    1,
                    ["Il est souvent surnommé la centrale énergétique de la cellule.", "Il participe à la respiration cellulaire.", "C'est la mitochondrie."]
                ],
                [
                    "Quel pigment permet aux plantes de capter la lumière ?",
                    ["Mélanine", "Hémoglobine", "Chlorophylle", "Kératine"],
                    2,
                    ["Il donne une couleur verte aux feuilles.", "Il est essentiel à la photosynthèse.", "C'est la chlorophylle."]
                ]
            ],

            hard: [
                [
                    "Quelle molécule porte l'information génétique chez la majorité des organismes ?",
                    ["ATP", "ADN", "Glucose", "Collagène"],
                    1,
                    ["Elle est organisée en chromosomes chez les cellules humaines.", "Sa structure est une double hélice.", "C'est l'ADN."]
                ],
                [
                    "Quel processus permet de produire deux cellules filles génétiquement similaires ?",
                    ["Méiose", "Mitose", "Fécondation", "Mutation"],
                    1,
                    ["Il intervient dans la croissance.", "Il conserve généralement le nombre de chromosomes.", "C'est la mitose."]
                ]
            ]
        },


        // =============================================
        // HISTOIRE
        // =============================================

        history: {

            easy: [
                [
                    "En quelle année commence la Première Guerre mondiale ?",
                    ["1912", "1914", "1918", "1939"],
                    1,
                    ["Elle commence au début du XXe siècle.", "Elle précède la Seconde Guerre mondiale.", "C'est en 1914."]
                ],
                [
                    "Quelle civilisation a construit les pyramides de Gizeh ?",
                    ["Les Grecs", "Les Romains", "Les Égyptiens anciens", "Les Perses"],
                    2,
                    ["Elle s'est développée le long du Nil.", "Ses souverains étaient appelés pharaons.", "Ce sont les Égyptiens anciens."]
                ]
            ],

            medium: [
                [
                    "En quelle année a eu lieu la Révolution française ?",
                    ["1776", "1789", "1815", "1848"],
                    1,
                    ["Elle se déroule à la fin du XVIIIe siècle.", "Elle commence avant le XIXe siècle.", "C'est en 1789."]
                ],
                [
                    "Qui était le premier président des États-Unis ?",
                    ["Abraham Lincoln", "Thomas Jefferson", "George Washington", "John Adams"],
                    2,
                    ["Il a participé à la guerre d'indépendance.", "Il apparaît sur le billet d'un dollar.", "C'est George Washington."]
                ]
            ],

            hard: [
                [
                    "En quelle année l'Empire romain d'Occident prend-il traditionnellement fin ?",
                    ["395", "410", "476", "1453"],
                    2,
                    ["C'est au Ve siècle.", "La date est associée à la déposition de Romulus Augustule.", "C'est en 476."]
                ],
                [
                    "Quel traité met officiellement fin à la Première Guerre mondiale entre l'Allemagne et les Alliés ?",
                    ["Traité de Rome", "Traité de Versailles", "Traité de Paris", "Traité de Tordesillas"],
                    1,
                    ["Il est signé en 1919.", "Il est signé dans un château français.", "C'est le traité de Versailles."]
                ]
            ]
        },


        // =============================================
        // GÉOGRAPHIE
        // =============================================

        geography: {

            easy: [
                [
                    "Sur quel continent se trouve le Maroc ?",
                    ["Europe", "Afrique", "Asie", "Océanie"],
                    1,
                    ["Il se trouve au nord-ouest du continent.", "Il est proche de l'Espagne.", "C'est en Afrique."]
                ],
                [
                    "Quel fleuve traverse l'Égypte ?",
                    ["Amazon", "Nil", "Danube", "Congo"],
                    1,
                    ["Il est très long.", "Il traverse une grande partie de l'Afrique du Nord-Est.", "C'est le Nil."]
                ]
            ],

            medium: [
                [
                    "Quelle est la capitale du Japon ?",
                    ["Kyoto", "Osaka", "Tokyo", "Hiroshima"],
                    2,
                    ["C'est une immense métropole.", "Elle accueille de nombreux sièges institutionnels.", "C'est Tokyo."]
                ],
                [
                    "Quel désert est le plus vaste désert chaud du monde ?",
                    ["Gobi", "Kalahari", "Sahara", "Atacama"],
                    2,
                    ["Il se situe en Afrique.", "Il s'étend sur plusieurs pays.", "C'est le Sahara."]
                ]
            ],

            hard: [
                [
                    "Quel est le pays le plus vaste du monde par superficie ?",
                    ["Canada", "Chine", "Russie", "États-Unis"],
                    2,
                    ["Il s'étend sur l'Europe et l'Asie.", "Sa superficie dépasse 17 millions de km².", "C'est la Russie."]
                ],
                [
                    "Quel détroit sépare l'Afrique de l'Europe au niveau du Maroc et de l'Espagne ?",
                    ["Bosphore", "Gibraltar", "Béring", "Malacca"],
                    1,
                    ["Il relie l'Atlantique à la Méditerranée.", "Il se trouve entre le Maroc et l'Espagne.", "C'est le détroit de Gibraltar."]
                ]
            ]
        },


        // =============================================
        // ASTRONOMIE
        // =============================================

        astronomy: {

            easy: [
                [
                    "Combien de planètes compte notre système solaire ?",
                    ["7", "8", "9", "10"],
                    1,
                    ["Pluton n'est plus classée comme planète principale.", "La Terre en fait partie.", "Il y en a huit."]
                ],
                [
                    "Quelle planète est surnommée la planète rouge ?",
                    ["Vénus", "Jupiter", "Mars", "Mercure"],
                    2,
                    ["Elle possède une surface riche en oxydes de fer.", "Elle est voisine de la Terre.", "C'est Mars."]
                ]
            ],

            medium: [
                [
                    "Quelle est la plus grande planète du système solaire ?",
                    ["Saturne", "Jupiter", "Neptune", "Uranus"],
                    1,
                    ["C'est une géante gazeuse.", "Elle possède une célèbre Grande Tache rouge.", "C'est Jupiter."]
                ],
                [
                    "Quelle galaxie abrite notre système solaire ?",
                    ["Andromède", "Sombrero", "Voie lactée", "Triangle"],
                    2,
                    ["Elle contient des milliards d'étoiles.", "Son nom évoque une bande lumineuse dans le ciel.", "C'est la Voie lactée."]
                ]
            ],

            hard: [
                [
                    "Quelle est la durée approximative d'une année-lumière en distance ?",
                    ["La distance parcourue par la lumière en un an", "La distance Terre-Soleil", "La distance Terre-Lune", "La distance parcourue par la Terre en un jour"],
                    0,
                    ["Ce n'est pas une unité de temps.", "Elle mesure une distance astronomique.", "C'est la distance parcourue par la lumière en un an."]
                ],
                [
                    "Quel phénomène décrit l'éloignement apparent des galaxies à grande échelle ?",
                    ["Contraction cosmique", "Expansion de l'Univers", "Rotation terrestre", "Précession"],
                    1,
                    ["Il est lié à l'évolution de l'Univers.", "Les observations de Hubble ont contribué à l'établir.", "C'est l'expansion de l'Univers."]
                ]
            ]
        },


        // =============================================
        // LITTÉRATURE
        // =============================================

        literature: {

            easy: [
                [
                    "Qui a écrit Les Misérables ?",
                    ["Molière", "Victor Hugo", "Émile Zola", "Albert Camus"],
                    1,
                    ["C'est un écrivain français du XIXe siècle.", "Il a aussi écrit Notre-Dame de Paris.", "C'est Victor Hugo."]
                ],
                [
                    "Comment appelle-t-on une histoire inventée en prose ?",
                    ["Roman", "Dictionnaire", "Atlas", "Recette"],
                    0,
                    ["Elle peut contenir des personnages.", "Elle peut être divisée en chapitres.", "C'est un roman."]
                ]
            ],

            medium: [
                [
                    "Qui a écrit Le Petit Prince ?",
                    ["Jules Verne", "Antoine de Saint-Exupéry", "Jean de La Fontaine", "Marcel Proust"],
                    1,
                    ["L'auteur était aussi aviateur.", "Le livre raconte les voyages d'un jeune personnage.", "C'est Saint-Exupéry."]
                ],
                [
                    "Qui est l'auteur de L'Étranger ?",
                    ["Albert Camus", "André Gide", "Gustave Flaubert", "Stendhal"],
                    0,
                    ["Il est associé à l'absurde.", "Il a reçu le prix Nobel de littérature.", "C'est Albert Camus."]
                ]
            ],

            hard: [
                [
                    "Quel auteur a écrit À la recherche du temps perdu ?",
                    ["Marcel Proust", "Honoré de Balzac", "Guy de Maupassant", "Paul Valéry"],
                    0,
                    ["C'est une œuvre monumentale.", "Elle commence par Du côté de chez Swann.", "C'est Marcel Proust."]
                ],
                [
                    "Qui a écrit La Divine Comédie ?",
                    ["Homère", "Dante Alighieri", "Virgile", "Pétrarque"],
                    1,
                    ["C'est un poète italien médiéval.", "Son œuvre raconte un voyage à travers l'au-delà.", "C'est Dante."]
                ]
            ]
        },


        // =============================================
        // PHILOSOPHIE
        // =============================================

        philosophy: {

            easy: [
                [
                    "Quel philosophe est associé à la phrase « Je pense, donc je suis » ?",
                    ["Platon", "Descartes", "Aristote", "Socrate"],
                    1,
                    ["Il est français.", "Il est considéré comme un fondateur de la philosophie moderne.", "C'est René Descartes."]
                ],
                [
                    "Quelle discipline étudie les questions fondamentales de l'existence et du savoir ?",
                    ["Biologie", "Philosophie", "Géologie", "Chimie"],
                    1,
                    ["Elle interroge le sens de la vie.", "Elle utilise le raisonnement et l'argumentation.", "C'est la philosophie."]
                ]
            ],

            medium: [
                [
                    "Qui était le maître de Platon ?",
                    ["Socrate", "Aristote", "Épicure", "Cicéron"],
                    0,
                    ["Il était un philosophe grec.", "Il enseignait par le dialogue.", "C'est Socrate."]
                ],
                [
                    "Quel philosophe a écrit Du contrat social ?",
                    ["Voltaire", "Jean-Jacques Rousseau", "Kant", "Nietzsche"],
                    1,
                    ["Il était originaire de Genève.", "Son œuvre traite de l'organisation politique.", "C'est Rousseau."]
                ]
            ],

            hard: [
                [
                    "Quel philosophe est associé à l'impératif catégorique ?",
                    ["Kant", "Hegel", "Locke", "Marx"],
                    0,
                    ["Il était allemand.", "Il a développé une philosophie morale.", "C'est Emmanuel Kant."]
                ],
                [
                    "Quel philosophe a écrit Ainsi parlait Zarathoustra ?",
                    ["Schopenhauer", "Nietzsche", "Sartre", "Spinoza"],
                    1,
                    ["Il est associé à la notion de surhomme.", "Il était philosophe allemand du XIXe siècle.", "C'est Friedrich Nietzsche."]
                ]
            ]
        },


        // =============================================
        // ÉCONOMIE
        // =============================================

        economics: {

            easy: [
                [
                    "Que signifie PIB ?",
                    ["Produit intérieur brut", "Prix international de base", "Production industrielle bancaire", "Produit individuel brut"],
                    0,
                    ["C'est un indicateur économique.", "Il mesure la richesse produite dans un pays.", "Cela signifie produit intérieur brut."]
                ],
                [
                    "Comment appelle-t-on une hausse générale des prix ?",
                    ["Déflation", "Inflation", "Récession", "Dévaluation"],
                    1,
                    ["Elle diminue le pouvoir d'achat si les revenus ne suivent pas.", "Elle concerne le niveau général des prix.", "C'est l'inflation."]
                ]
            ],

            medium: [
                [
                    "Que désigne le chômage ?",
                    ["Une hausse des salaires", "Une situation de personnes sans emploi qui en recherchent un", "Une baisse des impôts", "Une hausse de la production"],
                    1,
                    ["Il concerne le marché du travail.", "Les personnes concernées souhaitent travailler.", "C'est une situation sans emploi avec recherche active."]
                ],
                [
                    "Quelle institution émet l'euro pour la zone euro ?",
                    ["La Banque mondiale", "La Banque centrale européenne", "Le FMI", "La Commission européenne"],
                    1,
                    ["Son siège est à Francfort.", "Elle conduit la politique monétaire de la zone euro.", "C'est la BCE."]
                ]
            ],

            hard: [
                [
                    "Comment appelle-t-on le coût d'un choix mesuré par la meilleure option abandonnée ?",
                    ["Coût fixe", "Coût marginal", "Coût d'opportunité", "Coût variable"],
                    2,
                    ["Il concerne les décisions économiques.", "Il représente ce à quoi on renonce.", "C'est le coût d'opportunité."]
                ],
                [
                    "Que mesure principalement l'élasticité-prix de la demande ?",
                    ["La réaction de la quantité demandée à une variation de prix", "La quantité produite", "Le revenu national", "Le taux de chômage"],
                    0,
                    ["Elle est souvent exprimée en pourcentage.", "Elle mesure la sensibilité de la demande.", "C'est la réaction de la quantité demandée au prix."]
                ]
            ]
        },


        // =============================================
        // TECHNOLOGIE
        // =============================================

        technology: {

            easy: [
                [
                    "Quel appareil permet de prendre des photographies numériques ?",
                    ["Routeur", "Appareil photo", "Clavier", "Projecteur"],
                    1,
                    ["Il possède généralement un objectif.", "Il peut être intégré à un smartphone.", "C'est un appareil photo."]
                ],
                [
                    "Que signifie USB ?",
                    ["Universal Serial Bus", "United System Board", "User Software Base", "Universal Storage Box"],
                    0,
                    ["C'est une norme de connexion.", "Elle permet de brancher des périphériques.", "Cela signifie Universal Serial Bus."]
                ]
            ],

            medium: [
                [
                    "Quelle technologie permet aux appareils de communiquer sans fil à courte distance ?",
                    ["Bluetooth", "HDMI", "VGA", "Ethernet uniquement"],
                    0,
                    ["Elle est utilisée pour les écouteurs sans fil.", "Elle fonctionne sur de courtes distances.", "C'est Bluetooth."]
                ],
                [
                    "Que signifie GPS ?",
                    ["Global Positioning System", "General Power Signal", "Global Program Service", "Geographic Personal Software"],
                    0,
                    ["Il permet de se localiser.", "Il utilise des satellites.", "Cela signifie Global Positioning System."]
                ]
            ],

            hard: [
                [
                    "Quel type de réseau relie des objets physiques connectés à Internet ?",
                    ["IoT", "LAN", "WAN", "VPN"],
                    0,
                    ["Son nom anglais contient le mot Things.", "Il concerne les objets connectés.", "C'est l'Internet of Things."]
                ],
                [
                    "Quelle technologie permet de fabriquer des objets couche par couche à partir d'un modèle numérique ?",
                    ["Découpe laser uniquement", "Impression 3D", "Photocopie", "Scanner"],
                    1,
                    ["Elle est utilisée dans le prototypage.", "Elle construit des objets en ajoutant de la matière.", "C'est l'impression 3D."]
                ]
            ]
        },


        // =============================================
        // SPORT
        // =============================================

        sport: {

            easy: [
                [
                    "Combien de joueurs une équipe de football aligne-t-elle sur le terrain au début d'un match ?",
                    ["9", "10", "11", "12"],
                    2,
                    ["Il y a un gardien de but.", "L'équipe compte dix joueurs de champ.", "Il y en a onze."]
                ],
                [
                    "Dans quel sport utilise-t-on une raquette et un volant ?",
                    ["Tennis", "Badminton", "Basketball", "Football"],
                    1,
                    ["Le volant est souvent en plumes ou en plastique.", "Le sport se joue avec un filet.", "C'est le badminton."]
                ]
            ],

            medium: [
                [
                    "Combien de points vaut un panier classique réussi derrière la ligne à trois points au basketball ?",
                    ["1", "2", "3", "4"],
                    2,
                    ["Il vaut davantage qu'un panier classique.", "Il faut être derrière une ligne spécifique.", "Il vaut trois points."]
                ],
                [
                    "Tous les combien d'années ont lieu les Jeux olympiques d'été ?",
                    ["2 ans", "3 ans", "4 ans", "5 ans"],
                    2,
                    ["Ils suivent un cycle régulier.", "Une édition a lieu après quatre années.", "Ils ont lieu tous les quatre ans."]
                ]
            ],

            hard: [
                [
                    "Dans quel pays le judo a-t-il été créé ?",
                    ["Chine", "Japon", "Corée du Sud", "Thaïlande"],
                    1,
                    ["C'est un art martial asiatique.", "Son fondateur est Jigoro Kano.", "Il a été créé au Japon."]
                ],
                [
                    "Quelle est la distance officielle d'un marathon ?",
                    ["40 km", "41 km", "42,195 km", "45 km"],
                    2,
                    ["Elle est légèrement supérieure à 42 kilomètres.", "La distance officielle comporte trois décimales.", "C'est 42,195 km."]
                ]
            ]
        },


        // =============================================
        // ART ET MUSIQUE
        // =============================================

        art: {

            easy: [
                [
                    "Combien de cordes possède généralement une guitare classique ?",
                    ["4", "5", "6", "8"],
                    2,
                    ["C'est un instrument à cordes.", "Elle possède généralement autant de cordes que les doigts d'une main plus un.", "Elle possède six cordes."]
                ],
                [
                    "Qui a peint La Joconde ?",
                    ["Picasso", "Léonard de Vinci", "Monet", "Van Gogh"],
                    1,
                    ["C'est un artiste italien.", "Il était aussi scientifique et inventeur.", "C'est Léonard de Vinci."]
                ]
            ],

            medium: [
                [
                    "Quel mouvement artistique est associé à Claude Monet ?",
                    ["Cubisme", "Impressionnisme", "Surréalisme", "Baroque"],
                    1,
                    ["Il est né au XIXe siècle.", "Il s'intéresse aux effets de lumière.", "C'est l'impressionnisme."]
                ],
                [
                    "Combien de touches possède généralement un piano moderne standard ?",
                    ["66", "76", "88", "100"],
                    2,
                    ["Il existe des touches blanches et noires.", "Le nombre standard est supérieur à 80.", "Il possède généralement 88 touches."]
                ]
            ],

            hard: [
                [
                    "Quel compositeur a écrit Les Quatre Saisons ?",
                    ["Mozart", "Vivaldi", "Bach", "Beethoven"],
                    1,
                    ["Il était italien.", "C'est une œuvre pour violon et orchestre.", "C'est Antonio Vivaldi."]
                ],
                [
                    "Quel peintre a réalisé Guernica ?",
                    ["Salvador Dalí", "Pablo Picasso", "Francisco Goya", "Joan Miró"],
                    1,
                    ["C'est une œuvre contre la guerre.", "Elle représente le bombardement d'une ville espagnole.", "C'est Picasso."]
                ]
            ]
        },


        // =============================================
        // LANGUES
        // =============================================

        languages: {

            easy: [
                [
                    "Comment dit-on « Bonjour » en anglais ?",
                    ["Goodbye", "Hello", "Thanks", "Please"],
                    1,
                    ["C'est une salutation.", "Elle s'utilise au début d'une rencontre.", "C'est Hello."]
                ],
                [
                    "Quelle langue est principalement parlée au Brésil ?",
                    ["Espagnol", "Français", "Portugais", "Italien"],
                    2,
                    ["C'est une langue romane.", "Le Portugal utilise la même langue.", "C'est le portugais."]
                ]
            ],

            medium: [
                [
                    "Comment appelle-t-on une personne qui parle trois langues ?",
                    ["Bilingue", "Trilingue", "Quadrilingue", "Monolingue"],
                    1,
                    ["Le préfixe tri signifie trois.", "Le mot commence par tri.", "C'est trilingue."]
                ],
                [
                    "Quelle est la langue officielle du Japon ?",
                    ["Mandarin", "Coréen", "Japonais", "Thaï"],
                    2,
                    ["Elle utilise notamment les kanji.", "Elle est parlée dans l'archipel japonais.", "C'est le japonais."]
                ]
            ],

            hard: [
                [
                    "Quel est le terme linguistique désignant l'étude des sons d'une langue ?",
                    ["Syntaxe", "Phonétique", "Sémantique", "Morphologie"],
                    1,
                    ["Elle s'intéresse à la prononciation.", "Elle étudie les sons de la parole.", "C'est la phonétique."]
                ],
                [
                    "Quelle famille linguistique comprend le français, l'espagnol et l'italien ?",
                    ["Germaniques", "Slaves", "Romane", "Ouraliennes"],
                    2,
                    ["Ces langues descendent du latin.", "Elles sont issues du latin vulgaire.", "C'est la famille des langues romanes."]
                ]
            ]
        },


        // =============================================
        // CINÉMA ET DIVERTISSEMENT
        // =============================================

        cinema: {

            easy: [
                [
                    "Quel personnage est connu pour porter un costume de chauve-souris ?",
                    ["Superman", "Batman", "Iron Man", "Spider-Man"],
                    1,
                    ["Il protège Gotham City.", "Il est aussi appelé le Chevalier noir.", "C'est Batman."]
                ],
                [
                    "Dans quel univers trouve-t-on Harry Potter ?",
                    ["Le Seigneur des anneaux", "Harry Potter", "Star Wars", "Marvel"],
                    1,
                    ["Il étudie dans une école de magie.", "Cette école s'appelle Poudlard.", "C'est l'univers Harry Potter."]
                ]
            ],

            medium: [
                [
                    "Quel studio a produit le film d'animation Toy Story ?",
                    ["DreamWorks", "Pixar", "Ghibli", "Illumination"],
                    1,
                    ["Il est connu pour ses films d'animation en images de synthèse.", "Il a été associé à Disney.", "C'est Pixar."]
                ],
                [
                    "Quel est le nom du royaume fictif de Black Panther ?",
                    ["Genosha", "Wakanda", "Asgard", "Latveria"],
                    1,
                    ["Il se trouve en Afrique dans l'univers Marvel.", "Il possède une ressource appelée vibranium.", "C'est le Wakanda."]
                ]
            ],

            hard: [
                [
                    "Quel réalisateur a signé le film Inception ?",
                    ["James Cameron", "Christopher Nolan", "Steven Spielberg", "Ridley Scott"],
                    1,
                    ["Il a également réalisé Interstellar.", "Il est connu pour ses récits complexes.", "C'est Christopher Nolan."]
                ],
                [
                    "Quel studio japonais est à l'origine du Voyage de Chihiro ?",
                    ["Toei Animation", "Studio Ghibli", "Madhouse", "Bones"],
                    1,
                    ["Il est associé à Hayao Miyazaki.", "Il a produit de nombreux films d'animation japonais.", "C'est Studio Ghibli."]
                ]
            ]
        },


        // =============================================
        // LOGIQUE ET RAISONNEMENT
        // =============================================

        logic: {

            easy: [
                [
                    "Quelle est la suite : 2, 4, 6, 8, ... ?",
                    ["9", "10", "11", "12"],
                    1,
                    ["Les nombres augmentent régulièrement.", "On ajoute deux à chaque étape.", "Le prochain nombre est 10."]
                ],
                [
                    "Si tous les chats sont des animaux, alors un chat est-il un animal ?",
                    ["Oui", "Non", "Impossible à savoir", "Parfois"],
                    0,
                    ["Observe la première partie de la phrase.", "La catégorie des chats est incluse dans celle des animaux.", "Oui."]
                ]
            ],

            medium: [
                [
                    "Quelle est la suite : 1, 4, 9, 16, 25, ... ?",
                    ["30", "32", "36", "49"],
                    2,
                    ["Ce sont des nombres carrés.", "Ils correspondent à 1², 2², 3², etc.", "Le suivant est 6², donc 36."]
                ],
                [
                    "Un père a 40 ans et son fils 10 ans. Dans combien d'années le père aura-t-il deux fois l'âge du fils ?",
                    ["10 ans", "15 ans", "20 ans", "25 ans"],
                    2,
                    ["Ajoute le même nombre d'années aux deux âges.", "Écris 40 + x = 2(10 + x).", "La solution est 20 ans."]
                ]
            ],

            hard: [
                [
                    "Combien de poignées de main différentes peut-on avoir entre 5 personnes si chacune se serre la main une seule fois avec les autres ?",
                    ["5", "10", "15", "20"],
                    1,
                    ["Chaque paire se serre la main une seule fois.", "Il faut compter les combinaisons de deux personnes parmi cinq.", "Il y a 10 poignées de main."]
                ],
                [
                    "Si aujourd'hui est mardi, quel jour sera-t-on dans 100 jours ?",
                    ["Mercredi", "Jeudi", "Vendredi", "Samedi"],
                    1,
                    ["Une semaine compte sept jours.", "100 divisé par 7 laisse un reste de 2.", "Deux jours après mardi, c'est jeudi."]
                ]
            ]
        }

    };

    const additionalQuestions = {
        culture: [
            ["Quelle est la plus grande planète du système solaire ?", "Jupiter", "Saturne", "Neptune", "Mars"],
            ["Quel gaz est indispensable à la respiration humaine ?", "Oxygène", "Hélium", "Hydrogène", "Argon"],
            ["Quelle est la capitale de l'Australie ?", "Canberra", "Sydney", "Melbourne", "Perth"],
            ["Quel élément chimique a pour symbole C ?", "Carbone", "Calcium", "Cuivre", "Chlore"],
            ["Qui a écrit le roman « Jane Eyre » ?", "Charlotte Brontë", "Emily Brontë", "Jane Austen", "Mary Shelley"],
            ["Quel détroit sépare l'Europe de l'Afrique ?", "Détroit de Gibraltar", "Détroit de Béring", "Bosphore", "Détroit de Magellan"]
        ],
        mathematics: [
            ["Combien font 9 × 6 ?", "54", "48", "56", "63"],
            ["Combien de millisecondes y a-t-il dans une seconde ?", "1 000", "100", "10 000", "60"],
            ["Combien font 3/4 + 1/8 ?", "7/8", "4/12", "5/8", "1"],
            ["Quelle est l'aire d'un rectangle de 8 cm sur 5 cm ?", "40 cm²", "26 cm²", "13 cm²", "80 cm²"],
            ["Résous l'équation 3x + 7 = 22.", "x = 5", "x = 3", "x = 7", "x = 10"],
            ["Quelle est la racine carrée de 2 025 ?", "45", "35", "40", "55"]
        ],
        computer: [
            ["Quel composant exécute principalement les instructions d'un ordinateur ?", "Le processeur", "Le disque dur", "La carte son", "Le ventilateur"],
            ["Combien de bits contient un octet ?", "8", "4", "16", "32"],
            ["À quoi sert principalement le DNS sur Internet ?", "À traduire un nom de domaine en adresse IP", "À chiffrer un disque dur", "À compresser des images", "À mesurer le débit Wi-Fi"],
            ["Que signale le « S » de HTTPS ?", "Une connexion sécurisée par chiffrement", "Un site réservé aux entreprises", "Un serveur sans publicité", "Une connexion satellite"],
            ["Quelle est la complexité moyenne d'une recherche dichotomique ?", "O(log n)", "O(n)", "O(n²)", "O(1)"],
            ["Combien de bits contient une adresse IPv6 ?", "128", "32", "64", "256"]
        ],
        programming: [
            ["Quel langage structure le contenu d'une page web ?", "HTML", "CSS", "SQL", "Bash"],
            ["Quel outil CSS sert à appliquer une présentation visuelle ?", "Les feuilles de style", "Les bases de données", "Les compilateurs", "Les certificats"],
            ["Quelle instruction répète un bloc de code ?", "Une boucle", "Une constante", "Un commentaire", "Un import"],
            ["En JavaScript, quel symbole commence un sélecteur d'identifiant CSS ?", "#", ".", "@", ":"],
            ["À quoi sert un cas de base dans une fonction récursive ?", "À arrêter les appels récursifs", "À charger une bibliothèque", "À déclarer une classe", "À créer une boucle infinie"],
            ["Qu'est-ce qu'un tri stable ?", "Un tri qui conserve l'ordre des éléments égaux", "Un tri dont la vitesse est toujours constante", "Un tri qui inverse le tableau", "Un tri qui n'utilise aucune mémoire"]
        ],
        science: [
            ["Quelle est la formule chimique de l'eau ?", "H₂O", "CO₂", "O₂", "NaCl"],
            ["Quelle est l'unité SI de la force ?", "Le newton", "Le joule", "Le watt", "Le pascal"],
            ["Quel gaz les plantes absorbent-elles principalement pour la photosynthèse ?", "Le dioxyde de carbone", "L'oxygène", "L'azote", "L'hélium"],
            ["Dans quelle partie de la cellule se trouve principalement l'ADN ?", "Le noyau", "La membrane", "Le cytoplasme", "La paroi"],
            ["Quel est le rôle principal d'une enzyme ?", "Accélérer une réaction chimique", "Stocker l'information génétique", "Transporter l'oxygène", "Produire des rayons lumineux"],
            ["Entre quelles planètes se trouve la principale ceinture d'astéroïdes ?", "Mars et Jupiter", "Terre et Mars", "Jupiter et Saturne", "Vénus et la Terre"]
        ],
        physics: [
            ["Quelle force attire les objets vers la Terre ?", "La gravité", "La poussée d'Archimède", "La force magnétique", "La tension électrique"],
            ["Quelle est l'unité SI de la vitesse ?", "Le mètre par seconde", "Le kilomètre", "Le newton", "Le kilogramme"],
            ["Quelle relation relie la tension, la résistance et l'intensité ?", "U = R × I", "U = R + I", "U = I / R", "U = R − I"],
            ["Comment se comportent deux lampes branchées en série si l'une grille ?", "Le circuit s'ouvre et les deux s'éteignent", "L'autre brille deux fois plus", "Rien ne change", "La pile se recharge"],
            ["Quelle est l'unité SI de la capacité électrique ?", "Le farad", "Le tesla", "Le henry", "Le lumen"],
            ["Quelle formule exprime la deuxième loi de Newton ?", "F = m × a", "F = m / a", "F = m + a", "F = a / m"]
        ],
        chemistry: [
            ["Quel élément chimique est représenté par la lettre H ?", "L'hydrogène", "L'hélium", "Le mercure", "L'azote"],
            ["Quel pH correspond à une solution neutre à température ambiante ?", "7", "0", "3", "14"],
            ["Quel est le nom courant du composé NaCl ?", "Le chlorure de sodium", "Le carbonate de calcium", "Le bicarbonate de sodium", "Le chlorure de potassium"],
            ["Quelle charge porte un électron ?", "Négative", "Positive", "Neutre", "Variable selon l'atome"],
            ["Qu'est-ce qui distingue deux isotopes d'un même élément ?", "Le nombre de neutrons", "Le nombre de protons", "Le nombre de liaisons", "Le nombre de molécules"],
            ["Dans une liaison covalente, les atomes...", "partagent des électrons", "échangent des protons", "perdent tous leurs neutrons", "partagent leur noyau"]
        ],
        biology: [
            ["Quel organe propulse le sang dans le corps humain ?", "Le cœur", "Le foie", "Le poumon", "Le rein"],
            ["Quelle molécule porte l'essentiel de l'information génétique ?", "L'ADN", "Le glucose", "L'insuline", "L'amidon"],
            ["Quel organite produit la majeure partie de l'ATP cellulaire ?", "La mitochondrie", "Le ribosome", "Le lysosome", "L'appareil de Golgi"],
            ["Quel pigment capte la lumière pour la photosynthèse ?", "La chlorophylle", "La mélanine", "L'hémoglobine", "La kératine"],
            ["Quel est le rôle principal des ribosomes ?", "Assembler les protéines", "Copier les chromosomes", "Digérer les lipides", "Stocker le calcium"],
            ["Quel est le résultat habituel de la mitose ?", "Deux cellules filles génétiquement identiques", "Quatre cellules avec moitié moins de chromosomes", "Une cellule sans noyau", "Deux cellules contenant des espèces différentes"]
        ],
        history: [
            ["En quelle année débute la Révolution française ?", "1789", "1492", "1661", "1848"],
            ["Dans quel pays se trouvent les pyramides de Gizeh ?", "Égypte", "Mexique", "Grèce", "Irak"],
            ["Dans quelle ville italienne la Renaissance a-t-elle notamment prospéré ?", "Florence", "Naples", "Turin", "Palerme"],
            ["Quel inventeur européen est associé à l'imprimerie à caractères mobiles ?", "Johannes Gutenberg", "Léonard de Vinci", "Galilée", "Marco Polo"],
            ["En quelle année le traité de Versailles est-il signé après la Première Guerre mondiale ?", "1919", "1914", "1918", "1929"],
            ["En quelle année la Magna Carta est-elle scellée en Angleterre ?", "1215", "1066", "1492", "1649"]
        ],
        geography: [
            ["Sur quel continent se trouve la cordillère des Andes ?", "Amérique du Sud", "Afrique", "Asie", "Europe"],
            ["Dans quel continent le Nil se trouve-t-il principalement ?", "Afrique", "Asie", "Europe", "Amérique du Nord"],
            ["Quelle est la capitale du Japon ?", "Tokyo", "Kyoto", "Osaka", "Sapporo"],
            ["Dans quel continent se trouve le désert du Sahara ?", "Afrique", "Asie", "Océanie", "Amérique du Sud"],
            ["Quel lac est considéré comme le plus profond du monde ?", "Le lac Baïkal", "Le lac Victoria", "Le lac Léman", "Le lac Titicaca"],
            ["Dans quelle fosse océanique se trouve le point le plus profond connu des océans ?", "La fosse des Mariannes", "La fosse de Porto Rico", "La fosse des Tonga", "La fosse du Japon"]
        ],
        astronomy: [
            ["Quelle est la nature du Soleil ?", "Une étoile", "Une planète", "Une comète", "Une galaxie"],
            ["Quel astre naturel orbite autour de la Terre ?", "La Lune", "Mars", "Vénus", "Phobos"],
            ["Que mesure une année-lumière ?", "Une distance", "Une durée", "Une masse", "Une température"],
            ["Quelle planète est surnommée la planète rouge ?", "Mars", "Mercure", "Neptune", "Vénus"],
            ["Sur quelle planète une journée sidérale est-elle plus longue qu'une année ?", "Vénus", "Jupiter", "Mars", "Mercure"],
            ["Quelle étoile est la plus proche du Soleil ?", "Proxima du Centaure", "Sirius", "Véga", "Bételgeuse"]
        ],
        literature: [
            ["Qui a écrit « Le Malade imaginaire » ?", "Molière", "Victor Hugo", "Racine", "Voltaire"],
            ["Qui est traditionnellement considéré comme l'auteur de « L'Odyssée » ?", "Homère", "Virgile", "Sophocle", "Hérodote"],
            ["Qui a écrit « Les Misérables » ?", "Victor Hugo", "Émile Zola", "Alexandre Dumas", "Honoré de Balzac"],
            ["Qui a écrit « Don Quichotte » ?", "Miguel de Cervantes", "Lope de Vega", "Federico García Lorca", "Pablo Neruda"],
            ["Qui a écrit la nouvelle « La Métamorphose » ?", "Franz Kafka", "Thomas Mann", "Hermann Hesse", "Rainer Maria Rilke"],
            ["Combien de vers compte généralement un sonnet classique ?", "14", "12", "10", "16"]
        ],
        philosophy: [
            ["Quel philosophe grec est souvent associé à la maïeutique ?", "Socrate", "Épicure", "Zénon", "Pythagore"],
            ["Quel philosophe grec a fondé l'Académie d'Athènes ?", "Platon", "Aristote", "Socrate", "Démocrite"],
            ["Quel philosophe a écrit « Je pense, donc je suis » ?", "René Descartes", "Blaise Pascal", "John Locke", "David Hume"],
            ["Qui a écrit « Du contrat social » ?", "Jean-Jacques Rousseau", "Montesquieu", "Denis Diderot", "Voltaire"],
            ["À quel philosophe associe-t-on l'impératif catégorique ?", "Immanuel Kant", "Friedrich Nietzsche", "Karl Marx", "John Stuart Mill"],
            ["Quel philosophe a écrit « Ainsi parlait Zarathoustra » ?", "Friedrich Nietzsche", "Martin Heidegger", "Arthur Schopenhauer", "Søren Kierkegaard"]
        ],
        economics: [
            ["Quelle institution émet les billets en euros pour la zone euro ?", "La Banque centrale européenne", "La Banque mondiale", "Le Fonds monétaire international", "La Banque des règlements internationaux"],
            ["Selon la loi de l'offre et de la demande, une forte demande avec une offre limitée tend à...", "faire augmenter le prix", "faire disparaître la monnaie", "faire baisser tous les salaires", "rendre le bien gratuit"],
            ["Que désigne généralement l'inflation ?", "Une hausse générale des prix", "Une baisse de la population active", "Une hausse du taux de change fixe", "Une réduction de la monnaie en circulation uniquement"],
            ["Que mesure principalement le produit intérieur brut (PIB) ?", "La valeur des biens et services produits dans un pays", "Le patrimoine personnel de chaque habitant", "Le nombre d'entreprises d'un pays", "Le montant de toutes les importations"],
            ["Qu'est-ce qu'un coût d'opportunité ?", "La valeur de la meilleure option à laquelle on renonce", "Le coût comptable déjà payé", "Une taxe sur les exportations", "Le prix affiché d'un produit"],
            ["Dans un système d'impôt progressif, le taux d'imposition...", "augmente avec le revenu imposable", "est identique pour tout le monde", "diminue lorsque le revenu augmente", "ne concerne que les entreprises"]
        ],
        technology: [
            ["Quel périphérique sert principalement à saisir du texte ?", "Le clavier", "Le projecteur", "Le haut-parleur", "Le scanner"],
            ["Que transforme principalement un panneau photovoltaïque ?", "La lumière en électricité", "Le vent en chaleur", "L'eau en carburant", "Le son en lumière"],
            ["Quel type d'information un code QR peut-il encoder ?", "Des données lisibles par un appareil photo", "Uniquement des fichiers audio", "Uniquement des coordonnées GPS", "Un signal de télévision analogique"],
            ["Bluetooth sert principalement à...", "échanger des données à courte portée sans fil", "alimenter un ordinateur portable", "améliorer la résolution d'un écran", "stocker des sites web"],
            ["Quel type de mémoire équipe principalement les clés USB ?", "La mémoire flash NAND", "La mémoire cache L1", "La mémoire vive dynamique", "La mémoire optique Blu-ray"],
            ["À quoi sert le chiffrement des données ?", "À les rendre illisibles sans la clé appropriée", "À les supprimer après chaque lecture", "À augmenter leur résolution", "À les convertir automatiquement en images"]
        ],
        sport: [
            ["Combien de joueurs une équipe de football aligne-t-elle au début d'un match ?", "11", "7", "9", "15"],
            ["Quelle forme d'objet frappe-t-on au tennis ?", "Une balle", "Un volant", "Un palet", "Un ballon ovale"],
            ["À quelle fréquence a lieu la Coupe du monde masculine de football de la FIFA ?", "Tous les quatre ans", "Tous les ans", "Tous les deux ans", "Tous les cinq ans"],
            ["Quelle est la distance officielle d'un marathon ?", "42,195 km", "40 km", "50 km", "21,1 km"],
            ["En quelle année la première édition du Tour de France a-t-elle eu lieu ?", "1903", "1896", "1914", "1920"],
            ["Combien d'épreuves comporte un décathlon ?", "10", "8", "12", "14"]
        ],
        art: [
            ["Quel instrument possède des touches noires et blanches et des cordes frappées ?", "Le piano", "La clarinette", "Le violon", "La harpe"],
            ["Quel peintre est associé au tableau « Impression, soleil levant » ?", "Claude Monet", "Auguste Renoir", "Paul Cézanne", "Edgar Degas"],
            ["Qui a composé la Neuvième Symphonie avec l'« Ode à la joie » ?", "Ludwig van Beethoven", "Wolfgang Amadeus Mozart", "Johann Sebastian Bach", "Frédéric Chopin"],
            ["Combien existe-t-il de couleurs primaires traditionnelles en peinture ?", "3", "2", "4", "6"],
            ["Combien de demi-tons comprend une octave en tempérament égal ?", "12", "7", "8", "10"],
            ["Quel terme désigne un contraste marqué entre lumière et ombre en peinture ?", "Le clair-obscur", "Le sfumato", "Le pointillisme", "Le collage"]
        ],
        languages: [
            ["Quel est le mot français pour « cat » ?", "Chat", "Chien", "Cheval", "Lapin"],
            ["Que signifie « hello » en français ?", "Bonjour", "Merci", "Au revoir", "S'il vous plaît"],
            ["Quel est le pluriel courant de « un cheval » ?", "Des chevaux", "Des chevals", "Des cheval", "Des chevalles"],
            ["Dans « une maison blanche », quel mot s'accorde avec « maison » ?", "Blanche", "Une", "Maison", "Aucun"],
            ["En espagnol, dans quel cas le subjonctif est-il souvent employé ?", "Pour exprimer un souhait ou un doute", "Pour compter les objets", "Pour former tous les pluriels", "Pour indiquer uniquement le passé simple"],
            ["Combien de cas grammaticaux distingue généralement le latin classique ?", "6", "3", "4", "8"]
        ],
        cinema: [
            ["Qui dirige généralement le tournage artistique d'un film ?", "Le réalisateur", "Le projectionniste", "Le monteur son uniquement", "Le distributeur"],
            ["Quel film est le premier long-métrage d'animation des studios Pixar ?", "Toy Story", "Cars", "Monstres et Cie", "Le Monde de Nemo"],
            ["Qui a créé la saga « Star Wars » ?", "George Lucas", "Steven Spielberg", "James Cameron", "Ridley Scott"],
            ["Dans quelle ville se déroule principalement le film « Casablanca » ?", "Casablanca", "Rabat", "Le Caire", "Alger"],
            ["Quel film de 1927 est souvent cité comme premier grand film parlant ?", "Le Chanteur de jazz", "Metropolis", "Le Kid", "Nosferatu"],
            ["Dans quelle ville française le Festival de Cannes est-il organisé ?", "Cannes", "Lyon", "Marseille", "Nice"]
        ],
        logic: [
            ["Quel nombre vient ensuite : 2, 4, 8, 16, ... ?", "32", "24", "30", "64"],
            ["Trois pommes sont dans un panier. Tu en prends deux : combien en as-tu ?", "2", "1", "3", "5"],
            ["Quelle est la somme des angles intérieurs d'un triangle ?", "180°", "90°", "270°", "360°"],
            ["Quel nombre complète la suite : 3, 6, 12, 24, ... ?", "48", "36", "42", "30"],
            ["Si tous les Zorbs sont bleus et qu'aucun objet bleu n'est carré, un Zorb peut-il être carré ?", "Non", "Oui, toujours", "Seulement la nuit", "On sait qu'il est carré"],
            ["Une horloge indique 3 h 15. Quel est l'angle le plus petit entre les deux aiguilles ?", "7,5°", "0°", "15°", "30°"]
        ]
    };

    const moreQuestions = {
        culture: [
            ["Quelle est la monnaie officielle du Japon ?", "Le yen", "Le yuan", "Le won", "Le baht"],
            ["Combien de côtés possède un hexagone ?", "6", "5", "7", "8"],
            ["Quel animal est le plus grand mammifère vivant ?", "La baleine bleue", "L'éléphant d'Afrique", "Le cachalot", "La girafe"],
            ["Quelle est la capitale du Portugal ?", "Lisbonne", "Porto", "Madrid", "Séville"],
            ["Quel métal est liquide à température ambiante ?", "Le mercure", "Le fer", "L'aluminium", "Le zinc"],
            ["Combien de joueurs une équipe de basketball aligne-t-elle sur le terrain ?", "5", "6", "7", "11"]
        ],
        mathematics: [
            ["Combien vaut 15 % de 80 ?", "12", "8", "15", "18"],
            ["Quel est le périmètre d'un carré de côté 7 cm ?", "28 cm", "14 cm", "49 cm", "21 cm"],
            ["Simplifie la fraction 18/24.", "3/4", "2/3", "4/5", "6/8"],
            ["Quelle est la moyenne de 4, 8 et 12 ?", "8", "6", "10", "24"],
            ["Combien font 2⁵ ?", "32", "10", "16", "64"],
            ["Un article coûte 50 € et baisse de 20 %. Quel est son nouveau prix ?", "40 €", "30 €", "45 €", "48 €"]
        ],
        computer: [
            ["Quel composant conserve les données quand l'ordinateur est éteint ?", "Le SSD", "La mémoire vive", "Le processeur", "Le ventilateur"],
            ["Que signifie l'acronyme USB ?", "Universal Serial Bus", "United System Board", "Unified Storage Block", "Universal Signal Base"],
            ["Quel protocole sert principalement à envoyer des courriels ?", "SMTP", "FTP", "DHCP", "SSH"],
            ["À quoi sert principalement la mémoire vive (RAM) ?", "À garder temporairement les données utilisées", "À conserver les fichiers PC éteint", "À afficher les images", "À fournir Internet"],
            ["Quel système numérique utilise uniquement 0 et 1 ?", "Le système binaire", "Le système décimal", "Le système romain", "Le système hexadécimal"],
            ["Qu'est-ce qu'une sauvegarde informatique ?", "Une copie des données conservée pour les restaurer", "Un redémarrage", "Une mise à jour", "Un nettoyage de l'écran"]
        ],
        programming: [
            ["Quel mot-clé déclare une constante en JavaScript ?", "const", "varies", "define", "fixed"],
            ["Que renvoie JSON.parse() en JavaScript ?", "Une valeur JavaScript décodée depuis du JSON", "Une chaîne HTML", "Une requête réseau", "Un fichier CSS"],
            ["À quoi sert « return » dans une fonction ?", "À renvoyer une valeur et terminer la fonction", "À recommencer une boucle", "À créer un commentaire", "À charger une page"],
            ["Que représente un commit dans Git ?", "Un instantané enregistré des modifications", "Une branche distante", "Un fichier supprimé", "Un langage"],
            ["Quelle structure de données associe des clés à des valeurs ?", "Un dictionnaire", "Une pile", "Une file", "Un arbre binaire uniquement"],
            ["Que fait la méthode JavaScript Array.map() ?", "Crée un tableau transformé à partir de chaque élément", "Supprime le dernier élément", "Trie automatiquement", "Arrête une boucle"]
        ],
        science: [
            ["Quelle force maintient les planètes sur leur orbite autour du Soleil ?", "La gravitation", "La friction", "La poussée d'Archimède", "La force nucléaire"],
            ["Comment appelle-t-on le passage de l'eau liquide à la vapeur ?", "La vaporisation", "La condensation", "La solidification", "La fusion"],
            ["Quel organe filtre le sang et produit l'urine ?", "Le rein", "L'estomac", "Le pancréas", "La rate"],
            ["Quelle est l'unité de mesure de la fréquence ?", "Le hertz", "Le watt", "Le volt", "Le gramme"],
            ["Quelle planète est célèbre pour son vaste système d'anneaux ?", "Saturne", "Mercure", "Mars", "Vénus"],
            ["Quel est le centre d'un atome ?", "Le noyau", "L'électron", "La molécule", "L'ion"]
        ],
        physics: [
            ["Quelle est la vitesse approximative de la lumière dans le vide ?", "300 000 km/s", "30 000 km/s", "3 000 km/s", "1 500 km/s"],
            ["Dans quel milieu le son ne se propage-t-il pas ?", "Le vide", "L'eau", "L'acier", "L'air"],
            ["Quelle est l'unité de la puissance électrique ?", "Le watt", "Le joule", "L'ampère", "L'ohm"],
            ["Si la vitesse d'un objet double, que devient son énergie cinétique ?", "Elle est multipliée par quatre", "Elle double", "Elle est divisée par deux", "Elle ne change pas"],
            ["Quelle lentille est généralement utilisée pour corriger la myopie ?", "Une lentille divergente", "Une lentille convergente", "Un miroir plat", "Un prisme opaque"],
            ["Quelle unité mesure l'énergie ?", "Le joule", "Le watt", "Le newton", "Le pascal"]
        ],
        chemistry: [
            ["Quelle est la formule chimique du dioxyde de carbone ?", "CO₂", "CO", "C₂O", "CaO"],
            ["Comment appelle-t-on une substance dont le pH est inférieur à 7 ?", "Une substance acide", "Une substance basique", "Une substance neutre", "Un métal"],
            ["Quel gaz est libéré lors de la réaction entre un acide et un carbonate ?", "Le dioxyde de carbone", "L'oxygène", "L'azote", "Le chlore"],
            ["Quel est le symbole chimique de l'or ?", "Au", "Ag", "Fe", "Or"],
            ["Quelle particule du noyau atomique porte une charge positive ?", "Le proton", "Le neutron", "L'électron", "Le photon"],
            ["Comment appelle-t-on le passage direct d'un solide à un gaz ?", "La sublimation", "La fusion", "La condensation", "La liquéfaction"]
        ],
        biology: [
            ["Combien de chromosomes possède généralement une cellule humaine non reproductrice ?", "46", "23", "44", "48"],
            ["Quel vaisseau sanguin ramène généralement le sang vers le cœur ?", "Une veine", "Une artère", "Un tendon", "Un ligament"],
            ["Comment appelle-t-on un animal qui se nourrit uniquement de végétaux ?", "Un herbivore", "Un carnivore", "Un omnivore", "Un insectivore"],
            ["Quelle vitamine peut être synthétisée par la peau grâce au Soleil ?", "La vitamine D", "La vitamine C", "La vitamine B12", "La vitamine K"],
            ["Quel organe produit l'insuline ?", "Le pancréas", "Le foie", "La thyroïde", "La rate"],
            ["Comment nomme-t-on l'ensemble des réactions chimiques d'un organisme ?", "Le métabolisme", "La mitose", "La diffusion", "La fossilisation"]
        ],
        history: [
            ["Qui fut le premier empereur romain ?", "Auguste", "Jules César", "Néron", "Trajan"],
            ["Quelle cité antique est associée à la démocratie athénienne ?", "Athènes", "Sparte", "Troie", "Corinthe"],
            ["Quel navigateur atteint les Caraïbes en 1492 au service de l'Espagne ?", "Christophe Colomb", "Vasco de Gama", "Fernand de Magellan", "James Cook"],
            ["Quel mur est tombé en 1989, marquant la fin de la division de Berlin ?", "Le mur de Berlin", "Le mur d'Hadrien", "La Grande Muraille", "Le mur des Lamentations"],
            ["Quelle reine d'Égypte antique était alliée à Jules César et Marc Antoine ?", "Cléopâtre", "Hatchepsout", "Néfertiti", "Néfertari"],
            ["Quel événement historique débute en France en 1789 ?", "La Révolution française", "La guerre de Cent Ans", "La Fronde", "La Commune de Paris"]
        ],
        geography: [
            ["Quelle est la capitale du Canada ?", "Ottawa", "Toronto", "Vancouver", "Montréal"],
            ["Quel fleuve traverse Paris ?", "La Seine", "La Loire", "Le Rhône", "La Garonne"],
            ["Quel est le plus grand océan de la Terre ?", "L'océan Pacifique", "L'océan Atlantique", "L'océan Indien", "L'océan Arctique"],
            ["Quel pays européen a la forme d'une botte ?", "L'Italie", "La Grèce", "Le Portugal", "La Norvège"],
            ["Sur quel continent se trouve le mont Kilimandjaro ?", "Afrique", "Asie", "Europe", "Amérique du Sud"],
            ["Quelle est la capitale du Maroc ?", "Rabat", "Casablanca", "Marrakech", "Fès"]
        ],
        astronomy: [
            ["Quelle planète est la plus proche du Soleil ?", "Mercure", "Vénus", "La Terre", "Mars"],
            ["Comment appelle-t-on le passage apparent d'un astre devant un autre ?", "Un transit", "Une supernova", "Une rotation", "Une comète"],
            ["Quelle galaxie abrite le système solaire ?", "La Voie lactée", "Andromède", "Le Triangle", "Le Grand Nuage de Magellan"],
            ["Quelle planète est la plus grande du système solaire ?", "Jupiter", "Saturne", "Uranus", "Neptune"],
            ["Quel astronaute a été le premier à marcher sur la Lune ?", "Neil Armstrong", "Youri Gagarine", "Buzz Aldrin", "Alan Shepard"],
            ["Quel phénomène lumineux coloré peut apparaître près des pôles ?", "Une aurore polaire", "Un arc-en-ciel lunaire", "Une éclipse", "Un transit de Vénus"]
        ],
        literature: [
            ["Qui a écrit « Le Petit Prince » ?", "Antoine de Saint-Exupéry", "Jules Verne", "Albert Camus", "Marcel Pagnol"],
            ["Qui a écrit la série « Harry Potter » ?", "J. K. Rowling", "Suzanne Collins", "Terry Pratchett", "C. S. Lewis"],
            ["À quel genre littéraire associe-t-on généralement « Le Cid » de Corneille ?", "La tragédie classique", "Le conte philosophique", "Le roman policier", "L'épopée médiévale"],
            ["Qui a écrit le roman « 1984 » ?", "George Orwell", "Aldous Huxley", "Ray Bradbury", "H. G. Wells"],
            ["Quel poète français a écrit « Le Dormeur du val » ?", "Arthur Rimbaud", "Paul Verlaine", "Charles Baudelaire", "Guillaume Apollinaire"],
            ["Comment appelle-t-on le personnage qui s'oppose au protagoniste ?", "L'antagoniste", "Le narrateur", "Le figurant", "Le confident"]
        ],
        philosophy: [
            ["Quel courant antique cherche le bonheur par la maîtrise des passions ?", "Le stoïcisme", "Le scepticisme", "Le sophisme", "Le positivisme"],
            ["Quel philosophe grec a fondé le Lycée ?", "Aristote", "Platon", "Épicure", "Socrate"],
            ["Qui a formulé le doute méthodique dans les « Méditations métaphysiques » ?", "René Descartes", "Baruch Spinoza", "John Locke", "Thomas Hobbes"],
            ["À quel philosophe attribue-t-on souvent « L'homme est un loup pour l'homme » ?", "Thomas Hobbes", "Jean-Jacques Rousseau", "Voltaire", "Aristote"],
            ["Quel philosophe allemand a écrit « Le Capital » ?", "Karl Marx", "Max Weber", "Georg Hegel", "Friedrich Nietzsche"],
            ["Quel domaine philosophique étudie les règles du raisonnement valide ?", "La logique", "L'esthétique", "L'éthique appliquée", "La métaphysique uniquement"]
        ],
        economics: [
            ["Qu'est-ce qu'un budget équilibré ?", "Les recettes sont égales aux dépenses", "Les importations égalent les exportations", "Les prix ne changent jamais", "La dette égale le PIB"],
            ["Que désigne un monopole ?", "Un marché avec un seul vendeur", "Un marché avec un seul acheteur", "Un marché sans prix", "Une concurrence parfaite"],
            ["Quel est l'effet habituel d'une hausse des taux d'intérêt ?", "Le crédit devient plus coûteux", "Le crédit devient gratuit", "Les impôts disparaissent", "La monnaie change de nom"],
            ["Qu'est-ce que le commerce international ?", "Les échanges de biens et services entre pays", "Les achats d'une famille au magasin", "Le paiement des impôts locaux", "La production d'une seule entreprise"],
            ["Que signifie diversifier un portefeuille financier ?", "Répartir ses investissements entre différents actifs", "Investir tout dans une seule action", "Emprunter sans limite", "Vendre tous ses actifs chaque jour"],
            ["Que désigne généralement le chômage ?", "Une personne sans emploi qui en recherche un", "Toute personne qui étudie", "Toute personne retraitée", "La durée d'ouverture d'un magasin"]
        ],
        technology: [
            ["Quel appareil mesure la température ?", "Un thermomètre", "Un baromètre", "Un anémomètre", "Un altimètre"],
            ["Quel appareil transforme l'énergie mécanique d'une éolienne en électricité ?", "Un générateur", "Un radiateur", "Un moteur à essence", "Un transformateur d'image"],
            ["Que permet le GPS ?", "De déterminer une position grâce aux satellites", "De transmettre uniquement des courriels", "De détecter le son sous l'eau", "De produire de l'eau potable"],
            ["Quel objet transforme les vibrations sonores en signal électrique ?", "Un microphone", "Un haut-parleur", "Un écran", "Un clavier"],
            ["Quelle énergie une batterie stocke-t-elle principalement ?", "De l'énergie chimique", "De l'énergie nucléaire", "De l'énergie sonore", "De l'énergie gravitationnelle"],
            ["Quelle énergie une centrale hydroélectrique exploite-t-elle ?", "L'énergie de l'eau en mouvement", "La chaleur du noyau terrestre", "La lumière des étoiles", "La combustion du plastique"]
        ],
        sport: [
            ["Dans quel sport utilise-t-on un volant ?", "Le badminton", "Le tennis de table", "Le squash", "Le baseball"],
            ["Combien de points vaut un tir réussi derrière la ligne au basketball ?", "3", "1", "2", "4"],
            ["Quel pays est à l'origine du judo moderne ?", "Le Japon", "La Chine", "La Corée du Sud", "La Thaïlande"],
            ["Sur quelle surface se dispute traditionnellement Wimbledon ?", "Le gazon", "La terre battue", "Le béton", "La moquette"],
            ["Quel nageur a remporté 23 médailles d'or olympiques ?", "Michael Phelps", "Mark Spitz", "Ian Thorpe", "Caeleb Dressel"],
            ["Comment appelle-t-on un score de zéro au tennis ?", "Love", "Égalité", "Ace", "Set"]
        ],
        art: [
            ["Quel peintre a réalisé « La Nuit étoilée » ?", "Vincent van Gogh", "Pablo Picasso", "Salvador Dalí", "Paul Gauguin"],
            ["Quel instrument à cordes se joue généralement avec un archet ?", "Le violon", "La trompette", "La flûte", "Le piano"],
            ["Combien de touches possède généralement un piano moderne standard ?", "88", "76", "61", "100"],
            ["À quel mouvement artistique Claude Monet est-il associé ?", "L'impressionnisme", "Le cubisme", "Le surréalisme", "Le futurisme"],
            ["Quel instrument à percussion possède des lames accordées que l'on frappe ?", "Le xylophone", "Le hautbois", "Le trombone", "Le basson"],
            ["Comment appelle-t-on l'art de plier du papier pour créer des formes ?", "L'origami", "La mosaïque", "La gravure", "La fresque"]
        ],
        languages: [
            ["Quelle langue est principalement parlée au Brésil ?", "Le portugais", "L'espagnol", "Le français", "L'italien"],
            ["Quel est le féminin courant de « heureux » ?", "Heureuse", "Heureuxse", "Heureusee", "Heurouse"],
            ["Comment dit-on « merci » en espagnol ?", "Gracias", "Por favor", "Hola", "Adiós"],
            ["Dans « Nous avons terminé », quel est le sujet ?", "Nous", "Avons", "Terminé", "Il n'y a pas de sujet"],
            ["Quelle langue utilise les caractères hiragana et katakana ?", "Le japonais", "Le grec", "Le russe", "L'arabe"],
            ["Que signifie le préfixe « bi- » dans « bilingue » ?", "Deux", "Un", "Trois", "Plusieurs centaines"]
        ],
        cinema: [
            ["Quel personnage Disney est un lion héros du « Roi lion » ?", "Simba", "Timon", "Pumbaa", "Scar"],
            ["Quel est le nom du vaisseau de Han Solo dans Star Wars ?", "Le Faucon Millenium", "L'Étoile noire", "Le X-Wing", "Le Destroyer stellaire"],
            ["Dans quelle franchise trouve-t-on le personnage Mario ?", "Super Mario", "Sonic", "Pokémon", "Minecraft"],
            ["Quel réalisateur a signé le film « Titanic » de 1997 ?", "James Cameron", "Peter Jackson", "George Lucas", "Christopher Nolan"],
            ["Quel célèbre détective a été créé par Arthur Conan Doyle ?", "Sherlock Holmes", "Hercule Poirot", "Arsène Lupin", "Philip Marlowe"],
            ["Quel film d'animation met en scène Joie, Tristesse et Colère ?", "Vice-Versa", "Coco", "Ratatouille", "Là-haut"]
        ],
        logic: [
            ["Si tous les Lums sont des Tars et que tous les Tars sont des Mivs, les Lums sont-ils des Mivs ?", "Oui", "Non", "Seulement certains", "Impossible à déterminer"],
            ["Quel est le prochain nombre premier après 11 ?", "13", "12", "15", "17"],
            ["Dans une course, tu dépasses la personne en deuxième position. À quelle position es-tu ?", "Deuxième", "Première", "Troisième", "Dernière"],
            ["Combien de fois le chiffre 9 apparaît-il entre 1 et 100 inclus ?", "20", "10", "19", "11"],
            ["Un cube possède 6 faces. Combien de faces ont 3 cubes séparés au total ?", "18", "9", "12", "24"],
            ["Un escargot monte de 3 m le jour et descend de 2 m la nuit. En combien de jours sort-il d'un puits de 5 m ?", "3 jours", "5 jours", "4 jours", "2 jours"]
        ]
    };

    Object.entries(additionalQuestions).forEach(([domain, entries]) => {
        entries.push(...moreQuestions[domain]);
    });

    Object.entries(additionalQuestions).forEach(([domain, entries]) => {
        entries.forEach((entry, index) => {
            const difficulty = ["easy", "medium", "hard"][
                Math.min(2, Math.floor(index / (entries.length / 3)))
            ];
            const [text, correctAnswer, ...incorrectAnswers] = entry;
            const answers = [correctAnswer, ...incorrectAnswers];

            questionBank[domain][difficulty].push([
                text,
                answers,
                0,
                [
                    "Indice : mobilise les notions de " + domainNames[domain] + ".",
                    "Repère le concept clé demandé dans l'énoncé.",
                    "La bonne réponse est : " + correctAnswer + "."
                ]
            ]);
        });
    });


    // =================================================
    // 4. VARIABLES DU JEU
    // =================================================

    let selectedDifficulty = null;

    let questions = [];
    let currentQuestionIndex = 0;
    let activeLevelRun = null;

    let score = 0;
    let timeLeft = 20;

    let timer = null;
    let hintIndex = 0;

    let answered = false;
    let activeChallenge = null;
    let attemptedPlayers = new Set();
    let buzzedPlayerIndex = null;
    let onlineRoom = null;
    let onlineRoomState = null;
    let onlineRoomUnsubscribe = null;
    let onlineQuestionIndex = -1;
    let selectedOnlineDifficulty = "easy";
    let selectedLevel = 1;
    let currentAccountUid = null;
    let progressSaveQueue = Promise.resolve();
    const questionsPerLevel = 10;
    const plannedLevelCount = 60;
    const difficultyKeys = ["easy", "medium", "hard"];

    function createEmptyProgress() {
        return {
            version: 1,
            difficulties: {
                easy: { completedLevels: 0, totalXp: 0, activeRun: null },
                medium: { completedLevels: 0, totalXp: 0, activeRun: null },
                hard: { completedLevels: 0, totalXp: 0, activeRun: null }
            }
        };
    }

    function normalizeProgress(value) {
        const progress = createEmptyProgress();
        if (!value || typeof value !== "object" || !value.difficulties) {
            return progress;
        }

        difficultyKeys.forEach(difficulty => {
            const saved = value.difficulties[difficulty];
            if (!saved || typeof saved !== "object") {
                return;
            }

            const availableLevels = getAvailableLevelCount(difficulty);
            progress.difficulties[difficulty].completedLevels = Math.min(
                availableLevels,
                Math.max(0, Number.isInteger(saved.completedLevels) ? saved.completedLevels : 0)
            );
            progress.difficulties[difficulty].totalXp =
                Math.max(0, Number.isFinite(saved.totalXp) ? saved.totalXp : 0);

            const run = saved.activeRun;
            if (
                run &&
                run.difficulty === difficulty &&
                Number.isInteger(run.level) &&
                run.level > 0 &&
                run.level <= availableLevels &&
                Array.isArray(run.questions) &&
                run.questions.length === questionsPerLevel &&
                Number.isInteger(run.questionIndex) &&
                run.questionIndex >= 0 &&
                run.questionIndex < questionsPerLevel &&
                Number.isFinite(run.score)
            ) {
                progress.difficulties[difficulty].activeRun = {
                    difficulty,
                    level: run.level,
                    questions: run.questions,
                    questionIndex: run.questionIndex,
                    score: Math.max(0, run.score),
                    answered: Boolean(run.answered),
                    feedback: typeof run.feedback === "string" ? run.feedback : "",
                    answerIndex: Number.isInteger(run.answerIndex) ? run.answerIndex : null,
                    answerWasCorrect: Boolean(run.answerWasCorrect)
                };
            }
        });

        return progress;
    }

    function progressStorageKey(uid = currentAccountUid) {
        if (uid) {
            return "nexiqverse.quiz-progress.v1." + uid;
        }
        const profileKey = playerProfile && playerProfile.name
            ? encodeURIComponent(playerProfile.name.trim().toLowerCase())
            : "guest";
        return "nexiqverse.quiz-progress.v1.profile." + profileKey;
    }

    function loadStoredProgress(uid = currentAccountUid) {
        try {
            const saved = localStorage.getItem(progressStorageKey(uid));
            return saved ? normalizeProgress(JSON.parse(saved)) : createEmptyProgress();
        } catch (error) {
            setAccountStatus(
                "La progression locale n’a pas pu être lue : " + error.message,
                true
            );
            return createEmptyProgress();
        }
    }

    let playerProgress = loadStoredProgress(null);

    function setAccountStatus(message, isError = false) {
        if (!accountStatus) {
            return;
        }
        accountStatus.textContent = message;
        accountStatus.style.color = isError ? "#f87171" : "";
    }

    function isValidProfilePhoto(photo) {
        return typeof photo === "string" &&
            photo.length <= 1000000 &&
            /^data:image\/(?:jpeg|png|webp);base64,/.test(photo);
    }

    function renderAvatar(elementId, profile) {
        const element = document.getElementById(elementId);
        element.textContent = "";
        if (isValidProfilePhoto(profile.photo)) {
            const image = document.createElement("img");
            image.src = profile.photo;
            image.alt = "Photo de " + profile.name;
            element.appendChild(image);
        } else {
            element.textContent = profile.avatar;
        }
    }

    function renderProfilePhotoPreview(photo, avatar) {
        const hasPhoto = isValidProfilePhoto(photo);
        profilePhotoPreview.hidden = !hasPhoto;
        profilePhotoFallback.hidden = hasPhoto;
        profilePhotoFallback.textContent = avatar;
        if (hasPhoto) {
            profilePhotoPreview.src = photo;
        } else {
            profilePhotoPreview.removeAttribute("src");
        }
        removeProfilePhotoButton.hidden = !hasPhoto;
    }

    function resizeProfilePhoto(file) {
        const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
        if (!allowedTypes.includes(file.type)) {
            return Promise.reject(
                new Error("Choisis une image JPG, PNG ou WEBP.")
            );
        }
        if (file.size > 10 * 1024 * 1024) {
            return Promise.reject(
                new Error("La photo doit faire moins de 10 Mo avant redimensionnement.")
            );
        }

        const imageUrl = URL.createObjectURL(file);
        return new Promise((resolve, reject) => {
            const image = new Image();
            image.onload = () => {
                try {
                    const scale = Math.min(1, 512 / Math.max(image.width, image.height));
                    const canvas = document.createElement("canvas");
                    canvas.width = Math.max(1, Math.round(image.width * scale));
                    canvas.height = Math.max(1, Math.round(image.height * scale));
                    const context = canvas.getContext("2d");
                    if (!context) {
                        throw new Error("Impossible de préparer cette image.");
                    }
                    context.drawImage(image, 0, 0, canvas.width, canvas.height);
                    resolve(canvas.toDataURL("image/jpeg", 0.82));
                } catch (error) {
                    reject(new Error("La photo n’a pas pu être traitée : " + error.message));
                } finally {
                    URL.revokeObjectURL(imageUrl);
                }
            };
            image.onerror = () => {
                URL.revokeObjectURL(imageUrl);
                reject(new Error("Impossible d’ouvrir ce fichier image."));
            };
            image.src = imageUrl;
        });
    }

    function applyPlayerProfile(profile) {
        playerProfile = profile;
        document.getElementById("hero-player-name").textContent = profile.name;
        document.getElementById("ranking-player-name").textContent = profile.name;
        document.getElementById("profile-player-name").textContent = profile.name;
        document.getElementById("profile-player-handle").textContent =
            "@" + profile.name.replace(/\s+/g, "_");
        renderAvatar("hero-player-avatar", profile);
        renderAvatar("ranking-player-avatar", profile);
        renderAvatar("profile-player-avatar", profile);
        document.getElementById("ranking-list").setAttribute(
            "aria-label",
            "Classement de " + profile.name
        );
        multiplayerPlayerName.value = profile.name;
        updatePlayerScoreDisplay();
    }

    function getPlayerTotalXp() {
        return difficultyKeys.reduce((total, difficulty) => {
            const progress = playerProgress.difficulties[difficulty];
            return total + progress.totalXp +
                (progress.activeRun ? progress.activeRun.score : 0);
        }, 0);
    }

    function updatePlayerScoreDisplay() {
        const totalXp = getPlayerTotalXp();
        const formattedXp = totalXp.toLocaleString("fr-FR");
        heroPlayerXp.textContent = totalXp + " XP";
        rankingPlayerXp.textContent = formattedXp;
        profilePlayerXp.textContent = totalXp + " XP";
        profilePlayerPoints.textContent = formattedXp;
    }

    function openProfileSetup() {
        profileSetupTitle.textContent = playerProfile
            ? "MODIFIE TON PROFIL JOUEUR"
            : "CRÉE TON PROFIL JOUEUR";
        profileDisplayName.value = playerProfile ? playerProfile.name : "";
        profileAvatarChoice.value = playerProfile ? playerProfile.avatar : "🐺";
        profilePhotoUpload.value = "";
        pendingProfilePhoto = null;
        renderProfilePhotoPreview(
            playerProfile ? playerProfile.photo : "",
            profileAvatarChoice.value
        );
        profileSetupStatus.textContent = "";
        profileSetupOverlay.hidden = false;
        profileDisplayName.focus();
    }

    function getDifficultyQuestionPool(difficulty) {
        return Object.values(questionBank)
            .flatMap(levels => levels[difficulty] || []);
    }

    function getAvailableLevelCount(difficulty) {
        return Math.min(
            plannedLevelCount,
            Math.floor(getDifficultyQuestionPool(difficulty).length / questionsPerLevel)
        );
    }

    function updateDifficultyProgress() {
        difficultyProgressLabels.forEach(label => {
            const difficulty = label.dataset.progressFor;
            const saved = playerProgress.difficulties[difficulty];
            const available = getAvailableLevelCount(difficulty);
            const nextLevel = Math.min(saved.completedLevels + 1, available);
            label.textContent = saved.completedLevels >= available
                ? available + " niveaux terminés · " + saved.totalXp + " XP"
                : "Niveau " + nextLevel + " / " + available +
                    " · " + saved.totalXp + " XP";
        });

        const availableCounts = difficultyKeys.map(getAvailableLevelCount);
        const minimumAvailable = Math.min(...availableCounts);
        levelAvailabilityNote.textContent =
            minimumAvailable + " niveaux jouables par difficulté pour l’instant " +
            "(" + questionsPerLevel + " questions chacun). " +
            plannedLevelCount + " niveaux sont prévus.";
    }

    function setAccountProgressReady(ready) {
        difficultyButtons.forEach(button => {
            button.disabled = !ready;
        });
    }

    function persistProgress() {
        const snapshot = JSON.parse(JSON.stringify(playerProgress));
        try {
            localStorage.setItem(progressStorageKey(), JSON.stringify(snapshot));
        } catch (error) {
            setAccountStatus(
                "La progression n’a pas pu être sauvegardée sur cet appareil : " +
                    error.message,
                true
            );
        }

        updateDifficultyProgress();
        updatePlayerScoreDisplay();
        if (!currentAccountUid || !window.NexiqverseMultiplayer.isConfigured()) {
            return;
        }

        const uid = currentAccountUid;
        progressSaveQueue = progressSaveQueue
            .then(() => window.NexiqverseMultiplayer.saveAccountProgress(uid, snapshot))
            .then(() => setAccountStatus("Progression synchronisée avec ton compte."))
            .catch(error => {
                setAccountStatus(
                    "Synchronisation avec le compte impossible : " + error.message,
                    true
                );
            });
    }

    function initializeAccountControls() {
        const firebase = window.NexiqverseMultiplayer;
        if (!firebase || !firebase.isConfigured()) {
            setAccountProgressReady(true);
            signInButton.disabled = true;
            createAccountButton.disabled = true;
            signOutButton.hidden = true;
            setAccountStatus(
                "Progression enregistrée sur cet appareil. Le compte en ligne est indisponible pour le moment."
            );
            updateDifficultyProgress();
            return;
        }

        setAccountProgressReady(false);
        try {
            firebase.observeAccount(async user => {
            if (!user || user.isAnonymous) {
                currentAccountUid = null;
                playerProgress = loadStoredProgress(null);
                accountPassword.value = "";
                signOutButton.hidden = true;
                signInButton.hidden = false;
                createAccountButton.hidden = false;
                setAccountStatus("Mode invité : progression sauvegardée sur cet appareil.");
                updateDifficultyProgress();
                setAccountProgressReady(true);
                return;
            }

            currentAccountUid = user.uid;
            setAccountProgressReady(false);
            accountEmail.value = user.email || "";
            accountPassword.value = "";
            signInButton.hidden = true;
            createAccountButton.hidden = true;
            signOutButton.hidden = false;

            try {
                const saved = await firebase.getAccountProgress(user.uid);
                const accountCache = localStorage.getItem(progressStorageKey(user.uid));
                const guestCache = localStorage.getItem(progressStorageKey(null));
                playerProgress = saved
                    ? normalizeProgress(saved)
                    : accountCache
                        ? loadStoredProgress(user.uid)
                        : loadStoredProgress(null);
                setAccountStatus(
                    saved
                        ? "Compte connecté. Progression récupérée."
                        : guestCache
                            ? "Compte connecté. Progression locale transférée vers ce compte."
                            : "Compte connecté. Une nouvelle progression va être créée."
                );
                persistProgress();
            } catch (error) {
                setAccountStatus(
                    "Impossible de charger la progression du compte : " +
                        error.message,
                    true
                );
            } finally {
                setAccountProgressReady(true);
            }
            updateDifficultyProgress();
            }, error => {
                setAccountStatus("Erreur d’authentification : " + error.message, true);
                setAccountProgressReady(true);
            });
        } catch (error) {
            setAccountStatus("Authentification indisponible : " + error.message, true);
            setAccountProgressReady(true);
        }

        createAccountButton.addEventListener("click", async () => {
            const email = accountEmail.value.trim();
            const password = accountPassword.value;
            if (!email || password.length < 6) {
                setAccountStatus(
                    "Entre une adresse e-mail et un mot de passe d’au moins 6 caractères.",
                    true
                );
                return;
            }

            createAccountButton.disabled = true;
            try {
                await firebase.createAccount(email, password);
                setAccountStatus("Compte créé. Synchronisation de la progression…");
            } catch (error) {
                setAccountStatus("Création du compte impossible : " + error.message, true);
            } finally {
                createAccountButton.disabled = false;
            }
        });

        signInButton.addEventListener("click", async () => {
            const email = accountEmail.value.trim();
            const password = accountPassword.value;
            if (!email || !password) {
                setAccountStatus("Entre ton adresse e-mail et ton mot de passe.", true);
                return;
            }

            signInButton.disabled = true;
            try {
                await firebase.signInAccount(email, password);
                setAccountStatus("Connexion réussie. Récupération de la progression…");
            } catch (error) {
                setAccountStatus("Connexion impossible : " + error.message, true);
            } finally {
                signInButton.disabled = false;
            }
        });

        signOutButton.addEventListener("click", async () => {
            signOutButton.disabled = true;
            try {
                await firebase.signOutAccount();
                setAccountStatus("Déconnecté. La progression locale reste disponible.");
            } catch (error) {
                setAccountStatus("Déconnexion impossible : " + error.message, true);
            } finally {
                signOutButton.disabled = false;
            }
        });

        updateDifficultyProgress();
    }

    initializeAccountControls();


    // =================================================
    // 5. FONCTIONS DE NAVIGATION
    // =================================================

    function goToSection(sectionId) {

        const section = document.getElementById(sectionId);

        if (section) {
            section.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }


    function showOnlyQuizScreen(screenToShow) {

        const screens = [
            difficultyScreen,
            challengeSetup,
            questionScreen,
            resultScreen
        ];

        screens.forEach(screen => {
            if (screen) {
                screen.hidden = true;
            }
        });

        if (screenToShow) {
            screenToShow.hidden = false;
        }
    }


    function stopTimer() {

        if (timer !== null) {
            clearInterval(timer);
            timer = null;
        }

    }

    function closeOnlineRoom() {
        stopTimer();
        if (onlineRoomUnsubscribe) {
            onlineRoomUnsubscribe();
            onlineRoomUnsubscribe = null;
        }
        onlineRoom = null;
        onlineRoomState = null;
        onlineQuestionIndex = -1;
    }

    function showMultiplayerError(error) {
        multiplayerError.textContent =
            error && error.message
                ? error.message
                : "La connexion multijoueur a échoué. Vérifie ta connexion et réessaie.";
        multiplayerError.hidden = false;
    }

    const onlineDifficultyLabels = {
        easy: "facile",
        medium: "moyen",
        hard: "difficile"
    };

    function selectOnlineDifficulty(difficulty, disabled = false) {
        selectedOnlineDifficulty = difficulty;
        onlineDifficultyButtons.forEach(button => {
            const isSelected = button.dataset.difficulty === difficulty;
            button.classList.toggle("selected", isSelected);
            button.setAttribute("aria-pressed", String(isSelected));
            button.disabled = disabled;
        });
        onlineDifficultyStatus.textContent =
            "Difficulté du niveau : " +
            (onlineDifficultyLabels[difficulty] || "facile") + ".";
    }

    function updateOnlinePlayers(state) {
        const order = state.playerOrder || [];
        const players = state.players || {};
        const isTeamChallenge = activeChallenge.mode !== "duel";
        const getTeamIndex = uid => {
            const player = players[uid];
            return player && (player.team === 0 || player.team === 1)
                ? player.team
                : Math.max(0, order.indexOf(uid)) % 2;
        };
        if (isTeamChallenge) {
            const teamMembers = [0, 1].map(team =>
                order
                    .filter(uid => getTeamIndex(uid) === team)
                    .map(uid => players[uid].name)
            );
            activeChallenge.playerNames = teamMembers.map((members, index) =>
                "Équipe " + (index + 1) +
                (members.length ? " (" + members.join(", ") + ")" : "")
            );
            activeChallenge.scores = [0, 1].map(team =>
                Number.isFinite(state.teamScores && state.teamScores[team])
                    ? state.teamScores[team]
                    : order
                        .filter(uid => getTeamIndex(uid) === team)
                        .reduce((total, uid) => total + (players[uid].score || 0), 0)
            );
        } else {
            activeChallenge.playerNames = order.map(uid => players[uid].name);
            activeChallenge.scores = order.map(uid => players[uid].score || 0);
        }
        activeChallenge.currentLevel = (state.levelIndex || 0) + 1;
        activeChallenge.levelCount = state.levelCount || 3;
        activeChallenge.selectedDifficulty =
            state.selectedDifficulty || activeChallenge.selectedDifficulty;
        activeChallenge.usedQuestions = state.usedQuestions || [];
        buzzerPlayerOne.textContent = activeChallenge.playerNames[0] || "Joueur 1";
        buzzerPlayerTwo.textContent = activeChallenge.playerNames[1] || "Joueur 2";
        quizScore.textContent =
            (activeChallenge.scores[0] || 0) + " – " +
            (activeChallenge.scores[1] || 0);
    }

    function renderOnlineQuestion(state) {
        if (!onlineRoom || !activeChallenge) {
            return;
        }

        const order = state.playerOrder || [];
        const attempts = state.attempts || [];
        const players = state.players || {};
        const getTeamIndex = uid => {
            const player = players[uid];
            return player && (player.team === 0 || player.team === 1)
                ? player.team
                : Math.max(0, order.indexOf(uid)) % 2;
        };
        const isTeamChallenge = activeChallenge.mode !== "duel";
        const localPlayerIndex = isTeamChallenge
            ? getTeamIndex(onlineRoom.uid)
            : order.indexOf(onlineRoom.uid);
        const questionStatus = state.questionStatus;
        const buzzedIndex = state.buzzedUid
            ? (isTeamChallenge
                ? getTeamIndex(state.buzzedUid)
                : order.indexOf(state.buzzedUid))
            : -1;

        attemptedPlayers = new Set(
            attempts.map(uid => isTeamChallenge
                ? getTeamIndex(uid)
                : order.indexOf(uid)
            ).filter(index => index >= 0)
        );
        buzzedPlayerIndex = buzzedIndex >= 0 ? buzzedIndex : null;
        buzzerButtons.forEach((button, index) => {
            button.disabled =
                questionStatus !== "open" ||
                index !== localPlayerIndex ||
                attemptedPlayers.has(index);
        });

        if (questionStatus === "answering") {
            const isMyAnswer = state.buzzedUid === onlineRoom.uid;
            buzzerAnswerForm.hidden = !isMyAnswer;
            buzzerStatus.textContent = isMyAnswer
                ? "Tu as la main ! Écris ta réponse avant la fin du chrono."
                : activeChallenge.playerNames[buzzedIndex] + " est en train de répondre.";
            return;
        }

        buzzerAnswerForm.hidden = true;
        if (questionStatus === "resolved") {
            answered = true;
            stopTimer();
            buzzerStatus.textContent = state.resultMessage || "Question terminée.";
            const question = questions[currentQuestionIndex];
            feedback.textContent =
                "La bonne réponse était : " + question[1][question[2]];
            feedback.style.color = "#ffd700";
            finishQuestion();
            nextQuestionButton.disabled = onlineRoom.uid !== state.hostUid;
            if (onlineRoom.uid !== state.hostUid) {
                nextQuestionButton.textContent = "EN ATTENTE DE L’HÔTE";
            }
            return;
        }

        buzzerStatus.textContent =
            state.resultMessage ||
            "Appuie sur ton buzzer dès que tu connais la réponse.";
        if (state.resultMessage) {
            feedback.textContent = state.resultMessage;
            feedback.style.color = "#f59e0b";
        }
    }

    function handleOnlineRoomChange(state) {
        if (!onlineRoom || !activeChallenge) {
            return;
        }

        onlineRoomState = state;
        if (activeChallenge.mode !== state.mode) {
            activeChallenge.mode = state.mode;
            const modeTitles = {
                duel: "DUEL EN LIGNE",
                competition: "COMPÉTITION EN LIGNE",
                tournament: "TOURNOI EN LIGNE"
            };
            const title = modeTitles[state.mode] || "PARTIE EN LIGNE";
            activeChallenge.title = title;
            quizSectionHeading.textContent = title;
            challengeSetupTitle.textContent = title;
        }
        updateOnlinePlayers(state);

        if (state.status === "waiting") {
            challengeSetup.hidden = false;
            roomConnectControls.hidden = true;
            roomLobby.hidden = false;
            levelProgression.hidden = true;
            roomCodeDisplay.textContent = onlineRoom.code;
            const playerCount = (state.playerOrder || []).length;
            const isDuel = activeChallenge.mode === "duel";
            const minimumPlayers = isDuel ? 2 : 4;
            const players = state.players || {};
            const playerOrder = state.playerOrder || [];
            const playersMessage = isDuel
                ? playerCount + " / 2 joueurs"
                : playerCount + " joueur(s) · minimum 4 · équipes équilibrées automatiquement";
            roomTeamRoster.hidden = isDuel;
            if (!isDuel) {
                const teamNames = [0, 1].map(team => {
                    const names = playerOrder
                        .filter((uid, index) =>
                            players[uid] && (players[uid].team === 0 || players[uid].team === 1)
                                ? players[uid].team === team
                                : index % 2 === team
                        )
                        .map(uid => players[uid].name);
                    return "Équipe " + (team + 1) + " : " +
                        (names.length ? names.join(", ") : "en attente");
                });
                roomTeamRoster.textContent = teamNames.join(" · ");
            }
            roomLobbyStatus.textContent = playerCount < minimumPlayers
                ? playersMessage + " — en attente d’autres joueurs…"
                : playersMessage + " — l’hôte peut lancer la partie.";
            selectOnlineDifficulty(
                state.selectedDifficulty || "easy",
                onlineRoom.uid !== state.hostUid
            );
            startOnlineGameButton.hidden =
                onlineRoom.uid !== state.hostUid ||
                (isDuel ? playerCount !== 2 : playerCount < minimumPlayers);
            return;
        }

        if (state.status === "levelComplete") {
            showOnlyQuizScreen(challengeSetup);
            challengeSetupTitle.textContent =
                "NIVEAU " + (state.levelIndex + 2) + " À PRÉPARER";
            roomConnectControls.hidden = true;
            roomLobby.hidden = true;
            levelProgression.hidden = false;
            const isHost = onlineRoom.uid === state.hostUid;
            selectOnlineDifficulty(
                state.nextDifficulty || state.selectedDifficulty || "easy",
                !isHost
            );
            levelProgressionStatus.textContent = isHost
                ? "Niveau " + (state.levelIndex + 1) +
                    " terminé ! Choisis la difficulté du niveau " +
                    (state.levelIndex + 2) + "."
                : "Niveau " + (state.levelIndex + 1) +
                    " terminé. L’hôte choisit la difficulté du niveau suivant.";
            startNextLevelButton.hidden = !isHost;
            return;
        }

        if (state.status === "playing") {
            challengeSetup.hidden = true;
            levelProgression.hidden = true;
            challengeModeBanner.hidden = false;
            challengeModeBanner.textContent =
                "Niveau " + activeChallenge.currentLevel + " / " +
                activeChallenge.levelCount + " · Difficulté " +
                (onlineDifficultyLabels[state.selectedDifficulty] || "facile") +
                " · questions de toutes les catégories.";
            questions = state.questions || questions;
            if (onlineQuestionIndex !== state.questionIndex) {
                onlineQuestionIndex = state.questionIndex;
                currentQuestionIndex = state.questionIndex;
                showOnlyQuizScreen(questionScreen);
                displayQuestion();
            }
            renderOnlineQuestion(state);
            return;
        }

        if (state.status === "finished" && resultScreen.hidden) {
            answered = true;
            endQuiz();
        }
    }

    function watchOnlineRoom(room) {
        onlineRoom = room;
        onlineRoomUnsubscribe = window.NexiqverseMultiplayer.listen(
            room.code,
            handleOnlineRoomChange,
            showMultiplayerError
        );
    }


    // =================================================
    // 6. OUVRIR QUIZVERSE
    // =================================================

    function openQuizverse() {

        closeOnlineRoom();
        activeChallenge = null;
        challengeModeBanner.hidden = true;
        challengeResultSummary.hidden = true;
        challengeSetup.hidden = true;
        buzzerPanel.hidden = true;
        levelResumePanel.hidden = true;
        levelResultSummary.hidden = true;
        quizSectionHeading.textContent = "QUIZVERSE";
        quizResultTitle.textContent = "QUIZ TERMINÉ !";

        const quizSection = document.getElementById("quizverse-game");

        quizSection.hidden = false;

        showOnlyQuizScreen(difficultyScreen);

        goToSection("quizverse-game");

        resetGame();
    }


    if (quizButton) {
        quizButton.addEventListener("click", openQuizverse);
    }


    // =================================================
    // 7. CHOISIR LA DIFFICULTÉ
    // =================================================

    difficultyButtons.forEach(button => {

        button.addEventListener("click", () => {

            selectedDifficulty = button.dataset.difficulty;

            showLevelResumeOptions();

        });

    });

    function showLevelResumeOptions() {
        const saved = playerProgress.difficulties[selectedDifficulty];
        const availableLevels = getAvailableLevelCount(selectedDifficulty);
        if (availableLevels === 0) {
            levelResumePanel.hidden = false;
            levelResumeStatus.textContent =
                "Aucun niveau complet n’est disponible pour cette difficulté.";
            continueLevelButton.disabled = true;
            return;
        }

        const activeRun = saved.activeRun;
        const nextLevel = saved.completedLevels + 1;
        levelResumePanel.hidden = Boolean(
            !activeRun && saved.completedLevels === 0
        );

        if (levelResumePanel.hidden) {
            startQuiz(null, 1);
            return;
        }

        if (activeRun) {
            levelResumeStatus.textContent =
                "Partie en cours : niveau " + activeRun.level + " / " +
                availableLevels + ", question " +
                (activeRun.questionIndex + 1) + " / " + questionsPerLevel +
                ", " + activeRun.score + " XP gagnés dans ce niveau.";
            continueLevelButton.textContent = "CONTINUER LA PARTIE";
            continueLevelButton.disabled = false;
        } else if (nextLevel <= availableLevels) {
            levelResumeStatus.textContent =
                "Tu as terminé " + saved.completedLevels + " niveau(x). " +
                "Continuer au niveau " + nextLevel + " avec " +
                saved.totalXp + " XP cumulés ?";
            continueLevelButton.textContent = "CONTINUER AU NIVEAU " + nextLevel;
            continueLevelButton.disabled = false;
        } else {
            levelResumeStatus.textContent =
                "Tu as terminé les " + availableLevels +
                " niveaux actuellement disponibles (" + saved.totalXp +
                " XP). Les autres niveaux ne sont pas encore remplis de questions.";
            continueLevelButton.textContent = "TOUS LES NIVEAUX DISPONIBLES SONT TERMINÉS";
            continueLevelButton.disabled = true;
        }

        restartProgressionButton.textContent = "RECOMMENCER AU NIVEAU 1";
    }

    continueLevelButton.addEventListener("click", () => {
        const saved = playerProgress.difficulties[selectedDifficulty];
        const activeRun = saved.activeRun;
        levelResumePanel.hidden = true;
        if (activeRun) {
            startQuiz(activeRun.questions, activeRun.level, activeRun);
        } else {
            startQuiz(null, saved.completedLevels + 1);
        }
    });

    restartProgressionButton.addEventListener("click", () => {
        if (!window.confirm(
            "Recommencer cette difficulté effacera ses niveaux terminés et ses XP. Continuer ?"
        )) {
            return;
        }

        playerProgress.difficulties[selectedDifficulty] = {
            completedLevels: 0,
            totalXp: 0,
            activeRun: null
        };
        persistProgress();
        levelResumePanel.hidden = true;
        startQuiz(null, 1);
    });


    // =================================================
    // 8. MÉLANGER LES QUESTIONS
    // =================================================

    function shuffleArray(array) {

        const shuffled = [...array];

        for (let i = shuffled.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [shuffled[i], shuffled[j]] =
                [shuffled[j], shuffled[i]];

        }

        return shuffled;
    }

    function getLevelQuestions(difficulty, level) {
        const pool = getDifficultyQuestionPool(difficulty);
        const start = (level - 1) * questionsPerLevel;
        const levelQuestions = pool.slice(start, start + questionsPerLevel);
        if (levelQuestions.length !== questionsPerLevel) {
            throw new Error(
                "Les questions de ce niveau ne sont pas encore disponibles."
            );
        }
        return shuffleArray(levelQuestions);
    }

    function createChallengeLevelQuestions(difficulty, usedQuestionTexts = []) {
        const used = new Set(usedQuestionTexts);
        const domains = shuffleArray(Object.entries(questionBank))
            .map(([name, levels]) => ({
                name,
                questions: shuffleArray(
                    (levels[difficulty] || []).filter(question => !used.has(question[0]))
                ),
                previouslyUsed: Object.values(levels)
                    .flat()
                    .some(question => used.has(question[0]))
            }))
            .filter(domain => domain.questions.length > 0);

        const questionsPerLevel = activeChallenge.questionsPerLevel || 15;
        if (domains.length < questionsPerLevel) {
            throw new Error("Il ne reste pas assez de questions pour ce niveau.");
        }

        const variedDomains = [
            ...shuffleArray(domains.filter(domain => !domain.previouslyUsed)),
            ...shuffleArray(domains.filter(domain => domain.previouslyUsed))
        ];
        return variedDomains
            .slice(0, questionsPerLevel)
            .map(domain => domain.questions[0]);
    }


    // =================================================
    // 9. DÉMARRER UNE PARTIE
    // =================================================

    function startQuiz(questionSet = null, level = 1, resumeState = null) {
        selectedLevel = level;
        try {
            questions = questionSet
                ? [...questionSet]
                : getLevelQuestions(selectedDifficulty, selectedLevel);
        } catch (error) {
            levelResumePanel.hidden = false;
            levelResumeStatus.textContent = error.message;
            return;
        }

        if (questions.length !== questionsPerLevel) {
            levelResumePanel.hidden = false;
            levelResumeStatus.textContent =
                "Un niveau doit contenir exactement " + questionsPerLevel +
                " questions. Les données sauvegardées sont invalides.";
            return;
        }

        currentQuestionIndex = resumeState ? resumeState.questionIndex : 0;
        score = resumeState ? resumeState.score : 0;
        activeLevelRun = {
            difficulty: selectedDifficulty,
            level: selectedLevel,
            questions,
            questionIndex: currentQuestionIndex,
            score,
            answered: Boolean(resumeState && resumeState.answered),
            feedback: resumeState ? resumeState.feedback : "",
            answerIndex: resumeState ? resumeState.answerIndex : null,
            answerWasCorrect: Boolean(resumeState && resumeState.answerWasCorrect)
        };
        playerProgress.difficulties[selectedDifficulty].activeRun = activeLevelRun;

        quizScore.textContent = score;
        showOnlyQuizScreen(questionScreen);
        challengeSetup.hidden = true;
        displayQuestion(resumeState);
    }


    function startChallenge(mode) {

        const challengeModes = {
            duel: {
                title: "DUEL EN LIGNE",
                playerNames: ["NovaVex", "Joueur 2"],
                questionsPerLevel: 15
            },
            competition: {
                title: "COMPÉTITION EN LIGNE",
                playerNames: ["NovaVex", "Joueur 2"],
                questionsPerLevel: 15
            },
            tournament: {
                title: "TOURNOI EN LIGNE",
                playerNames: ["NovaVex", "Joueur 2"],
                questionsPerLevel: 15
            }
        };
        const challenge = challengeModes[mode];

        if (!challenge) {
            return;
        }

        closeOnlineRoom();
        resetGame();
        activeChallenge = {
            ...challenge,
            mode,
            online: true,
            scores: [0, 0],
            currentLevel: 1,
            levelCount: 3,
            selectedDifficulty: "easy",
            usedQuestions: []
        };
        selectedOnlineDifficulty = "easy";

        document.getElementById("quizverse-game").hidden = false;
        quizSectionHeading.textContent = challenge.title;
        challengeSetupTitle.textContent = challenge.title;
        selectOnlineDifficulty("easy");
        challengeModeBanner.hidden = true;
        challengeResultSummary.hidden = true;
        buzzerPanel.hidden = true;
        quizResultTitle.textContent = "QUIZ TERMINÉ !";
        showOnlyQuizScreen(null);
        challengeSetup.hidden = false;
        roomConnectControls.hidden = false;
        createRoomButton.hidden = false;
        joinRoomButton.hidden = false;
        joinRoomCode.disabled = false;
        multiplayerPlayerName.disabled = false;
        roomLobby.hidden = true;
        multiplayerError.hidden = true;
        levelProgression.hidden = true;
        startNextLevelButton.hidden = true;
        multiplayerConfigHelp.hidden =
            window.NexiqverseMultiplayer.isConfigured();
        goToSection("quizverse-game");

    }

    function enteredPlayerName() {
        const name = multiplayerPlayerName.value.trim().slice(0, 24);
        if (!name) {
            multiplayerPlayerName.setCustomValidity("Entre ton nom de joueur.");
            multiplayerPlayerName.reportValidity();
            return "";
        }
        multiplayerPlayerName.setCustomValidity("");
        return name;
    }

    onlineDifficultyButtons.forEach(button => {
        button.addEventListener("click", async () => {
            if (button.disabled) {
                return;
            }

            const difficulty = button.dataset.difficulty;
            selectOnlineDifficulty(difficulty);
            if (!onlineRoom || !onlineRoom.isHost) {
                return;
            }

            try {
                const committed = await window.NexiqverseMultiplayer.updateDifficulty(
                    onlineRoom.code,
                    onlineRoom.uid,
                    difficulty
                );
                if (!committed) {
                    showMultiplayerError(
                        new Error("La difficulté n’a pas pu être mise à jour.")
                    );
                }
            } catch (error) {
                showMultiplayerError(error);
            }
        });
    });

    createRoomButton.addEventListener("click", async () => {
        const playerName = enteredPlayerName();
        if (!playerName) {
            return;
        }

        multiplayerError.hidden = true;
        try {
            const room = await window.NexiqverseMultiplayer.createRoom(
                activeChallenge.mode,
                playerName,
                selectedOnlineDifficulty
            );
            activeChallenge.playerNames[0] = playerName;
            watchOnlineRoom(room);
            roomConnectControls.hidden = true;
            createRoomButton.hidden = true;
            joinRoomButton.hidden = true;
            joinRoomCode.disabled = true;
            multiplayerPlayerName.disabled = true;
            roomLobby.hidden = false;
            roomCodeDisplay.textContent = room.code;
            roomLobbyStatus.textContent = activeChallenge.mode === "duel"
                ? "En attente du deuxième joueur…"
                : "En attente d’au moins quatre joueurs pour former deux équipes.";
        } catch (error) {
            showMultiplayerError(error);
        }
    });

    joinRoomButton.addEventListener("click", async () => {
        const playerName = enteredPlayerName();
        if (!playerName) {
            return;
        }

        const code = joinRoomCode.value.trim().toUpperCase();
        if (!/^[A-Z0-9]{8}$/.test(code)) {
            joinRoomCode.setCustomValidity("Entre le code de salle à 8 caractères.");
            joinRoomCode.reportValidity();
            return;
        }

        joinRoomCode.setCustomValidity("");
        multiplayerError.hidden = true;
        try {
            const room = await window.NexiqverseMultiplayer.joinRoom(
                code,
                playerName
            );
            watchOnlineRoom(room);
            roomConnectControls.hidden = true;
            createRoomButton.hidden = true;
            joinRoomButton.hidden = true;
            joinRoomCode.disabled = true;
            multiplayerPlayerName.disabled = true;
            roomLobby.hidden = false;
            roomCodeDisplay.textContent = room.code;
            roomLobbyStatus.textContent = "Connecté à la salle. En attente du lancement par l’hôte…";
        } catch (error) {
            showMultiplayerError(error);
        }
    });

    startOnlineGameButton.addEventListener("click", async () => {
        if (!onlineRoom || !activeChallenge) {
            return;
        }

        multiplayerError.hidden = true;
        try {
            const questionsForLevel = createChallengeLevelQuestions(
                selectedOnlineDifficulty,
                activeChallenge.usedQuestions
            );
            await window.NexiqverseMultiplayer.startRoom(
                onlineRoom.code,
                onlineRoom.uid,
                selectedOnlineDifficulty,
                questionsForLevel
            );
        } catch (error) {
            showMultiplayerError(error);
        }
    });

    startNextLevelButton.addEventListener("click", async () => {
        if (!onlineRoom || !activeChallenge) {
            return;
        }

        multiplayerError.hidden = true;
        try {
            const questionsForLevel = createChallengeLevelQuestions(
                selectedOnlineDifficulty,
                activeChallenge.usedQuestions
            );
            await window.NexiqverseMultiplayer.startNextLevel(
                onlineRoom.code,
                onlineRoom.uid,
                selectedOnlineDifficulty,
                questionsForLevel
            );
        } catch (error) {
            showMultiplayerError(error);
        }
    });


    // =================================================
    // 11. AFFICHER UNE QUESTION
    // =================================================

    function displayQuestion(resumeState = null) {

        stopTimer();
        challengeSetup.hidden = true;

        answered = Boolean(resumeState && resumeState.answered);
        hintIndex = 0;
        timeLeft = 20;

        const question = questions[currentQuestionIndex];
        if (activeLevelRun && !activeChallenge && !resumeState) {
            activeLevelRun.questionIndex = currentQuestionIndex;
            activeLevelRun.answered = false;
            activeLevelRun.feedback = "";
            activeLevelRun.answerIndex = null;
            activeLevelRun.answerWasCorrect = false;
        }

        quizTopBar.hidden = false;
        quizProgressContainer.hidden = false;
        questionCard.hidden = false;

        if (activeChallenge && activeChallenge.mode === "tournament") {
            challengeModeBanner.textContent =
                "TOURNOI NEXIQVERSE · Niveau " +
                activeChallenge.currentLevel + " / " +
                activeChallenge.levelCount + " · 15 questions par niveau.";
        } else if (activeChallenge && activeChallenge.online) {
            challengeModeBanner.textContent =
                activeChallenge.title + " · Niveau " +
                activeChallenge.currentLevel + " / " +
                activeChallenge.levelCount + " · 15 questions par niveau.";
        }

        questionNumber.textContent = activeChallenge
            ? "Question " + (currentQuestionIndex + 1) + " / " + questions.length
            : "Niveau " + selectedLevel + " / " +
                getAvailableLevelCount(selectedDifficulty) + " · Question " +
                (currentQuestionIndex + 1) + " / " + questionsPerLevel;

        quizTimer.textContent = timeLeft;

        questionText.textContent = question[0];

        feedback.textContent = "";

        answersContainer.innerHTML = "";
        answersContainer.hidden = Boolean(activeChallenge);
        buzzerPanel.hidden = !activeChallenge;
        hintButton.hidden = Boolean(activeChallenge);

        hintBox.hidden = true;

        hintText.textContent = "";

        nextQuestionButton.hidden = true;
        nextQuestionButton.disabled = false;
        if (
            activeChallenge && activeChallenge.online &&
            currentQuestionIndex === questions.length - 1 &&
            activeChallenge.currentLevel < activeChallenge.levelCount
        ) {
            nextQuestionButton.textContent =
                "TERMINER LE NIVEAU " + activeChallenge.currentLevel;
        } else {
            nextQuestionButton.textContent =
                currentQuestionIndex === questions.length - 1
                    ? "VOIR LES RÉSULTATS"
                    : "QUESTION SUIVANTE";
        }

        hintButton.disabled = false;

        hintButton.style.opacity = "1";

        hintBox.dataset.revealed = "false";

        revealAnswerButton.disabled = false;

        nextHintButton.disabled = false;

        progressBar.style.width =
            (currentQuestionIndex / questions.length * 100) + "%";

        if (activeChallenge) {
            attemptedPlayers = new Set();
            buzzedPlayerIndex = null;
            buzzerPlayerOne.textContent = activeChallenge.playerNames[0] || "Joueur 1";
            buzzerPlayerTwo.textContent = activeChallenge.playerNames[1] || "Joueur 2";
            buzzerStatus.textContent = "Appuyez sur votre buzzer pour répondre.";
            buzzerAnswerForm.hidden = true;
            buzzerAnswerInput.value = "";
            buzzerButtons.forEach(button => {
                button.disabled = Boolean(activeChallenge.online);
            });
            quizScore.textContent =
                (activeChallenge.scores[0] || 0) + " – " +
                (activeChallenge.scores[1] || 0);
        } else {
            quizScore.textContent = score;
        }

        // Mélange des réponses sans perdre la bonne réponse.

        const correctAnswer = question[2];

        const answerObjects = question[1].map((answer, index) => ({
            text: answer,
            correct: index === correctAnswer,
            answerIndex: index
        }));

        const shuffledAnswers = shuffleArray(answerObjects);


        shuffledAnswers.forEach(answer => {

            const button = document.createElement("button");

            button.className = "answer-button";

            button.textContent = answer.text;

            button.dataset.correct = answer.correct;
            button.dataset.answerIndex = answer.answerIndex;

            button.addEventListener("click", () => {

                checkAnswer(button, answer.correct);

            });

            answersContainer.appendChild(button);

        });


        if (resumeState && resumeState.answered) {
            stopTimer();
            showCorrectAnswer();
            if (resumeState.answerIndex !== null && !resumeState.answerWasCorrect) {
                const selectedAnswer = answersContainer.querySelector(
                    '[data-answer-index="' + resumeState.answerIndex + '"]'
                );
                if (selectedAnswer) {
                    selectedAnswer.classList.add("incorrect");
                }
            }
            feedback.textContent =
                resumeState.feedback || "Question déjà terminée. Passe à la suivante.";
            feedback.style.color = resumeState.answerWasCorrect ? "#22c55e" : "#f59e0b";
            finishQuestion();
        } else {
            startTimer();
            if (activeLevelRun && !activeChallenge) {
                activeLevelRun.questionIndex = currentQuestionIndex;
                persistProgress();
            }
        }

    }

    function revealChallengeAnswer(message) {

        answered = true;
        stopTimer();
        buzzerAnswerForm.hidden = true;
        buzzerStatus.textContent = message;
        feedback.textContent =
            "La bonne réponse était : " +
            questions[currentQuestionIndex][1][questions[currentQuestionIndex][2]];
        feedback.style.color = "#ffd700";
        buzzerButtons.forEach(button => {
            button.disabled = true;
        });
        finishQuestion();

    }

    buzzerButtons.forEach(button => {

        button.addEventListener("click", () => {

            const playerIndex = Number(button.dataset.player);

            if (!activeChallenge || answered || buzzedPlayerIndex !== null ||
                attemptedPlayers.has(playerIndex)) {
                return;
            }

            if (activeChallenge.online) {
                if (!onlineRoom || onlineRoomState.questionStatus !== "open") {
                    return;
                }
                window.NexiqverseMultiplayer.buzz(
                    onlineRoom.code,
                    onlineRoom.uid
                ).then(committed => {
                    if (!committed) {
                        buzzerStatus.textContent =
                            "Le buzzer a déjà été pris ou le temps est écoulé.";
                    }
                }).catch(showMultiplayerError);
                return;
            }

            buzzedPlayerIndex = playerIndex;
            buzzerButtons.forEach(buzzer => {
                buzzer.disabled = true;
            });
            buzzerAnswerForm.hidden = false;
            buzzerStatus.textContent =
                activeChallenge.playerNames[playerIndex] + " a la main ! Écris ta réponse.";
            buzzerAnswerInput.value = "";
            buzzerAnswerInput.focus();

        });

    });

    buzzerAnswerForm.addEventListener("submit", async event => {

        event.preventDefault();

        if (!activeChallenge || answered || buzzedPlayerIndex === null) {
            return;
        }

        const answer = buzzerAnswerInput.value.trim()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLocaleLowerCase()
            .replace(/[^\p{L}\p{N}]+/gu, " ");
        const correctAnswer = questions[currentQuestionIndex][1][questions[currentQuestionIndex][2]]
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLocaleLowerCase()
            .replace(/[^\p{L}\p{N}]+/gu, " ");
        const playerIndex = buzzedPlayerIndex;

        if (activeChallenge.online) {
            if (!onlineRoom) {
                return;
            }
            buzzerAnswerForm.hidden = true;
            try {
                const committed = await window.NexiqverseMultiplayer.submitAnswer(
                    onlineRoom.code,
                    onlineRoom.uid,
                    answer === correctAnswer
                );
                if (!committed) {
                    buzzerStatus.textContent =
                        "La réponse n’a pas été prise en compte : vérifie le chrono et réessaie si le buzzer est encore ouvert.";
                }
            } catch (error) {
                buzzerAnswerForm.hidden = false;
                showMultiplayerError(error);
            }
            return;
        }

        attemptedPlayers.add(playerIndex);
        buzzedPlayerIndex = null;
        buzzerAnswerForm.hidden = true;

        if (answer === correctAnswer) {
            activeChallenge.scores[playerIndex] += 100;
            quizScore.textContent =
                (activeChallenge.scores[0] || 0) + " – " +
                (activeChallenge.scores[1] || 0);
            revealChallengeAnswer(
                "Bonne réponse ! +100 XP pour " + activeChallenge.playerNames[playerIndex] + "."
            );
            return;
        }

        const nextPlayerIndex = playerIndex === 0 ? 1 : 0;

        if (attemptedPlayers.has(nextPlayerIndex)) {
            revealChallengeAnswer("Les deux joueurs ont tenté leur chance.");
            return;
        }

        buzzerButtons[nextPlayerIndex].disabled = false;
        buzzerStatus.textContent =
            "Réponse incorrecte ! " + activeChallenge.playerNames[nextPlayerIndex] +
            ", appuie sur ton buzzer pour tenter à ton tour.";
        feedback.textContent = "Réponse incorrecte : l'adversaire peut répondre.";
        feedback.style.color = "#f59e0b";

    });


    // =================================================
    // 12. CHRONOMÈTRE
    // =================================================

    function startTimer() {

        stopTimer();

        timeLeft = 20;

        quizTimer.textContent = timeLeft;

        if (activeChallenge && activeChallenge.online && onlineRoom) {
            const updateOnlineTimer = () => {
                const startedAt = onlineRoomState && onlineRoomState.questionStartedAt;
                if (!startedAt) {
                    return;
                }

                timeLeft = Math.max(
                    0,
                    Math.ceil(20 - (
                        window.NexiqverseMultiplayer.serverNow() - startedAt
                    ) / 1000)
                );
                quizTimer.textContent = timeLeft;

                if (timeLeft <= 0) {
                    stopTimer();
                    window.NexiqverseMultiplayer.resolveTimeout(
                        onlineRoom.code
                    ).catch(showMultiplayerError);
                }
            };

            updateOnlineTimer();
            timer = setInterval(updateOnlineTimer, 200);
            return;
        }

        timer = setInterval(() => {

            timeLeft--;

            quizTimer.textContent = timeLeft;

            if (timeLeft <= 0) {

                stopTimer();

                if (!answered) {

                    if (activeChallenge) {
                        revealChallengeAnswer("Temps écoulé !");
                        return;
                    }

                    answered = true;

                    feedback.textContent =
                        "⏰ Temps écoulé ! Voici la bonne réponse.";

                    feedback.style.color = "#f59e0b";
                    if (activeLevelRun) {
                        activeLevelRun.answerIndex = null;
                        activeLevelRun.answerWasCorrect = false;
                    }

                    showCorrectAnswer();

                    finishQuestion();

                }

            }

        }, 1000);

    }


    // =================================================
    // 13. VÉRIFIER LA RÉPONSE
    // =================================================

    function checkAnswer(button, isCorrect) {

        if (answered) {
            return;
        }

        answered = true;

        stopTimer();

        const allAnswers =
            answersContainer.querySelectorAll(".answer-button");

        allAnswers.forEach(answerButton => {

            answerButton.disabled = true;

            if (answerButton.dataset.correct === "true") {
                answerButton.classList.add("correct");
            }

        });


        if (isCorrect) {

            score += 100;

            quizScore.textContent = score;

            feedback.textContent =
                "🎉 Excellente réponse ! +100 XP.";

            feedback.style.color = "#22c55e";
            if (activeLevelRun) {
                activeLevelRun.answerWasCorrect = true;
                activeLevelRun.answerIndex = Number(button.dataset.answerIndex);
            }

        } else {

            button.classList.add("incorrect");

            feedback.textContent =
                "Pas de souci ! La bonne réponse est affichée en vert.";

            feedback.style.color = "#f59e0b";
            if (activeLevelRun) {
                activeLevelRun.answerWasCorrect = false;
                activeLevelRun.answerIndex = Number(button.dataset.answerIndex);
            }

        }

        finishQuestion();

    }


    // =================================================
    // 14. AFFICHER LA BONNE RÉPONSE
    // =================================================

    function showCorrectAnswer() {

        const allAnswers =
            answersContainer.querySelectorAll(".answer-button");

        allAnswers.forEach(button => {

            button.disabled = true;

            if (button.dataset.correct === "true") {

                button.classList.add("correct");

            }

        });

    }


    // =================================================
    // 15. TERMINER UNE QUESTION
    // =================================================

    function finishQuestion() {

        nextQuestionButton.hidden = false;
        if (activeChallenge && activeChallenge.online && onlineRoomState) {
            nextQuestionButton.disabled =
                onlineRoom.uid !== onlineRoomState.hostUid;
            if (nextQuestionButton.disabled) {
                nextQuestionButton.textContent = "EN ATTENTE DE L’HÔTE";
            }
        }
        if (activeChallenge) {
            buzzerButtons.forEach(button => {
                button.disabled = true;
            });
            buzzerAnswerForm.hidden = true;
        }

        const progress =
            ((currentQuestionIndex + 1) / questions.length) * 100;

        progressBar.style.width = progress + "%";

        if (activeLevelRun && !activeChallenge) {
            activeLevelRun.questionIndex = currentQuestionIndex;
            activeLevelRun.score = score;
            activeLevelRun.answered = answered;
            activeLevelRun.feedback = feedback.textContent;
            playerProgress.difficulties[selectedDifficulty].activeRun =
                activeLevelRun;
            persistProgress();
        }

    }


    // =================================================
    // 16. PASSER À LA QUESTION SUIVANTE
    // =================================================

    nextQuestionButton.addEventListener("click", () => {

        if (activeChallenge && activeChallenge.online) {
            if (!onlineRoom) {
                return;
            }
            window.NexiqverseMultiplayer.nextQuestion(onlineRoom.code)
                .then(committed => {
                    if (!committed) {
                        showMultiplayerError(
                            new Error("La question n’est pas encore terminée.")
                        );
                    }
                })
                .catch(showMultiplayerError);
            return;
        }

        currentQuestionIndex++;

        if (currentQuestionIndex < questions.length) {

            displayQuestion();

        } else {

            endQuiz();

        }

    });

    // =================================================
    // 17. SYSTÈME D'INDICES 💡
    // =================================================

    hintButton.addEventListener("click", () => {

        if (answered) {
            return;
        }

        hintBox.hidden = false;

        if (hintIndex === 0) {

            showHint();

        }

    });


    function showHint() {

        const question = questions[currentQuestionIndex];

        const hints = question[3];

        if (hintIndex < hints.length) {

            hintText.textContent =
                "💡 Indice " + (hintIndex + 1) + " : " +
                hints[hintIndex];

            hintIndex++;

        }


        if (hintIndex >= hints.length) {

            nextHintButton.textContent = "Tous les indices affichés";

            nextHintButton.disabled = true;

        }

    }


    nextHintButton.addEventListener("click", () => {

        if (answered) {
            return;
        }

        showHint();

    });


    // =================================================
    // 18. RÉVÉLER LA RÉPONSE
    // =================================================

    revealAnswerButton.addEventListener("click", () => {

        if (answered) {
            return;
        }

        answered = true;

        stopTimer();

        const question = questions[currentQuestionIndex];

        const correctAnswer = question[1][question[2]];

        feedback.textContent =
            "🔓 La bonne réponse est : " + correctAnswer;

        feedback.style.color = "#ffd700";
        if (activeLevelRun) {
            activeLevelRun.answerIndex = null;
            activeLevelRun.answerWasCorrect = false;
        }

        showCorrectAnswer();

        finishQuestion();

    });


    // =================================================
    // 19. TERMINER LE QUIZ
    // =================================================

    function endQuiz() {

        stopTimer();

        showOnlyQuizScreen(resultScreen);

        challengeResultSummary.hidden = !activeChallenge;
        levelResultSummary.hidden = Boolean(activeChallenge);
        quizResultTitle.textContent = activeChallenge
            ? activeChallenge.mode === "duel"
                ? "DUEL TERMINÉ !"
                : activeChallenge.mode === "tournament"
                    ? "TOURNOI TERMINÉ !"
                    : "DÉFI TERMINÉ !"
            : "QUIZ TERMINÉ !";

        if (activeChallenge) {
            const [firstScore, secondScore] = activeChallenge.scores;
            const [firstPlayer, secondPlayer] = activeChallenge.playerNames;
            const result = firstScore === secondScore
                ? "Égalité !"
                : firstScore > secondScore
                    ? firstPlayer + " remporte la partie !"
                    : secondPlayer + " remporte la partie !";

            finalScore.textContent = firstScore + " – " + secondScore;
            challengeResultSummary.textContent =
                firstPlayer + " : " + firstScore + " points · " +
                secondPlayer + " : " + secondScore + " points. " +
                result +
                (activeChallenge.mode === "tournament"
                    ? " Le tournoi comporte trois niveaux de quinze questions."
                    : "");
        } else {
            const difficultyProgress = playerProgress.difficulties[selectedDifficulty];
            const wasNewLevel = selectedLevel > difficultyProgress.completedLevels;
            if (wasNewLevel) {
                difficultyProgress.completedLevels = selectedLevel;
                difficultyProgress.totalXp += score;
            }
            difficultyProgress.activeRun = null;
            activeLevelRun = null;
            persistProgress();

            const availableLevels = getAvailableLevelCount(selectedDifficulty);
            finalScore.textContent = "+" + score + " XP";
            if (selectedLevel < availableLevels) {
                levelResultSummary.textContent =
                    "Niveau " + selectedLevel + " terminé : " + score +
                    " XP gagnés. Total pour cette difficulté : " +
                    difficultyProgress.totalXp + " XP. Veux-tu commencer le niveau " +
                    (selectedLevel + 1) + " ?";
                restartButton.textContent =
                    "COMMENCER LE NIVEAU " + (selectedLevel + 1);
                restartButton.dataset.levelAction = "next";
            } else {
                levelResultSummary.textContent =
                    "Niveau " + selectedLevel + " terminé : " + score +
                    " XP gagnés. Tu as terminé les " + availableLevels +
                    " niveaux actuellement disponibles. Il manque des questions pour atteindre les " +
                    plannedLevelCount + " niveaux prévus.";
                restartButton.textContent = "RECOMMENCER AU NIVEAU 1";
                restartButton.dataset.levelAction = "restart";
            }

        }

        progressBar.style.width = "100%";

    }


    // =================================================
    // 20. RECOMMENCER
    // =================================================

    restartButton.addEventListener("click", () => {

        if (activeChallenge) {

            startChallenge(activeChallenge.mode);

        } else if (selectedDifficulty) {
            if (restartButton.dataset.levelAction === "next") {
                startQuiz(null, selectedLevel + 1);
            } else if (restartButton.dataset.levelAction === "restart") {
                if (!window.confirm(
                    "Recommencer effacera la progression de cette difficulté. Continuer ?"
                )) {
                    return;
                }
                playerProgress.difficulties[selectedDifficulty] = {
                    completedLevels: 0,
                    totalXp: 0,
                    activeRun: null
                };
                persistProgress();
                startQuiz(null, 1);
            } else {
                showLevelResumeOptions();
            }

        } else {

            showOnlyQuizScreen(difficultyScreen);

        }

    });


    // =================================================
    // 21. RETOUR AUX DOMAINES
    // =================================================

    backToGamesFromDifficultyButton.addEventListener("click", () => {
        document.getElementById("quizverse-game").hidden = true;
        goToSection("games");
    });


    // =================================================
    // 22. RETOUR AUX JEUX
    // =================================================

    backToGamesButton.addEventListener("click", () => {

        closeOnlineRoom();

        document.getElementById("quizverse-game").hidden = true;

        goToSection("games");

    });


    // =================================================
    // 23. BOUTONS DE NAVIGATION
    // =================================================

    if (playButton) {

        playButton.addEventListener("click", () => {
            goToSection("games");
        });

    }


    if (exploreButton) {

        exploreButton.addEventListener("click", () => {
            goToSection("games");
        });

    }


    if (duelButton) {

        duelButton.addEventListener("click", () => {

            startChallenge("duel");

        });

    }


    if (tournamentButton) {

        tournamentButton.addEventListener("click", () => {

            startChallenge("tournament");

        });

    }


    if (competitionButton) {

        competitionButton.addEventListener("click", () => {

            startChallenge("competition");

        });

    }


    if (competitionSectionButton) {

        competitionSectionButton.addEventListener("click", () => {

            startChallenge("competition");

        });

    }

    if (tournamentSectionButton) {

        tournamentSectionButton.addEventListener("click", () => {

            startChallenge("tournament");

        });

    }


    // =================================================
    // 24. PROFIL
    // =================================================

    if (profileButton) {

        profileButton.addEventListener("click", () => {

            goToSection("profile");

        });

    }


    if (editProfileButton) {
        editProfileButton.addEventListener("click", () => {
            openProfileSetup();
        });
    }

    profileAvatarChoice.addEventListener("change", () => {
        if (pendingProfilePhoto === "" ||
            (pendingProfilePhoto === null &&
                !(playerProfile && isValidProfilePhoto(playerProfile.photo)))) {
            renderProfilePhotoPreview("", profileAvatarChoice.value);
        }
    });

    profilePhotoUpload.addEventListener("change", async () => {
        const file = profilePhotoUpload.files && profilePhotoUpload.files[0];
        if (!file) {
            return;
        }

        profilePhotoUpload.disabled = true;
        profileSaveButton.disabled = true;
        profileSetupStatus.textContent = "Préparation de la photo…";
        try {
            pendingProfilePhoto = await resizeProfilePhoto(file);
            renderProfilePhotoPreview(pendingProfilePhoto, profileAvatarChoice.value);
            profileSetupStatus.textContent = "";
        } catch (error) {
            profilePhotoUpload.value = "";
            profileSetupStatus.textContent = error.message;
        } finally {
            profilePhotoUpload.disabled = false;
            profileSaveButton.disabled = false;
        }
    });

    removeProfilePhotoButton.addEventListener("click", () => {
        pendingProfilePhoto = "";
        profilePhotoUpload.value = "";
        renderProfilePhotoPreview("", profileAvatarChoice.value);
        profileSetupStatus.textContent = "";
    });

    profileSetupForm.addEventListener("submit", async event => {
        event.preventDefault();
        if (profilePhotoUpload.disabled) {
            profileSetupStatus.textContent = "Attends la fin du traitement de la photo.";
            return;
        }
        const name = profileDisplayName.value.trim().slice(0, 24);
        if (!name) {
            profileSetupStatus.textContent = "Entre un nom ou un pseudonyme.";
            return;
        }

        const profile = {
            name,
            avatar: profileAvatarChoice.value,
            photo: pendingProfilePhoto === null
                ? (playerProfile && isValidProfilePhoto(playerProfile.photo)
                    ? playerProfile.photo
                    : "")
                : pendingProfilePhoto
        };
        try {
            localStorage.setItem("nexiqverse.player-profile.v1", JSON.stringify(profile));
        } catch (error) {
            profileSetupStatus.textContent =
                "Profil non sauvegardé sur cet appareil : " + error.message;
            return;
        }

        applyPlayerProfile(profile);
        playerProgress = loadStoredProgress(null);
        updateDifficultyProgress();
        persistProgress();
        profileSetupOverlay.hidden = true;
    });


    // =================================================
    // 25. LANGUE
    // =================================================

    if (languageButton) {

        languageButton.addEventListener("click", () => {

            goToSection("settings");

        });

    }


    if (languageSelect) {

        languageSelect.addEventListener("change", () => {

            const language = languageSelect.value;

            document.documentElement.lang = language;

            if (language === "en") {

                alert("English selected. Full translation is not available yet.");

            } else {

                alert("Langue française sélectionnée.");

            }

        });

    }


    // =================================================
    // 26. RÉINITIALISER LE JEU
    // =================================================

    function resetGame() {

        stopTimer();

        selectedDifficulty = null;
        selectedLevel = 1;
        activeLevelRun = null;
        levelResumePanel.hidden = true;
        levelResultSummary.hidden = true;

        currentQuestionIndex = 0;
        score = 0;
        attemptedPlayers = new Set();
        buzzedPlayerIndex = null;

        quizScore.textContent = "0";

        quizTimer.textContent = "20";

        progressBar.style.width = "0%";

    }


    // =================================================
    // 27. ÉCRAN DE DÉMARRAGE
    // =================================================

    try {
        const savedProfile = localStorage.getItem("nexiqverse.player-profile.v1");
        if (savedProfile) {
            const profile = JSON.parse(savedProfile);
            if (
                profile &&
                typeof profile.name === "string" &&
                profile.name.trim() &&
                typeof profile.avatar === "string"
            ) {
                applyPlayerProfile({
                    name: profile.name.trim().slice(0, 24),
                    avatar: profile.avatar,
                    photo: isValidProfilePhoto(profile.photo) ? profile.photo : ""
                });
                playerProgress = loadStoredProgress(null);
                updateDifficultyProgress();
            } else {
                openProfileSetup();
                profileSetupStatus.textContent =
                    "Le profil enregistré est invalide. Renseigne tes informations à nouveau.";
            }
        } else {
            openProfileSetup();
        }
    } catch (error) {
        openProfileSetup();
        profileSetupStatus.textContent =
            "Impossible de lire le profil enregistré : " + error.message;
    }

    if (splashScreen) {

        setTimeout(() => {

            splashScreen.style.opacity = "0";
            splashScreen.style.transition = "opacity 0.7s ease";

            setTimeout(() => {

                splashScreen.style.display = "none";

            }, 700);

        }, 1200);

    }


    // =================================================
    // 28. INITIALISATION
    // =================================================

    if (difficultyScreen) {
        showOnlyQuizScreen(difficultyScreen);
    }

    console.log("NEXIQVERSE est prêt !");

    console.log("Questions de 20 domaines chargées.");

    console.log("360 questions chargées.");

    console.log("Le système d'indices est opérationnel.");

});