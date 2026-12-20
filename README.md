# API REST Laravel : Gestion d'une bibliothèque

TP de synthèse, Licence Développement Web Full Stack et DevOps (FST Marrakech).

## Structure

- `backend/` : API REST Laravel (MariaDB)
- `frontend/` : interface Web (HTML, Bootstrap, JavaScript)

## Prérequis

PHP 8.2+, Composer, MariaDB/MySQL, VS Code avec l'extension Live Server.

## Lancer le backend

    cd backend
    composer install
    cp .env.example .env
    php artisan key:generate

Dans `.env`, renseigner la base (`DB_DATABASE=bibliotheque`, `DB_USERNAME`, `DB_PASSWORD`), puis :

    php artisan migrate
    php artisan serve

L'API est disponible sur `http://127.0.0.1:8000/api/livres`.

## Lancer le frontend

Ouvrir `frontend/index.html` avec Live Server (adresse `http://127.0.0.1:5500`).
L'origine autorisée est configurée dans `backend/config/cors.php`.

## Routes de l'API

| Méthode | URL | Description | Statut |
|---|---|---|---|
| GET | `/api/livres` | Liste des livres | 200 |
| GET | `/api/livres/{id}` | Détail d'un livre | 200 / 404 |
| POST | `/api/livres` | Création | 201 / 422 |
| PUT | `/api/livres/{id}` | Modification complète | 200 / 404 / 422 |
| PATCH | `/api/livres/{id}` | Modification partielle | 200 / 404 / 422 |
| DELETE | `/api/livres/{id}` | Suppression | 204 / 404 |