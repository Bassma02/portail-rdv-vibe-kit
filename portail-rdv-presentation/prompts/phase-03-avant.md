# PROMPT — PHASE 03 : Situation AVANT (Slides 3-4)

## Contexte
Décrire la situation actuelle AVANT la solution : scénario narratif + grille de problèmes.

## Instructions
Générer 2 slides séparées.
Utilise `storytelling.skill.md` pour le scénario.
Utilise `slide-builder.skill.md` TYPE: narrative (slide 3) et TYPE: problem-grid (slide 4).

## SLIDE 3 — Scénario Narratif
- SECTION_LABEL : "SITUATION ACTUELLE — AVANT LA SOLUTION"
- TITRE : "Un Système Manuel à Bout de Souffle"
- Timeline 3 étapes horizontale :
  [8h30 🔴 Double appel] → [Mardi 10h 🔴 Double réservation découverte] → [Résultat 🔴 Client perdu]
- Citation narrative sous la timeline (fond CARD_BG, guillemets stylisés) :
  "Lundi 8h30. La réceptionniste consulte le carnet. Note le créneau. Le téléphone sonne encore. Même mécanicien. Même heure. Double réservation. Personne ne le sait encore."
- Pas d'animation complexe sur cette slide

## SLIDE 4 — Grille de Problèmes
- SECTION_LABEL : "ANALYSE DES DYSFONCTIONNEMENTS"
- TITRE : "7 Problèmes Structurels Identifiés"
- Grille 2x3 de cartes (voir data/slides-content.json#slide[4].problems) :
  1. Dépendance au téléphone (FaPhoneSlash, SECONDARY)
  2. Doubles réservations (FaCalendarTimes, ACCENT)
  3. Zéro visibilité client (FaEyeSlash, SECONDARY)
  4. Mauvaise allocation ressources (FaRandom, ACCENT)
  5. Absence de données analytiques (FaChartBar, SECONDARY)
  6. Retards non anticipés (FaExclamationTriangle, ACCENT)
- Footer alert (fond rouge-sombre) : "Résultat : perte de revenus, clients frustrés, décisions sans données."

## Output attendu
2 fichiers HTML : slide-03-avant-narrative.html et slide-04-problemes.html
