# 🎨 DESIGN RULES — Portail Clients RDV Presentation

## Règle 1 : Palette de couleurs — OBLIGATOIRE

```
PRIMARY   : #0D2137  → Navy profond (fond principal, slides titre)
SECONDARY : #1A9E7C  → Teal émeraude (accents, bordures, icônes actives)
ACCENT    : #C8972B  → Or/Doré (stats, highlights, CTA)
CARD_BG   : #132840  → Navy moyen (cartes, panneaux)
LIGHT     : #F0F4F8  → Blanc cassé (slides contenu clair)
WHITE     : #FFFFFF  → Texte sur fonds sombres
MUTED     : #94A3B8  → Texte secondaire, légendes
```

**⚠️ JAMAIS de fond blanc pur sur slides titre ou conclusion.**
**Structure "sandwich" : slides titre/conclusion en dark, slides contenu en dark aussi.**

---

## Règle 2 : Typographie

| Élément | Police | Taille | Style |
|---------|--------|--------|-------|
| Slide title | Trebuchet MS | 40-44pt | Bold, WHITE |
| Section label | Trebuchet MS | 10-11pt | UPPERCASE, letter-spacing 4px, SECONDARY |
| Body text | Calibri | 15-16pt | Regular, WHITE or MUTED |
| Stat number | Trebuchet MS | 60-72pt | Bold, ACCENT or SECONDARY |
| Card title | Trebuchet MS | 18-20pt | Bold, WHITE |
| Caption | Calibri | 11-12pt | Italic, MUTED |

**JAMAIS de Arial. JAMAIS de Times New Roman.**

---

## Règle 3 : Layouts autorisés par type de slide

### Cover (Slide 1)
- Fond : PRIMARY gradient vers CARD_BG
- Titre centré, très grand (60pt+)
- Sous-titre en SECONDARY
- 3 badges iconiques en bas (ERP · IA · Mobile)
- Cercle décoratif SECONDARY en haut à droite (opacity 30%)
- Barre dorée ACCENT à gauche (5px)

### Context / Intro (Slides 2)
- Split 40/60 : colonne gauche dark (acteurs), colonne droite light
- Icônes dans cercles colorés pour chaque acteur
- Pas de listes à puces brutes

### Problem slides (Slides 3-4)
- Grille 2x2 de cartes
- Chaque carte : icône colorée + titre bold + description courte
- Fond carte CARD_BG, bordure gauche SECONDARY (3px)
- Footer rouge/orange avec résumé de l'impact

### Statement (Problématique — Slide 5)
- Fond PRIMARY
- Citation centrale stylisée (grand, centré, SECONDARY)
- 4 piliers en dessous sous forme de badges
- Très épuré, beaucoup d'espace blanc

### Objectives (Slide 6)
- 3 colonnes : Fonctionnel | Technique | Stratégique
- Header de colonne en couleur différente
- Bullet list dans chaque colonne

### Solution (Slides 7-8)
- Architecture en 3 couches (Portal → API → BC Core)
- Flèches de connexion animées
- Chaque couche : couleur distincte
- Scénario narratif en timeline horizontale

### Comparison (Slide 9)
- Tableau 2 colonnes : AVANT (rouge/orange) | APRÈS (vert)
- KPIs en grands chiffres en haut
- Couleurs opposées pour contraste maximal

### Flow Diagram (Slide 10)
- Diagramme vertical ou horizontal animé
- Chaque étape dans un bloc avec icône
- Flèches entre les blocs
- p5.js pour animation de flux de données

### Value / Tech / Conclusion
- Cartes ou grilles avec icônes
- Chiffres clés mis en avant
- Conclusion : dark, centré, impactant

---

## Règle 4 : Éléments visuels obligatoires

- **Chaque slide DOIT avoir au moins un élément visuel** : icône, forme géométrique, graphique, ou animation p5.js
- **Icônes** : style outline ou filled, couleur SECONDARY ou ACCENT
- **Formes décoratives** : cercles, lignes, polygones en arrière-plan (opacity 10-20%)
- **JAMAIS de clipart ou images génériques**

---

## Règle 5 : Marges et espacement

- Marge externe : minimum 0.5" (48px sur 1920px)
- Entre les blocs de contenu : 0.4" minimum
- Padding interne des cartes : 24px minimum
- Hauteur footer : 40px

---

## Règle 6 : Footer obligatoire sur toutes les slides

```
bs-link.ma · clik-decision.com · PFE 2025 · Casablanca, Maroc
```
Couleur : MUTED | Taille : 10pt | Position : bas centré

---

## Règle 7 : Ce qu'il faut ABSOLUMENT ÉVITER

- ❌ Fond blanc pur
- ❌ Bullets unicode (•) — utiliser composants natifs
- ❌ Texte centré dans les paragraphes (titres seulement)
- ❌ Plus de 5 bullets par slide
- ❌ Slides identiques en layout
- ❌ Couleurs qui ne sont pas dans la palette définie
- ❌ Texte trop petit (< 12pt)
- ❌ Soulignements sous les titres (hallmark AI slides)
- ❌ Trop de texte (max 80 mots par slide hors tableau)
