(() => {
    const roomCollection = "rooms";
    const roomDurationSeconds = 20;
    const codeAlphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

    let database = null;
    let authentication = null;
    let currentUser = null;
    let serverTimeOffset = 0;
    let observingServerOffset = false;
    let serverOffsetReady = null;

    function isConfigured() {
        const config = window.NEXIQVERSE_FIREBASE_CONFIG;
        const requiredKeys = ["apiKey", "authDomain", "databaseURL", "projectId", "appId"];

        return Boolean(
            window.firebase &&
            config &&
            requiredKeys.every(key =>
                typeof config[key] === "string" &&
                config[key].trim() !== "" &&
                !config[key].startsWith("REMPLIR_")
            )
        );
    }

    function initializeServices() {
        if (!isConfigured()) {
            throw new Error("Le mode en ligne est indisponible pour le moment.");
        }

        if (!window.firebase.apps.length) {
            window.firebase.initializeApp(window.NEXIQVERSE_FIREBASE_CONFIG);
        }

        authentication = window.firebase.auth();
        database = window.firebase.database();
    }

    function observeAccount(onChange, onError) {
        initializeServices();
        return authentication.onAuthStateChanged(user => {
            currentUser = user;
            onChange(user);
        }, onError);
    }

    async function createAccount(email, password) {
        initializeServices();
        const credential = await authentication.createUserWithEmailAndPassword(
            email,
            password
        );
        currentUser = credential.user;
        return currentUser;
    }

    async function signInAccount(email, password) {
        initializeServices();
        const credential = await authentication.signInWithEmailAndPassword(
            email,
            password
        );
        currentUser = credential.user;
        return currentUser;
    }

    async function signOutAccount() {
        initializeServices();
        await authentication.signOut();
        currentUser = null;
    }

    function getAccountProgress(uid) {
        initializeServices();
        if (!authentication.currentUser || authentication.currentUser.uid !== uid) {
            throw new Error("Connecte-toi au compte correspondant avant de charger la progression.");
        }
        return database.ref("profiles/" + uid + "/quizProgress")
            .once("value")
            .then(snapshot => snapshot.val());
    }

    function saveAccountProgress(uid, progress) {
        initializeServices();
        if (!authentication.currentUser || authentication.currentUser.uid !== uid) {
            throw new Error("Connecte-toi au compte correspondant avant d’enregistrer la progression.");
        }
        return database.ref("profiles/" + uid + "/quizProgress").set(progress);
    }

    async function connect() {
        initializeServices();

        if (!currentUser) {
            if (authentication.currentUser) {
                currentUser = authentication.currentUser;
            } else {
                const credential = await authentication.signInAnonymously();
                currentUser = credential.user;
            }
        }

        if (!observingServerOffset) {
            observingServerOffset = true;
            serverOffsetReady = new Promise((resolve, reject) => {
                database.ref(".info/serverTimeOffset").on("value", snapshot => {
                    serverTimeOffset = snapshot.val() || 0;
                    resolve();
                }, reject);
            });
        }
        await serverOffsetReady;

        return currentUser;
    }

    function serverNow() {
        return Date.now() + serverTimeOffset;
    }

    function roomReference(roomCode) {
        return database.ref(roomCollection + "/" + roomCode);
    }

    function createRoomCode() {
        const values = new Uint32Array(8);
        window.crypto.getRandomValues(values);
        return Array.from(values, value => codeAlphabet[value % codeAlphabet.length]).join("");
    }

    async function createRoom(mode, playerName, difficulty) {
        const user = await connect();
        const code = createRoomCode();
        const room = {
            mode,
            status: "waiting",
            hostUid: user.uid,
            levelIndex: 0,
            levelCount: 3,
            selectedDifficulty: difficulty,
            playerOrder: [user.uid],
            players: {
                [user.uid]: {
                    name: playerName,
                    score: 0,
                    team: 0
                }
            },
            teamScores: [0, 0],
            questionIndex: 0,
            questionStatus: "waiting",
            attempts: [],
            createdAt: serverNow()
        };

        try {
            await roomReference(code).set(room);
        } catch (error) {
            if (error.code === "PERMISSION_DENIED") {
                throw new Error(
                    "Impossible de créer la salle en ligne. Réessaie plus tard."
                );
            }
            throw error;
        }

        return { code, uid: user.uid, isHost: true };
    }

    async function joinRoom(roomCode, playerName) {
        const user = await connect();
        const reference = roomReference(roomCode);
        let joinError = "";
        const result = await reference.transaction(room => {
            if (!room || room.status !== "waiting") {
                joinError = "Cette salle n’existe pas ou la partie a déjà commencé.";
                return;
            }

            if (room.players && room.players[user.uid]) {
                return room;
            }

            const playerOrder = room.playerOrder || [];
            if (room.mode === "duel" && playerOrder.length >= 2) {
                joinError = "Cette salle est déjà complète.";
                return;
            }

            room.players = room.players || {};
            const teamCounts = [0, 0];
            playerOrder.forEach((uid, index) => {
                const player = room.players[uid];
                if (player.team !== 0 && player.team !== 1) {
                    player.team = index % 2;
                }
                teamCounts[player.team] += 1;
            });
            const team = teamCounts[0] <= teamCounts[1] ? 0 : 1;
            room.players[user.uid] = {
                name: playerName,
                score: 0,
                team
            };
            room.playerOrder = [...playerOrder, user.uid];
            room.teamScores = room.teamScores || [0, 0];
            return room;
        });

        if (!result.committed || joinError) {
            throw new Error(joinError || "Impossible de rejoindre cette salle.");
        }

        return { code: roomCode, uid: user.uid, isHost: false };
    }

    function listen(roomCode, onChange, onError) {
        const reference = roomReference(roomCode);
        const listener = snapshot => {
            if (!snapshot.exists()) {
                onError(new Error("La salle a été fermée."));
                return;
            }
            onChange(snapshot.val());
        };

        reference.on("value", listener, onError);
        return () => reference.off("value", listener);
    }

    async function updateDifficulty(roomCode, uid, difficulty) {
        const result = await roomReference(roomCode).transaction(room => {
            if (!room || room.hostUid !== uid) {
                return;
            }

            if (room.status === "waiting") {
                room.selectedDifficulty = difficulty;
            } else if (room.status === "levelComplete") {
                room.nextDifficulty = difficulty;
            } else {
                return;
            }

            return room;
        });

        return result.committed;
    }

    async function startRoom(roomCode, uid, difficulty, questions) {
        const reference = roomReference(roomCode);
        const result = await reference.transaction(room => {
            const playerOrder = room && room.playerOrder || [];
            const teamCounts = [0, 0];
            playerOrder.forEach((playerUid, index) => {
                const player = room.players[playerUid];
                teamCounts[player && player.team === 1 ? 1 : index % 2] += 1;
            });
            const enoughPlayers = room && (room.mode === "duel"
                ? playerOrder.length === 2
                : teamCounts.every(count => count >= 2));
            if (
                !room ||
                room.hostUid !== uid ||
                room.status !== "waiting" ||
                !enoughPlayers
            ) {
                return;
            }

            room.questions = questions;
            room.selectedDifficulty = difficulty;
            room.usedQuestions = questions.map(question => question[0]);
            room.questionIndex = 0;
            room.questionStatus = "open";
            room.attempts = [];
            room.buzzedUid = null;
            room.resultMessage = "";
            room.questionStartedAt = serverNow();
            room.status = "playing";
            return room;
        });

        if (!result.committed) {
            throw new Error(
                "Un duel nécessite exactement deux joueurs; une compétition ou un tournoi nécessite au moins quatre joueurs."
            );
        }
    }

    async function startNextLevel(roomCode, uid, difficulty, questions) {
        const result = await roomReference(roomCode).transaction(room => {
            if (
                !room ||
                room.hostUid !== uid ||
                room.status !== "levelComplete" ||
                room.levelIndex + 1 >= room.levelCount
            ) {
                return;
            }

            room.levelIndex += 1;
            room.selectedDifficulty = difficulty;
            room.nextDifficulty = null;
            room.questions = questions;
            room.usedQuestions = [
                ...(room.usedQuestions || []),
                ...questions.map(question => question[0])
            ];
            room.questionIndex = 0;
            room.questionStatus = "open";
            room.attempts = [];
            room.buzzedUid = null;
            room.resultMessage = "";
            room.questionStartedAt = serverNow();
            room.status = "playing";
            return room;
        });

        if (!result.committed) {
            throw new Error("Impossible de démarrer le niveau suivant.");
        }
    }

    async function buzz(roomCode, uid) {
        const result = await roomReference(roomCode).transaction(room => {
            if (
                !room ||
                room.status !== "playing" ||
                room.questionStatus !== "open" ||
                !room.players ||
                !room.players[uid] ||
                (room.attempts || []).some(
                    attemptedUid =>
                        room.players[attemptedUid] &&
                        room.players[attemptedUid].team === room.players[uid].team
                ) ||
                serverNow() - room.questionStartedAt >= roomDurationSeconds * 1000
            ) {
                return;
            }

            room.questionStatus = "answering";
            room.buzzedUid = uid;
            return room;
        });

        return result.committed;
    }

    async function submitAnswer(roomCode, uid, isCorrect) {
        const result = await roomReference(roomCode).transaction(room => {
            if (
                !room ||
                room.status !== "playing" ||
                room.questionStatus !== "answering" ||
                room.buzzedUid !== uid ||
                serverNow() - room.questionStartedAt >= roomDurationSeconds * 1000
            ) {
                return;
            }

            room.attempts = room.attempts || [];
            if (!room.attempts.includes(uid)) {
                room.attempts.push(uid);
            }

            const player = room.players[uid];
            const team = player.team === 1 ? 1 : 0;
            if (isCorrect) {
                player.score = (player.score || 0) + 100;
                room.teamScores = room.teamScores || [0, 0];
                room.teamScores[team] = (room.teamScores[team] || 0) + 100;
                room.questionStatus = "resolved";
                room.resultMessage =
                    "Bonne réponse ! +100 points pour l’équipe " + (team + 1) +
                    " (" + player.name + ").";
            } else if (
                [0, 1].every(teamIndex =>
                    room.attempts.some(
                        attemptedUid =>
                            room.players[attemptedUid] &&
                            room.players[attemptedUid].team === teamIndex
                    )
                )
            ) {
                room.questionStatus = "resolved";
                room.resultMessage = "Les deux équipes ont tenté leur chance.";
            } else {
                room.questionStatus = "open";
                room.resultMessage =
                    "Réponse incorrecte ! L’équipe adverse peut tenter sa chance.";
            }

            room.buzzedUid = null;
            return room;
        });

        return result.committed;
    }

    async function resolveTimeout(roomCode) {
        const result = await roomReference(roomCode).transaction(room => {
            if (
                !room ||
                room.status !== "playing" ||
                !["open", "answering"].includes(room.questionStatus) ||
                serverNow() - room.questionStartedAt < roomDurationSeconds * 1000
            ) {
                return;
            }

            room.questionStatus = "resolved";
            room.buzzedUid = null;
            room.resultMessage = "Temps écoulé !";
            return room;
        });

        return result.committed;
    }

    async function nextQuestion(roomCode) {
        const result = await roomReference(roomCode).transaction(room => {
            if (!room || room.status !== "playing" || room.questionStatus !== "resolved") {
                return;
            }

            const nextIndex = room.questionIndex + 1;
            if (nextIndex >= room.questions.length) {
                if (room.levelIndex + 1 >= room.levelCount) {
                    room.status = "finished";
                } else {
                    room.status = "levelComplete";
                    room.nextDifficulty = room.selectedDifficulty;
                    room.resultMessage =
                        "Niveau " + (room.levelIndex + 1) + " terminé.";
                }
                return room;
            }

            room.questionIndex = nextIndex;
            room.questionStatus = "open";
            room.attempts = [];
            room.buzzedUid = null;
            room.resultMessage = "";
            room.questionStartedAt = serverNow();
            return room;
        });

        return result.committed;
    }

    window.NexiqverseMultiplayer = {
        isConfigured,
        observeAccount,
        createAccount,
        signInAccount,
        signOutAccount,
        getAccountProgress,
        saveAccountProgress,
        connect,
        createRoom,
        joinRoom,
        listen,
        updateDifficulty,
        startRoom,
        startNextLevel,
        buzz,
        submitAnswer,
        resolveTimeout,
        nextQuestion,
        serverNow
    };
})();
