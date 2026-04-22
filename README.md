# 📄 Application de Gestion des Factures

Une application React complète pour la gestion des factures avec Material UI, Firebase et JSON Server.

## ✨ Fonctionnalités

### Pour les Comptables (USER)
- 📊 Dashboard personnel avec KPIs
- 📋 Liste des factures avec filtrage
- 📍 Suivi des factures (date dépôt, encaissement, type virement)
- 📄 Téléchargement PDF des factures

### Pour les Administrateurs (ADMIN)
- 👨‍💼 Dashboard global avec statistiques
- 📈 Graphiques de CA mensuel et distribution des statuts
- ✅ Validation/Rejet des factures
- ⚙️ Gestion des articles et catégories

## 🚀 Installation

### Prérequis
- Node.js (v14+)
- npm ou yarn

### Étapes d'installation

```bash
# Installer les dépendances
npm install

# Démarrer l'application
npm start
```

L'application s'ouvrira sur `http://localhost:3000`

## 🔐 Comptes de Test

### Comptable
- Email: `user@email.com`
- Mot de passe: `password123`

### Administrateur
- Email: `admin@email.com`
- Mot de passe: `password123`

## 📁 Structure du Projet

```
src/
├── components/          # Composants réutilisables
│   ├── Layout.js
│   ├── StatCard.js
│   └── StatusBadge.js
├── pages/              # Pages de l'application
│   ├── LoginPage.js
│   ├── UserDashboard.js
│   ├── AdminDashboard.js
│   ├── InvoiceListPage.js
│   ├── TrackingPage.js
│   ├── ValidationPage.js
│   └── SettingsPage.js
├── contexts/           # Contextes React
│   └── AuthContext.js
├── routes/             # Configuration des routes
├── theme/              # Thème Material UI
├── utils/              # Fonctions utilitaires
└── App.js
```

## 🎨 Technologies

- React
- Material UI
- React Router
- Recharts (Graphiques)
- Firebase (À configurer)
- jsPDF (À intégrer)

## 📊 Pages Principales

### Login
- Authentification avec rôle (USER/ADMIN)

### User Dashboard
- KPIs: Total factures, Encaissé, En attente
- Liste des factures récentes
- Suivi en temps réel

### Admin Dashboard
- Graphiques: CA mensuel, Distribution des statuts
- Table complète des factures
- Vue d'ensemble globale

### Invoice List
- Recherche et filtrage par statut
- Affichage détaillé
- Téléchargement PDF

### Tracking
- Édition des dates (dépôt, encaissement)
- Type de virement
- Mise à jour du statut

### Validation
- Liste des factures en attente
- Approuver/Rejeter
- Confirmation d'action

### Settings
- CRUD Articles
- CRUD Catégories
- Gestion des paramètres

## 🔒 Routes Protégées

- `/dashboard-user` - Comptable uniquement
- `/dashboard-admin` - Admin uniquement
- `/invoices` - Connecté requis
- `/tracking` - Comptable uniquement
- `/validation` - Admin uniquement

## 🚀 Commandes

```bash
npm start          # Démarrer en développement
npm run build      # Créer une build production
npm test           # Lancer les tests
npm run eject      # Éjecter (non recommandé)
```

## 📝 Notes de Développement

Cette partie du projet couvre:
- ✅ Layout et Navigation
- ✅ Système de routage
- ✅ Authentification
- ✅ Dashboards utilisateur et admin
- ✅ Gestion des factures
- ✅ Thème Material UI

À intégrer avec votre partie:
- Configuration Firebase
- Services d'API
- Génération de PDF
- Formulaires avancés (Formik + Yup)

---

**Projet de binôme - Votre partie: UI/Frontend**
