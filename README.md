# 🎓 Gestion PFE

## 📌 Description
Application web pour la gestion des Projets de Fin d'Études (PFE).  
Elle permet aux coordinateurs de gérer les comptes, attribuer des tuteurs et suivre l’avancement des projets.

---

## 🧱 Tech Stack

### Backend
- Node.js
- Express.js
- Sequelize (ORM)
- MySQL

### Frontend
- React (Hooks)
- Axios

### Authentification
- JSON Web Token (JWT)
- bcrypt

---

## 📁 Structure du projet

---

## 👥 Rôles utilisateurs

- 🎓 Étudiant
- 👨‍🏫 Tuteur
- 🧑‍💼 Coordinateur
- 🧑‍⚖️ Jury

---

## 🚀 Fonctionnalités

### ✅ Gestion des comptes
- Création des comptes (étudiant, tuteur, jury)
- Authentification sécurisée

### 👨‍🏫 Tuteurs
- Création de comptes tuteurs
- Validation email professionnel (@fstsbz.u-kairouan.tn)

### 📊 Projets
- Création de projets
- Attribution d’un tuteur à un projet
- Suivi de l’état (proposé, validé, en cours, soutenu)

---

## 🔐 Sécurité

- Hashage des mots de passe avec bcrypt
- Authentification avec JWT
- Vérification des rôles (RBAC)

---

## ⚙️ Installation

### 1. Cloner le projet
```bash
git clone <https://github.com/yomnaghattassy-create/projet.git>
cd gestion-pfe  
cat > README.md << 'EOF'
# Projet Fédéré — FST-SBZ SI2 2025-2026
Étudiant : Yomna Ghattassi

## Architecture
![Diagramme](docs/architecture.puml)
EOF