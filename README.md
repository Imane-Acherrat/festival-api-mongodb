# API REST Mawazine avec MongoDB

Projet Node.js / Express permettant de gérer un festival inspiré de Mawazine.

L’API permet de gérer :

- les scènes
- les artistes
- les concerts

Le projet utilise :

- Node.js
- Express
- MongoDB
- Mongoose
- dotenv
- Nodemon

---

# Installation

## 1. Installer les dépendances

```bash
npm install
```

ou avec Yarn :

```bash
yarn
```

---

## 2. Créer le fichier .env

Copiez le fichier `.env.example` vers `.env`

```bash
cp .env.example .env
```

Sous Windows CMD :

```cmd
copy .env.example .env
```

Sous PowerShell :

```powershell
Copy-Item .env.example .env
```

---

## 3. Configurer les variables d’environnement

Exemple de contenu du fichier `.env` :

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/mawazine_db
```

---

# Lancer l’application

## Mode développement avec Nodemon

```bash
npm run dev
```

ou avec Yarn :

```bash
yarn dev
```

## Mode normal

```bash
npm start
```

ou avec Yarn :

```bash
yarn start
```

---

# Dépendances à installer

Si vous souhaitez installer manuellement les dépendances :

```bash
npm install express mongoose dotenv
npm install --save-dev nodemon
```

ou avec Yarn :

```bash
yarn add express mongoose dotenv
yarn add -D nodemon
```


---

# Endpoints disponibles

## Stages

- GET /stages
- GET /stages/:id
- POST /stages
- PUT /stages/:id
- DELETE /stages/:id
- GET /stages/:id/artists

## Artists

- GET /artists
- GET /artists/:id
- POST /artists
- PUT /artists/:id
- DELETE /artists/:id
- GET /artists/:id/concerts

## Concerts

- GET /concerts
- GET /concerts/:id
- POST /concerts
- PUT /concerts/:id
- DELETE /concerts/:id