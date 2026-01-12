# Guide de Démarrage Rapide - GRH-ADMIN

Ce projet contient plusieurs frontends et un backend Django. Voici comment démarrer la stack recommandée (Django + React).

## 1. Backend (Django)

Le backend gère l'API et la base de données.

**Pré-requis :** Python 3.10+

1.  Ouvrez un terminal.
2.  Allez dans le dossier `backend` :
    ```bash
    cd backend
    ```
3.  Lancez le serveur :
    ```bash
    python3 manage.py runserver
    ```
    Le serveur sera accessible sur `http://127.0.0.1:8000`.

## 2. Frontend (React)

Le frontend est l'interface utilisateur.

**Pré-requis :** Node.js 18+

1.  Ouvrez un **nouveau** terminal.
2.  Allez dans le dossier React :
    ```bash
    cd frontend/react/template
    ```
3.  Installez les dépendances (si ce n'est pas déjà fait) :
    ```bash
    npm install
    ```
4.  Lancez le serveur de développement :
    ```bash
    npm run dev
    ```
    L'application sera accessible (généralement) sur `http://localhost:5173`.

## Configuration Appliquée

*   **CORS** : Le backend a été configuré pour accepter les requêtes du frontend (`django-cors-headers` installé).
*   **Proxy** : Le frontend React est configuré (`vite.config.ts`) pour rediriger les appels `/api` vers le backend Django.
