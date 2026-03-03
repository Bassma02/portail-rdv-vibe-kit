# PROMPT — PHASE 02 : Introduction Métier (Slide 2)

## Contexte
Présenter le contexte du garage automobile et ses acteurs principaux.

## Instructions
Utilise `slide-builder.skill.md` (TYPE: context-actors).
Charge `data/acteurs.json` pour les 4 acteurs.
Charge `data/kpis.json#market_stats` pour les chiffres marché.

## Layout
- Split 2 colonnes : gauche (45%) acteurs | droite (55%) contexte + stats
- 4 cartes acteurs verticales à gauche avec icône dans cercle coloré
- Texte contextuel court à droite (max 60 mots)
- 2 stats marché en grand chiffre à droite

## Acteurs à afficher (depuis data/acteurs.json)
- CLIENT (icône personne, ACCENT) — "Demandeur de service, veut autonomie et transparence"
- RÉCEPTIONNISTE (icône casque, SECONDARY) — "Coordinatrice, débordée par les appels manuels"
- MÉCANICIEN (icône clé, SECONDARY) — "Exécutant, frustré par le manque d'organisation"
- MANAGER (icône graphique, ACCENT) — "Décideur, aveugle sans données fiables"

## Stats à droite
- 4M+ véhicules immatriculés au Maroc
- < 5% des garages utilisent un système digital

## Texte contextuel
"Le métier automobile repose sur la coordination complexe de vente, entretien, pièces et planning d'atelier. Un DMS intégré sur Business Central unifie ces flux fragmentés et transforme le fonctionnement opérationnel."

## Output attendu
HTML 1920x1080. Layout 2 colonnes. Font Awesome icons. Fond PRIMARY.
