# PROMPT — PHASE 08 : Flux Global (Slide 10)

## Contexte
Diagramme de flux complet de bout en bout avec animation séquentielle.

## Instructions
Utilise `slide-builder.skill.md` (TYPE: flow-diagram).
Utilise `animation.skill.md` (flow-step-reveal).
Charge `data/flux.json#global_flow`.

## Layout
- SECTION_LABEL : "FLUX GLOBAL"
- TITRE : "Du Client au Dashboard — Le Circuit Complet"
- 8 étapes en flux horizontal (ou 2 rangées de 4 si meilleur rendu) :

1. 👤 CLIENT → Accède au portail web ou mobile
2. 🌐 PORTAIL → Envoie la requête via API REST (OAuth 2.0)
3. 🔌 API LAYER → Route et valide la requête vers BC
4. 🗄 BUSINESS CENTRAL → Calcule disponibilité multi-ressources (★ Source unique de vérité)
5. 🔒 MOTEUR PLANIFICATION → Verrouillage atomique — zéro conflit possible (★ Clé différenciante)
6. 📅 RÉSERVATION → Cycle de vie : Brouillon → Confirmé → En cours → Terminé
7. 🤖 IA → Alimente les modèles, détecte anomalies, notifie (★ IA continue)
8. 📊 DASHBOARD → Role Center BC temps réel pour le manager

- Flèches entre les étapes (animées en séquentiel avec délai 300ms par étape)
- 3 annotations (badges dorés) sur les étapes clés 4, 5, 7
- Bloc "principes clés" en bas : 4 badges [BC = Source unique] [Verrouillage atomique] [IA continue] [Temps réel]

## Style étapes
Rectangles arrondis (border-radius 8px), fond CARD_BG, bordure 1px SECONDARY
Numéro dans cercle coloré à gauche, icône + texte court à droite

## Output attendu
HTML 1920x1080. Flux animé. Annotations sur étapes clés.
