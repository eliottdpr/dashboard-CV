# Dashboard RH - Gestion des Candidatures

Application web complète pour analyser et gérer les candidatures RH, connectée à Google Sheets.

## 🚀 Fonctionnalités

- **Connexion Google Sheets** : Lecture et écriture en temps réel
- **Vue globale** : Tableau interactif avec filtres avancés
- **Graphiques analytiques** : Répartition des statuts et scores moyens
- **Top 10 candidats** : Classement automatique par score
- **Fiches détaillées** : Vue complète de chaque candidat
- **Mise à jour statuts** : Modification directe dans Google Sheets
- **Design responsive** : Interface moderne et adaptative

## 📊 Structure des données Google Sheets

Le spreadsheet doit contenir les colonnes suivantes (dans l'ordre) :

| A | B | C | D | E | F | G | H | I | J | K |
|---|---|---|---|---|---|---|---|---|---|---|
| Nom | Prénom | Email | Poste | Statut | Score Global | Score Expérience | Score Compétence | Score Réalisation | Score Formation | Résumé IA |

## ⚙️ Installation

### 1. Cloner et installer les dépendances

```bash
npm install
```

### 2. Configuration Google Sheets API

#### Étape 1 : Créer un projet Google Cloud
1. Allez sur [Google Cloud Console](https://console.cloud.google.com/)
2. Créez un nouveau projet ou sélectionnez un projet existant
3. Activez l'API Google Sheets :
   - Allez dans "APIs & Services" > "Library"
   - Cherchez "Google Sheets API" et activez-la

#### Étape 2 : Créer une clé API
1. Allez dans "APIs & Services" > "Credentials"
2. Cliquez sur "Create Credentials" > "API Key"
3. Copiez la clé générée
4. (Optionnel) Restreignez la clé API aux APIs Google Sheets pour plus de sécurité

#### Étape 3 : Configurer les permissions du Google Sheet

**Pour la lecture seule (recommandé pour commencer) :**
1. Ouvrez votre Google Sheet
2. Cliquez sur "Partager" en haut à droite
3. Changez les autorisations à "Toute personne ayant le lien peut consulter"
4. Copiez l'ID du spreadsheet depuis l'URL

**Pour activer les mises à jour de statut :**

⚠️ **Important** : La mise à jour des statuts nécessite des permissions d'écriture. Vous avez deux options :

**Option 1 - Service Account (Recommandé pour la production) :**
1. Dans Google Cloud Console, créez un Service Account
2. Téléchargez le fichier JSON des credentials
3. Partagez votre Google Sheet avec l'email du Service Account (permissions "Éditeur")
4. Modifiez le code pour utiliser les credentials du Service Account

**Option 2 - Partage public en écriture (Pour les tests uniquement) :**
1. Changez les permissions à "Toute personne ayant le lien peut modifier"
2. ⚠️ **Attention** : Cette méthode rend votre sheet publiquement modifiable

**Mode démonstration :**
- Sans clé API, l'application fonctionne avec des données de test
- Les mises à jour sont simulées dans la console du navigateur

### 3. Configuration de l'environnement

Créez un fichier `.env` à la racine du projet :

```env
VITE_GOOGLE_SHEETS_API_KEY=votre_cle_api_google_sheets
```

### 4. Lancer l'application

```bash
npm run dev
```

L'application sera disponible sur `http://localhost:5173`

## 🏗️ Architecture

```
src/
├── components/           # Composants React
│   ├── CandidateTable.tsx    # Tableau des candidats
│   ├── FilterPanel.tsx       # Panneau de filtres
│   ├── Charts.tsx           # Graphiques analytiques
│   ├── TopCandidates.tsx    # Top 10 candidats
│   └── CandidateDetail.tsx  # Fiche détaillée
├── services/            # Services API
│   └── googleSheetsApi.ts   # Service Google Sheets
├── types/              # Types TypeScript
│   └── index.ts
├── App.tsx             # Composant principal
└── main.tsx           # Point d'entrée
```

## 🎨 Personnalisation du design

### Couleurs principales
- Primaire : `#3B82F6` (Bleu)
- Succès : `#10B981` (Vert)
- Attention : `#F59E0B` (Orange)
- Erreur : `#EF4444` (Rouge)

### Modification des styles
Les styles utilisent Tailwind CSS. Vous pouvez :
- Modifier `tailwind.config.js` pour personnaliser les couleurs
- Éditer les composants pour changer la mise en page
- Ajouter des animations personnalisées

## 🔧 Configuration avancée

### Mise à jour en temps réel
L'application actualise automatiquement les données toutes les 30 secondes. Pour modifier cette fréquence, éditez le `setInterval` dans `App.tsx`.

### Personnalisation des graphiques
Les graphiques utilisent Recharts. Vous pouvez :
- Modifier les couleurs dans `Charts.tsx`
- Ajouter de nouveaux types de graphiques
- Personnaliser les tooltips et légendes

### Extension des fonctionnalités
Pour ajouter de nouvelles fonctionnalités :
1. Ajoutez les types dans `src/types/index.ts`
2. Étendez le service Google Sheets si nécessaire
3. Créez les nouveaux composants
4. Intégrez dans `App.tsx`

## 📱 Responsive Design

L'application est entièrement responsive avec des breakpoints :
- Mobile : `< 768px`
- Tablette : `768px - 1024px`
- Desktop : `> 1024px`

## 🚀 Déploiement

### Build de production
```bash
npm run build
```

### Variables d'environnement en production
Assurez-vous de configurer la variable d'environnement :
- `VITE_GOOGLE_SHEETS_API_KEY`

## 🛠️ Développement

### Scripts disponibles
- `npm run dev` : Serveur de développement
- `npm run build` : Build de production
- `npm run preview` : Aperçu du build
- `npm run lint` : Vérification du code

### Technologies utilisées
- **React 18** avec TypeScript
- **Tailwind CSS** pour le styling
- **Recharts** pour les graphiques
- **Lucide React** pour les icônes
- **Google Sheets API v4**
- **Vite** comme bundler

## 📄 Licence

Ce projet est sous licence MIT.