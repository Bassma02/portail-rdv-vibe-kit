# PROMPT — PHASE 06 : La Solution (Slides 7-8)

## Contexte
Architecture 3 couches + scénario "après solution" en timeline.

## Instructions
Générer 2 slides.
Slide 7 : Architecture (TYPE: architecture-layers) + data-flow animation
Slide 8 : Timeline scénario APRÈS (TYPE: scenario-after)

Charge `data/slides-content.json#slide[7]` et `#slide[8]`.
Charge `data/tech-stack.json`.

## SLIDE 7 — Architecture Solution
- SECTION_LABEL : "LA SOLUTION"
- TITRE : "L'Architecture qui Élimine le Chaos"
- 3 blocs horizontaux connectés (ou verticaux si meilleur rendu) :

BLOC 1 — PORTAIL CLIENT (fond SECONDARY, icône FaGlobe)
  Stack : Next.js / React — Mobile First
  Features : Réservation en ligne · Chatbot NLP · Suivi temps réel · Notifications · Mobile PWA

BLOC 2 — API LAYER (fond ACCENT semi-transparent, icône FaPlug)
  Stack : BC REST API Pages — OAuth 2.0
  Features : 15 endpoints · Calcul disponibilité temps réel · Réservation atomique · Rate-limited

BLOC 3 — BC CORE + IA (fond CARD_BG, bordure SECONDARY 2px, icône FaDatabase)
  Stack : AL Extension + Azure ML
  Features : Moteur planification multi-ressources · Cycle de vie RDV · 5 IA intégrés · Role Center manager

- Flèches bidirectionnelles animées entre les blocs
- Badge doré en bas : "⚡ Clé : réceptionniste + mécanicien + machine DOIVENT être tous disponibles"
- Animation data-flow (particules qui circulent entre blocs)

## SLIDE 8 — Scénario APRÈS
- SECTION_LABEL : "SCÉNARIO APRÈS SOLUTION"
- TITRE : "Le Même Garage. Un Autre Monde."
- Intro texte : "2h du matin. M. Alami ouvre son mobile..."
- Timeline 6 étapes :
  1. 📱 CLIENT → Accède au portail depuis mobile
  2. 🤖 IA → Recommande les meilleurs créneaux selon son historique
  3. ✅ BC CORE → Vérifie mécanicien ✓ machine ✓ créneau ✓
  4. 🔒 MOTEUR → Verrouillage atomique — confirmation instantanée
  5. 📊 MANAGER → Voit 94% d'occupation sur son Role Center à 9h
  6. 🔔 IA ALERTE → Retard potentiel détecté → client notifié avant qu'il appelle
- Chaque étape : cercle numéroté coloré + icône + acteur + action
- Couleurs alternées : SECONDARY / ACCENT pour les cercles

## Output attendu
2 fichiers HTML : slide-07-architecture.html et slide-08-scenario-apres.html
