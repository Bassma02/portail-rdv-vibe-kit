# PROMPT — PHASE 07 : Comparaison AVANT/APRÈS (Slide 9)

## Contexte
Tableau comparatif avec grands KPIs et gains chiffrés.

## Instructions
Utilise `slide-builder.skill.md` (TYPE: comparison-table).
Utilise `animation.skill.md` (counter-animation pour les 4 KPIs).
Charge `data/kpis.json` (impact_kpis + comparison_before_after).

## Layout
- SECTION_LABEL : "COMPARAISON AVANT / APRÈS"
- TITRE : "Des Gains Mesurables et Immédiats"

### Rangée KPIs (haut, 4 blocs)
[↓ -25% No-shows] [↑ +30% Utilisation créneaux] [↓ -40% Erreurs planning] [↑ +60% Satisfaction client]
- Couleurs : rouge pour les ↓ (baisses de problèmes), vert pour les ↑ (améliorations)
- Taille : 60-72pt pour les chiffres
- Animation counter qui s'incrémente au chargement

### Tableau comparatif (bas)
2 colonnes : AVANT (header rouge sombre) | APRÈS (header SECONDARY)
8 lignes de comparaison (voir data/kpis.json#comparison_before_after) :
- Prise de RDV | Gestion conflits | Visibilité | Planification | Données | Productivité | Expérience client | Scalabilité

## Style tableau
- Lignes alternées (très légèrement différentes pour lisibilité)
- Icône ❌ devant texte AVANT, ✅ devant texte APRÈS
- Font-size : 13pt dans le tableau

## Output attendu
HTML 1920x1080. KPIs animés. Tableau clair. Impact visuel fort.
