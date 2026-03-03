# 🛠️ SKILL : slide-builder

## Rôle
Ce skill définit comment construire chaque slide HTML/p5.js selon son type.

---

## Invocation
Ce skill est invoqué automatiquement à chaque génération de slide.
Paramètres d'entrée : `slide_type`, `content_data`, `slide_number`

---

## Templates par type de slide

### TYPE: `cover`
```
Structure :
- Canvas p5 plein écran (particle-network)
- Barre verticale ACCENT à gauche (6px, hauteur 40%)
- Logo/branding en haut à droite (petit, opacity 70%)
- SECTION_LABEL centré : "PFE · SOUTENANCE 2025"
- TITRE principal : très grand, bold, centré
- SOUS-TITRE : SECONDARY, centré
- 3 badges horizontaux : [ERP] [IA Powered] [Mobile First]
- Footer standard

Layout CSS : flexbox column, justify-content: center, align-items: center
```

### TYPE: `context-actors`
```
Structure :
- Header : SECTION_LABEL + TITRE
- Split 2 colonnes (45% | 55%)
  Gauche : 4 acteurs en cartes verticales (icône + nom + rôle)
  Droite : Texte contextuel + chiffres marché
- Acteurs : Client, Réceptionniste, Mécanicien, Manager
- Chaque acteur : icône dans cercle coloré + bold label
```

### TYPE: `problem-grid`
```
Structure :
- Header : SECTION_LABEL rouge + TITRE
- Grille 2x2 de cartes (ou 2x3 si 6 problèmes)
- Chaque carte : icône + titre bold + description 2 lignes max
- Couleur icônes : alterner SECONDARY et ACCENT
- Footer alerte : fond rouge/orange + texte impactant centré
```

### TYPE: `statement`
```
Structure :
- Fond PRIMARY pur
- Animation pulse-rings centrée
- SECTION_LABEL : "PROBLÉMATIQUE"
- Citation grande (24pt, SECONDARY, italique) centrée
- 4 piliers en badges horizontaux sous la citation
- Pas de cards, très épuré
```

### TYPE: `objectives-3col`
```
Structure :
- Header standard
- 3 colonnes égales :
  Col 1 (header SECONDARY) : Objectifs Fonctionnels
  Col 2 (header ACCENT) : Objectifs Techniques  
  Col 3 (header WHITE) : Objectifs Stratégiques
- Bullet list dans chaque colonne (max 4 items)
- Pas de bordures entre colonnes, espace blanc comme séparateur
```

### TYPE: `architecture-layers`
```
Structure :
- Header standard
- 3 blocs verticaux connectés par flèches animées :
  Bloc 1 (SECONDARY) : CLIENT PORTAL — Next.js/React/Mobile
  Bloc 2 (ACCENT) : API LAYER — REST/OAuth 2.0
  Bloc 3 (PRIMARY+border) : BC CORE + AI — AL Extension
- Chaque bloc : titre bold + stack tech + 3-4 features
- Flèches bidirectionnelles entre les blocs
- Mention spéciale (badge doré) : "Moteur multi-ressources"
```

### TYPE: `comparison-table`
```
Structure :
- Header : "AVANT / APRÈS"
- 4 KPIs en grands chiffres en haut (2 rouge, 2 vert)
- Tableau 2 colonnes :
  Header AVANT : fond rouge/orange sombre
  Header APRÈS : fond SECONDARY
  Lignes alternées pour lisibilité
- 7-8 comparaisons clés
```

### TYPE: `flow-diagram`
```
Structure :
- Header : "FLUX GLOBAL — DU CLIENT AU DASHBOARD"
- Diagramme horizontal ou vertical animé (p5.js)
- 8 étapes : Client → Portail → API → BC → Moteur → Réservation → Suivi → Dashboard
- Chaque étape : rectangle arrondi + icône + label
- Flèches animées entre les étapes
- Notes latérales sur les étapes clés (verrouillage, IA, statuts)
```

### TYPE: `value-grid`
```
Structure :
- Header : "VALEUR AJOUTÉE STRATÉGIQUE"
- Grille 3x2 de cartes (6 valeurs)
- Chaque carte : grande icône + titre + 1 phrase
- Cards avec hover effect si HTML interactif
```

### TYPE: `tech-erp`
```
Structure :
- Header : "ARCHITECTURE TECHNIQUE ERP"
- Split : visuel architecture gauche + liste composants droite
- Composants : AL Extension, Tables, Codeunits, API Pages, Role Center, Azure ML
- Chaque composant : badge code + description courte
- Style "code terminal" pour les éléments AL
```

### TYPE: `conclusion`
```
Structure :
- Fond PRIMARY, animation counter-animation p5.js
- Section label : "CONCLUSION"
- 3 grands messages (Impact métier / Impact org / Vision)
- 4 KPIs finaux qui comptent (animation)
- CTA final : "Un garage. Une extension. Une transformation."
- Branding bs-link.ma × clik-decision.com visible
```

---

## Règles universelles du skill

1. Toujours inclure le SECTION_LABEL au-dessus du titre principal
2. Toujours inclure le footer
3. Toujours vérifier que le texte ne déborde pas
4. Toujours inclure au moins une animation ou forme géométrique
5. Respecter la palette de couleurs (voir design.rules.md)
