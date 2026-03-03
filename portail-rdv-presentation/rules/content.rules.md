# 📝 CONTENT RULES — Portail Clients RDV Presentation

## Règle C1 : Langue et registre

- **Langue principale : Français**
- Termes techniques conservés en anglais : API, ERP, ML, OAuth 2.0, REST, AL (langage BC), Role Center, Codeunit, Dashboard
- Ton : professionnel, académique, orienté résultats
- Pas de jargon inutile
- Chaque affirmation doit être justifiable (chiffres, métriques, ou logique métier)

---

## Règle C2 : Structure narrative globale

La présentation suit une narration en 3 actes :

### Acte 1 — Le problème (Slides 1-5)
> "Voici le monde AVANT. Il est cassé. Voici pourquoi."

- Démarrer par le contexte métier concret (garage automobile marocain)
- Montrer les acteurs réels et leurs interactions
- Raconter le scénario AVANT sous forme narrative (pas de liste froide)
- Conclure sur la problématique formulée académiquement

### Acte 2 — La solution (Slides 6-10)
> "Voici notre réponse. Elle est rigoureuse, technique, et mesurable."

- Présenter les objectifs avant la solution
- Décrire la solution avec son architecture
- Raconter le scénario APRÈS
- Montrer les gains avec chiffres

### Acte 3 — L'impact (Slides 11-13)
> "Ce n'est pas juste un projet. C'est une transformation."

- Valeur stratégique et commerciale
- Profondeur technique ERP
- Conclusion forte et vision long terme

---

## Règle C3 : Formulation des titres de slides

Les titres doivent être **puissants et orientés action** :

| ❌ Titre générique | ✅ Titre impactant |
|--------------------|-------------------|
| "Introduction" | "Le Garage Automobile : Un Écosystème Complexe" |
| "Les problèmes" | "Un Système Manuel à Bout de Souffle" |
| "La solution" | "L'Architecture qui Élimine le Chaos" |
| "Conclusion" | "D'un Carnet de RDV à un Système Intelligent" |

---

## Règle C4 : Chiffres et KPIs obligatoires

Ces métriques DOIVENT apparaître dans la présentation :

| Métrique | Valeur | Slide recommandée |
|----------|--------|------------------|
| Réduction no-shows | -25% | Comparaison |
| Amélioration utilisation créneaux | +30% | Comparaison |
| Réduction erreurs planning | -40% | Comparaison |
| Amélioration satisfaction client | +60% | Comparaison |
| Véhicules immatriculés au Maroc | 4M+ | Contexte marché |
| Croissance secteur réparation auto | ~12%/an | Contexte marché |
| Garages avec système digital | <5% | Contexte marché |
| Marché maintenance auto MENA | €2.1 Mds | Contexte marché |
| Endpoints API | 15 | Technique |
| Couches IA | 5 | Solution |
| Phases projet | 6 | Roadmap |
| Durée projet | 8 semaines | Roadmap |

---

## Règle C5 : Scénario AVANT — Narration obligatoire

> **"Lundi matin, 8h30. Trois clients appellent en même temps. La réceptionniste consulte le cahier de RDV... et réalise qu'un mécanicien a déjà été réservé deux fois pour le même créneau. Le troisième client, las d'attendre, raccroche. Le manager ne saura jamais que ce client est parti."**

Ce scénario narratif DOIT être présent, soit en texte sur slide, soit en notes orateur.

---

## Règle C6 : Scénario APRÈS — Narration obligatoire

> **"Lundi matin, 2h du matin. Un client réserve depuis son mobile. Le moteur de planification vérifie en temps réel : mécanicien disponible ✓, machine libre ✓, créneau confirmé ✓. À 9h, le manager voit son tableau de bord : taux d'occupation 94%, zéro conflit, une alerte IA sur un retard potentiel déjà communiqué au client."**

---

## Règle C7 : Problématique — Formulation académique

La problématique doit être formulée ainsi (avec cette structure) :

> **"Comment digitaliser et automatiser la gestion des rendez-vous et des réparations dans un garage automobile, en s'appuyant sur Microsoft Business Central comme source unique de vérité, afin de garantir : l'optimisation des ressources multi-contraintes, la suppression des conflits de planification, la visibilité en temps réel pour tous les acteurs, et une prise de décision pilotée par la donnée ?"**

---

## Règle C8 : Objectifs — Structure tripartite obligatoire

### Objectifs Fonctionnels
- Permettre la réservation en ligne 24h/24 depuis mobile et web
- Valider automatiquement la disponibilité réelle des ressources
- Suivre le cycle complet de chaque réparation (statuts)
- Notifier le client à chaque étape

### Objectifs Techniques
- Développer une extension AL native Business Central
- Exposer une API REST (15 endpoints) sécurisée OAuth 2.0
- Intégrer 5 modules IA (Azure ML + NLP)
- Construire un Role Center manager en temps réel

### Objectifs Stratégiques
- Transformer le fonctionnement manuel en système data-driven
- Créer un actif commercialisable comme extension BC marché
- Aligner le garage sur la vision Maroc Digital 2030
- Poser les bases d'un DMS (Dealer Management System) scalable

---

## Règle C9 : Conclusion — 3 messages obligatoires

1. **Impact métier** : "Ce projet transforme un processus manuel en système autonome, réduisant les erreurs et augmentant la capacité opérationnelle sans augmenter les coûts."
2. **Impact organisationnel** : "La donnée, autrefois absente, devient le moteur de chaque décision. Le manager pilote, le mécanicien se concentre sur son métier, le client est autonome."
3. **Vision long terme** : "Ce portail est la première brique d'un DMS complet pour le marché marocain. Avec Maroc Digital 2030, le timing est parfait pour une commercialisation en tant qu'extension Business Central."

---

## Règle C10 : Notes orateur

Chaque slide DOIT inclure des notes orateur (100-150 mots) expliquant :
- Ce que l'orateur dit pendant cette slide
- Les points à insister
- La transition vers la slide suivante
