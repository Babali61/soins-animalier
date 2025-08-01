# Configuration de l'API pour la Galerie

## API Unsplash (Recommandée)

### 1. Obtenir une clé API gratuite
- Allez sur https://unsplash.com/developers
- Créez un compte gratuit
- Créez une nouvelle application
- Copiez votre clé d'accès

### 2. Configuration
Créez un fichier `.env` à la racine du projet avec :
```
REACT_APP_UNSPLASH_ACCESS_KEY=votre_cle_api_ici
```

### 3. Modifier le composant Gallery
Remplacez `YOUR_UNSPLASH_ACCESS_KEY` dans `Gallery.jsx` par :
```javascript
process.env.REACT_APP_UNSPLASH_ACCESS_KEY
```

## Fonctionnalités du Slider

✅ **Navigation** : Boutons précédent/suivant  
✅ **Pagination** : Indicateurs de position  
✅ **Autoplay** : Défilement automatique (5 secondes)  
✅ **Images responsives** : Adaptation mobile/desktop  
✅ **Fallback** : Fonctionne même sans clé API  
✅ **Lazy loading** : Chargement optimisé des images  

## Catégories d'images
- 🐕 Toilettage (dog grooming)
- 🐱 Consultation (veterinary consultation)  
- 🏠 Pension (pet boarding)
- 🎓 Éducation (dog training)
- 💉 Vaccination (pet vaccination)
- 🦜 Soins Exotiques (exotic pet care)

## Alternatives d'API
- **Pexels API** : https://www.pexels.com/api/
- **Pixabay API** : https://pixabay.com/api/docs/
- **Giphy API** : Pour des GIFs d'animaux 