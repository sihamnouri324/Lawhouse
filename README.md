# LawHouse Frontend

Frontend React.js pour la plateforme juridique LawHouse - Dar Al Qanoun avec un design 3D premium et des animations avancées.

## Installation

### Prérequis
- Node.js 16+
- npm ou yarn

### Étapes d'installation

1. **Cloner le projet**
```bash
git clone <repository-url>
cd lawhouse/frontend
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Démarrer le serveur de développement**
```bash
npm start
```

L'application sera disponible sur `http://localhost:3000`

## Technologies utilisées

- **React 18** - Framework JavaScript
- **React Router DOM** - Routage
- **TailwindCSS** - Framework CSS avec design personnalisé
- **Framer Motion** - Animations et transitions 3D
- **Heroicons** - Icônes
- **Axios** - Client HTTP
- **React Hot Toast** - Notifications

## Structure du projet

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Hero.js
│   │   ├── Welcome.js
│   │   ├── Services.js
│   │   ├── WhyChooseLawHouse.js
│   │   ├── Lawyers.js
│   │   ├── AIConsultation.js
│   │   ├── Internships.js
│   │   ├── Insurance.js
│   │   ├── Subscriptions.js
│   │   ├── Reviews.js
│   │   ├── Footer.js
│   │   └── FloatingChatbot.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
└── README.md
```

## Fonctionnalités

### Design 3D Premium
- Effets de parallaxe
- Animations au scroll
- Cartes 3D interactives
- Glassmorphism
- Ombres profondes et lumières dynamiques
- Formes polygonales 3D
- Mouse parallax
- Floating elements

### Sections principales
- **Navbar** - Navigation responsive avec menu mobile
- **Hero** - Section d'accueil 3D avec parallaxe
- **Welcome** - Présentation de la plateforme
- **Services** - Cartes 3D des services
- **Why Choose LawHouse** - Avantages comparatifs
- **Lawyers** - Profil des avocats avec filtres
- **AI Consultation** - Interface IA juridique
- **Internships** - Offres de stage pour étudiants
- **Insurance** - Gestion des dossiers assurance
- **Subscriptions** - Plans d'abonnement
- **Reviews** - Avis et témoignages
- **Footer** - Pied de page complet
- **Floating Chatbot** - Chatbot IA flottant

### Palette de couleurs
- **Noir premium** : #0a0a0a
- **Bleu royal** : #1e3a8a
- **Doré luxe** : #fbbf24
- **Blanc** : #ffffff
- **Gris** : #6b7280

## Configuration

### Variables d'environnement
Créez un fichier `.env` à la racine du projet :
```env
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_APP_NAME=LawHouse
```

### Personnalisation des couleurs
Les couleurs sont définies dans `tailwind.config.js` :
```javascript
colors: {
  'law-black': '#0a0a0a',
  'law-dark': '#1a1a1a',
  'law-royal': '#1e3a8a',
  'law-royal-light': '#3b82f6',
  'law-gold': '#fbbf24',
  'law-gold-light': '#fcd34d',
  'law-gold-dark': '#f59e0b',
}
```

## Animations

### Animations personnalisées
- `float` - Animation de flottement
- `pulse-glow` - Effet de pulsation lumineuse
- `slide-up` - Glissement vers le haut
- `fade-in` - Fondu en entrée
- `3d-rotate` - Rotation 3D
- `parallax` - Effet parallaxe

### Effets 3D
- Transformations preserve-3d
- Rotations X et Y
- Profondeur avec perspective
- Ombres 3D réalistes
- Effets de glow doré et bleu

## Build pour la production

```bash
npm run build
```

Le build sera généré dans le dossier `build/`.

## Déploiement

### Netlify
1. Connecter votre repository GitHub
2. Configurer les variables d'environnement
3. Déployer automatiquement

### Vercel
1. Importer le projet depuis GitHub
2. Configurer les variables d'environnement
3. Déployer

### Serveur dédié
```bash
npm run build
# Copier le dossier build/ sur le serveur
```

## Performance

- Lazy loading des composants
- Optimisation des images
- Code splitting automatique
- Cache des assets
- Animations optimisées avec GPU

## Accessibilité

- Navigation au clavier
- Lecteurs d'écran compatibles
- Contrastes respectés
- Animations réduites (prefers-reduced-motion)

## Support

Pour toute question ou support technique :
- Email : support@lawhouse.ma
- Téléphone : +212 5XX-XXX-XXX

## Licence

© 2024 LawHouse - Dar Al Qanoun. Tous droits réservés.
