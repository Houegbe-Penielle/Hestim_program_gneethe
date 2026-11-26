# Version Python de NEXIQVERSE

Cette version est un lanceur web Flask séparé. Elle sert le prototype existant sans modifier ses fichiers. Le navigateur exécute toujours le HTML, le CSS et le JavaScript du jeu; Flask fournit le serveur local.

## Prérequis

- Python 3.9 ou plus récent
- Une connexion Internet pour installer Flask et charger les polices/icônes externes

## Installer Python sous Windows

1. Télécharge Python depuis le site officiel : <https://www.python.org/downloads/windows/>.
2. Lance l’installateur et coche **Add python.exe to PATH** avant l’installation.
3. Ouvre un nouveau PowerShell et vérifie avec `py --version`.

## Lancement sous Windows

Depuis le dossier du projet :

```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r .\python-version\requirements.txt
.\.venv\Scripts\python.exe .\python-version\server.py
```

Ouvre ensuite <http://127.0.0.1:5000>.

Le quiz solo utilise les questions locales. La progression hors compte reste sur cet appareil. Pour synchroniser la progression par compte et utiliser les duels, compétitions et tournois en ligne :

1. Renseigne `firebase-config.js`.
2. Active l’authentification anonyme et e-mail/mot de passe dans Firebase Authentication.
3. Active Realtime Database et publie les règles de `database.rules.json`.
4. Utilise une connexion Internet.

La banque actuelle permet 12 niveaux de 10 questions par difficulté. L’interface indique le nombre réellement disponible; les 60 niveaux prévus nécessitent encore des questions supplémentaires.

Ne publie pas le serveur Flask de développement tel quel sur Internet.
