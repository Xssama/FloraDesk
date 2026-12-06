# FloraDesk

FloraDesk est une application de gestion d'inventaire pour pépinière, actuellement en cours de développement. Elle propose une vue de l'inventaire des plantes dans le navigateur, avec des cartes de plantes, l'état des stocks, la recherche, le filtrage, le tri, les informations météo et un formulaire d'ajout ou de modification.

Le projet a pour objectif d'aider le personnel d'une pépinière à consulter et maintenir plus facilement un catalogue de plantes qu'avec une simple liste ou un tableur. Il est développé en JavaScript Vanilla et utilise les API natives du navigateur, sans framework JavaScript.

## 1. Présentation du projet

FloraDesk centralise les informations de l'inventaire des plantes : noms, catégories, prix, quantités, exposition, besoins en arrosage et images. L'interface comprend un tableau de bord, un catalogue d'inventaire et une recherche météo par ville. Certaines fonctionnalités secondaires restent à finaliser.

## 2. Objectifs du projet

Les objectifs du projet sont de fournir :

- Une gestion de l'inventaire de la pépinière.
- Un tableau de bord dynamique avec des indicateurs calculés à partir de l'inventaire.
- Une recherche par nom, un filtrage par catégorie et un tri de l'inventaire.
- Des informations météorologiques grâce aux API publiques Open-Meteo.
- Une persistance locale des données afin que les modifications de l'inventaire soient conservées après un rechargement de la page.

Le statut réel de chaque fonctionnalité est détaillé dans la section suivante.

## 3. Technologies utilisées

- HTML5 pour la structure de l'application et les formulaires natifs `<dialog>`.
- CSS3 avec Tailwind CSS `4.3.5`.
- Tailwind CLI `@tailwindcss/cli` `4.3.5` pour générer `src/output.css` à partir de `src/input.css`.
- JavaScript Vanilla avec des modules ES et des API du navigateur telles que `fetch`, `localStorage` et le DOM.
- Font Awesome `7.3.1`, chargé depuis son CDN dans `index.html`.
- JSON pour le jeu de données local de l'inventaire dans `db-plants.json`.
- npm et `package-lock.json` pour la gestion des dépendances.

Aucun framework JavaScript, backend, serveur de base de données, outil de test ou bibliothèque cliente dédiée à la météo n'est configuré dans le projet.

## 4. Fonctionnalités et état du développement

### Fonctionnalités implémentées

- Charge les données des plantes depuis `db-plants.json` lorsqu'aucun inventaire enregistré n'existe dans `localStorage`.
- Génère dynamiquement les cartes de plantes à partir d'un élément HTML `<template>`.
- Affiche sur chaque carte l'image, le nom commun, le nom scientifique, la catégorie, le prix, la quantité et l'état du stock.
- Marque une plante comme étant en stock critique lorsque sa quantité est inférieure ou égale à 5.
- Ajoute des plantes à l'aide d'un formulaire modal avec validation des noms, du prix, de la quantité et des champs select obligatoires.
- Permet de renseigner et de modifier l'URL de l'image d'une plante, avec une image par défaut lorsque l'URL est vide.
- Modifie les plantes existantes avec le même formulaire.
- Supprime une plante après confirmation dans une boîte de dialogue dédiée.
- Enregistre les plantes ajoutées, modifiées et supprimées dans `localStorage` sous la clé `FloraDesk_plants_v1`.
- Recherche les plantes par nom commun ou par nom scientifique.
- Filtre l'inventaire par catégorie.
- Trie l'inventaire par nom, par prix ou par quantité, dans l'ordre croissant ou décroissant.
- Calcule dynamiquement les références disponibles, le nombre total d'unités en stock et la valeur totale du stock avec `filter()` et `reduce()`.
- Recherche une ville avec une temporisation de 500 ms entre la saisie et la requête météo.
- Récupère et affiche la localisation, la température actuelle, le vent et les précipitations depuis Open-Meteo.
- Génère un conseil d'entretien selon la température maximale, le risque de précipitations et le vent prévus.
- Affiche un état vide lorsque la ville recherchée ne produit aucun résultat ou lorsqu'une requête météo échoue.
- Fournit des états d'affichage pour le chargement, le catalogue vide, l'absence de résultats, les erreurs réseau et les erreurs générales de l'inventaire.
- Intègre un wrapper de requête avec un délai d'attente de huit secondes et une classification de base des erreurs réseau, HTTP, d'analyse et de délai d'attente.

### Fonctionnalités en cours de développement

- Le nombre de plantes en stock critique affiché dans le tableau de bord est encore codé en dur dans `index.html` et n'est pas calculé dynamiquement à partir de l'inventaire.
- Les boutons de nouvelle tentative, de réinitialisation des filtres et d'ajout depuis l'état « catalogue vide » sont présents dans le HTML, mais leurs gestionnaires d'événements ne sont pas encore fonctionnels.
- Le jeu de données JSON initial est utilisé comme source de secours, mais il n'est pas automatiquement copié dans `localStorage` lors du premier chargement.
- L'icône météo affichée reste statique ; les valeurs textuelles météo sont bien récupérées depuis Open-Meteo.

### Fonctionnalités planifiées

- Calculer et afficher dynamiquement le nombre de plantes en stock critique.
- Finaliser les actions de nouvelle tentative, de réinitialisation des filtres et de catalogue vide.
- Ajouter des états de chargement et de nouvelle tentative spécifiques à la recherche météo.
- Améliorer l'accessibilité, le comportement responsive et les retours du formulaire.
- Ajouter des tests automatisés et des scripts de projet lorsque la structure de l'application sera stabilisée.

## 5. Structure du projet

```text
.
├── index.html                         # Page principale, tableau de bord, catalogue et dialogues
├── db-plants.json                     # Jeu de données local de l'inventaire
├── package.json                       # Métadonnées du projet et dépendances Tailwind
├── package-lock.json                  # Versions verrouillées des dépendances npm
├── assets/
│   ├── icons/                         # Logo, météo et illustrations liées au stock
│   └── images/                        # Illustrations des états, dont l'image par défaut
├── src/
│   ├── input.css                      # Import Tailwind, couleurs du thème et styles personnalisés
│   └── output.css                     # Feuille de style générée chargée par index.html
└── js/
    ├── main.js                        # Point d'entrée et événements de l'interface
    ├── calculations.js                # Calcul des indicateurs du tableau de bord
    ├── add-update-plant.js            # Validation du formulaire et ajout/modification
    ├── confirm-dialog.js              # Dialogue de confirmation de suppression
    ├── validations.js                 # Fonctions de validation des champs
    ├── utils.js                       # Fonction de normalisation du texte
    ├── state/
    │   └── state.js                   # État des plantes en mémoire
    ├── storage/
    │   └── plants-storage.js          # Accès à l'état et à localStorage
    ├── requests/
    │   ├── request.js                 # Wrapper fetch avec délai d'attente et gestion des erreurs
    │   ├── stock-services.js          # Chargement depuis localStorage ou depuis le JSON
    │   └── weather-request.js         # Requêtes de géocodage et de prévisions Open-Meteo
    ├── filters/
    │   └── filter-stock.js            # Recherche par nom commun/scientifique et filtrage par catégorie
    ├── sorts/
    │   └── sort-stocks.js             # Tri par nom, prix et quantité
    └── rendering/
        ├── render-page.js             # Chargement initial, états et actualisation de la page
        ├── render-stock.js             # Création des cartes, filtrage et tri
        ├── render-dashboard.js         # Affichage des indicateurs du tableau de bord
        └── render-weather.js            # Affichage des données météo et des conseils
```

## 6. Installation et configuration

### Cloner le dépôt

Utilisez l'URL du dépôt correspondant à votre copie du projet :

```bash
git clone <repository-url>
cd FloraDesk
```

### Installer les dépendances

```bash
npm install
```

Les dépendances définies dans `package.json` sont Tailwind CSS et son interface CLI. Le dépôt ne définit actuellement aucune commande `npm start`, `npm run dev` ou autre commande de lancement de l'application.

### Générer le CSS si nécessaire

Si `src/input.css` est modifié, régénérez la feuille de style compilée avec Tailwind CLI :

```bash
npx tailwindcss -i ./src/input.css -o ./src/output.css --watch
```

### Lancer le projet en local

Servez la racine du projet avec un serveur de développement statique local, puis ouvrez `index.html` via ce serveur, par exemple :

```text
http://localhost:<port>/index.html
```

L'application doit être servie via HTTP plutôt qu'ouverte directement avec `file://`, car elle récupère `db-plants.json`, utilise des modules JavaScript et appelle les API Open-Meteo. Un serveur statique tel que l'extension Live Server d'un éditeur peut être utilisé ; aucun serveur n'est inclus dans ce dépôt.

## 7. Structure des données

`db-plants.json` contient un tableau `plants` à la racine, composé de 120 objets représentant des plantes. Chaque objet utilise les propriétés suivantes :

| Propriété | Type | Description |
| --- | --- | --- |
| `id` | chaîne de caractères | Identifiant unique tel que `plt-001`. |
| `name` | chaîne de caractères | Nom commun de la plante. |
| `scientificName` | chaîne de caractères | Nom scientifique de la plante. |
| `category` | chaîne de caractères | Catégorie de l'inventaire. |
| `exposition` | chaîne de caractères | Exposition lumineuse recommandée. |
| `watering` | chaîne de caractères | Fréquence d'arrosage. |
| `quantity` | entier | Nombre d'unités en stock. |
| `price` | nombre | Prix unitaire en dirhams marocains. |
| `image` | chaîne de caractères | URL de l'image. |

Exemple représentatif :

```json
{
  "id": "plt-001",
  "name": "Menthe Verte",
  "scientificName": "Mentha spicata",
  "category": "Aromatique",
  "exposition": "Mi-ombre",
  "watering": "Fréquent",
  "quantity": 46,
  "price": 15,
  "image": "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=600&q=80"
}
```

Le jeu de données contient actuellement cinq catégories, avec 24 enregistrements par catégorie.

## 8. APIs

### APIs intégrées

- L'API Fetch du navigateur est utilisée pour récupérer le fichier local `db-plants.json`.
- L'API de géocodage Open-Meteo (`geocoding-api.open-meteo.com`) convertit le nom de la ville en coordonnées géographiques.
- L'API de prévisions Open-Meteo (`api.open-meteo.com`) fournit les données météo actuelles et les prévisions nécessaires au conseil d'entretien.
- Les images des plantes sont chargées depuis les URL Unsplash stockées dans le jeu de données.
- Font Awesome est chargé depuis un CDN pour les icônes de l'interface.

### Limites actuelles

- L'API météo est intégrée pour les données textuelles, mais l'icône affichée dans la carte météo n'est pas encore adaptée dynamiquement aux conditions reçues.
- Les boutons de nouvelle tentative et les états de chargement dédiés à la météo restent à finaliser.

## 9. Améliorations futures

Les prochaines priorités de développement sont les suivantes :

- Relier le compteur de stock critique à un calcul dynamique basé sur les quantités de l'inventaire.
- Finaliser les contrôles de nouvelle tentative, de réinitialisation des filtres et de catalogue vide.
- Compléter les états de chargement et d'erreur de la recherche météo.
- Finaliser le cycle complet d'ajout, de modification et de suppression, avec une persistance `localStorage` cohérente dès le premier chargement.
- Améliorer l'accessibilité, le comportement responsive et les retours du formulaire.
- Ajouter des tests automatisés et des scripts de projet lorsque la structure de l'application sera stabilisée.

## 10. Auteur

Les informations concernant l'auteur ne sont pas disponibles actuellement.
