# 📖 SKILL : storytelling

## Rôle
Définit la narration, les transitions et le fil conducteur de la présentation.

---

## Structure narrative globale

### Arc en 3 actes

```
ACTE 1 — LE MONDE CASSÉ (Slides 1-5)
  → Contextualiser → Identifier la douleur → Formuler le problème

ACTE 2 — LA RÉPONSE STRUCTURÉE (Slides 6-10)
  → Fixer les objectifs → Décrire la solution → Mesurer les gains

ACTE 3 — L'IMPACT ET LA VISION (Slides 11-13)
  → Valeur stratégique → Profondeur technique → Vision long terme
```

---

## Transitions entre slides

| De | Vers | Phrase de transition recommandée |
|----|------|----------------------------------|
| Cover | Intro métier | "Avant de parler de solution, comprenons d'abord le terrain." |
| Intro métier | Avant | "Voilà le quotidien de ce garage. Et voilà pourquoi il est à bout." |
| Avant | Problèmes | "Ces dysfonctionnements ne sont pas des accidents. Ils sont structurels." |
| Problèmes | Problématique | "Face à ce constat, une question s'impose..." |
| Problématique | Objectifs | "Pour y répondre, nous avons défini trois niveaux d'objectifs." |
| Objectifs | Solution | "Voici comment nous avons concrétisé ces objectifs." |
| Solution | Comparaison | "Le résultat ? Des chiffres qui parlent d'eux-mêmes." |
| Comparaison | Flux | "Mais comment tout cela fonctionne-t-il techniquement ?" |
| Flux | Valeur | "Ce flux n'est pas qu'une architecture. C'est une transformation." |
| Valeur | Technique | "Et cette transformation repose sur des fondations solides." |
| Technique | Conclusion | "Le résultat final dépasse le cadre d'un PFE." |

---

## Scénarios narratifs complets

### Scénario AVANT (oral + slide)

> "Imaginez un lundi matin dans ce garage. Il est 8h30. Le téléphone sonne.
> 
> La réceptionniste décroche. C'est M. Alami qui veut un rendez-vous pour une vidange. Elle consulte le carnet. Mardi 10h, c'est noté.
> 
> Le téléphone sonne encore. C'est un autre client. Elle note : mardi 10h, mécanicien Hassan.
> 
> Mais Hassan... il était déjà réservé pour M. Alami. Double réservation. Personne ne le sait encore.
> 
> Mardi 10h arrive. Deux clients. Un mécanicien. Un chaos.
> 
> M. Alami repart furieux. Il ne reviendra pas. Et le manager ? Il ne saura jamais que ce client est parti. Il n'y a aucune donnée. Aucune traçabilité. Aucun dashboard. Juste un carnet et des regrets."

### Scénario APRÈS (oral + slide)

> "Maintenant, imaginez le même garage, après notre solution.
> 
> Il est 2h du matin. M. Alami ouvre son téléphone. Il accède au portail client, choisit son service, et le moteur de planification vérifie en temps réel : mécanicien disponible ✓, machine libre ✓, créneau validé ✓. Confirmation instantanée.
> 
> Le lendemain matin, le manager arrive. Son Role Center Business Central affiche : 8 RDV confirmés, taux d'occupation 94%, zéro conflit. Une alerte IA l'informe qu'une réparation complexe risque de déborder — le client a déjà été notifié automatiquement.
> 
> M. Alami reçoit une notification : 'Votre voiture est prête.' Il n'a pas appelé une seule fois.
> 
> C'est ça, la transformation. Un garage qui se pilote par la donnée."

---

## Notes orateur par slide

### Slide 1 — Cover
> "Bonjour à tous. Nous allons vous présenter aujourd'hui notre projet de fin d'études : le Portail Clients RDV. Un système qui transforme la gestion des rendez-vous automobile grâce à Microsoft Business Central et l'intelligence artificielle. Ce projet n'est pas un exercice théorique — c'est une solution déployable, construite sur un ERP réel, pour une industrie réelle."

### Slide 2 — Introduction métier
> "Le garage automobile est un écosystème complexe. Quatre acteurs interagissent en permanence : le client qui veut un service rapide et transparent, la réceptionniste qui coordonne tout à la main, le mécanicien qui a besoin de clarté sur sa charge de travail, et le manager qui pilote sans données fiables. Cette complexité, mal gérée, génère des coûts cachés importants."

### Slide 3-4 — Avant / Problèmes
> "La situation avant notre solution ressemble à ceci... [Raconter le scénario M. Alami]. Ces problèmes ne sont pas anecdotiques. Ils sont le quotidien de 95% des garages marocains qui n'utilisent aucun système de réservation digital."

### Slide 5 — Problématique
> "Face à ce diagnostic, nous avons formulé une problématique centrale orientée ERP et transformation digitale. [Lire la problématique]. Quatre piliers guident notre réponse : optimisation des ressources, suppression des conflits, visibilité temps réel, et décision par la donnée."

### Slide 6 — Objectifs
> "Nos objectifs sont structurés en trois dimensions. Fonctionnellement, nous voulons que tout acteur puisse accéder au système depuis n'importe quel device, 24h/24. Techniquement, nous construisons une extension AL native sur BC avec une API REST complète. Stratégiquement, ce projet aligne le garage sur Maroc Digital 2030 et crée un actif commercialisable."

### Slide 7-8 — Solution
> "La solution repose sur trois couches : le portail client Next.js accessible mobile et web, une API REST avec 15 endpoints sécurisés OAuth 2.0, et le cœur Business Central avec notre extension AL. Le différenciateur clé ? Le moteur de planification multi-ressources : pour qu'un créneau existe, il faut que le mécanicien, la machine ET le créneau soient tous disponibles simultanément. [Raconter le scénario APRÈS]."

### Slide 9 — Comparaison
> "Les gains sont mesurables et immédiats. Moins 25% de no-shows. Plus 30% d'utilisation des créneaux. Moins 40% d'erreurs de planning. Plus 60% de satisfaction client. Ce système se rentabilise dès le premier mois."

### Slide 10 — Flux global
> "Voici le flux complet, du client jusqu'au dashboard manager. [Parcourir chaque étape]. Ce qui est important ici, c'est que Business Central reste la source unique de vérité. Aucune donnée n'est stockée ailleurs. Tout transite par l'API. Tout est tracé."

### Slide 11 — Valeur stratégique
> "Au-delà du garage, ce projet a une valeur commerciale réelle. L'extension est immédiatement déployable sur n'importe quel environnement Business Central. Avec moins de 5% des garages marocains digitalisés, le potentiel marché est énorme. Et avec Maroc Digital 2030, le timing est parfait."

### Slide 12 — Technique ERP
> "Pour les encadrants techniques : l'extension AL comprend X tables personnalisées, des Codeunits pour le moteur de planification et la gestion des statuts, 15 API Pages exposées en REST, un Role Center manager dédié, et une intégration Azure ML pour les 5 couches d'IA. C'est un projet sérieux, pas un POC."

### Slide 13 — Conclusion
> "Pour conclure : ce projet transforme un cahier de rendez-vous en système intelligent. Il transforme des données silotées en insights actionnables. Il transforme un garage en organisation data-driven. Et il pose les fondations d'un DMS complet pour le marché marocain. Merci de votre attention. Nous sommes disponibles pour vos questions."

---

## Règles de storytelling

1. **Toujours commencer par un fait concret** (pas un concept abstrait)
2. **Humaniser les acteurs** : M. Alami, Hassan le mécanicien, le manager
3. **Utiliser des contrastes** : avant/après, chaos/ordre, manuel/automatisé
4. **Terminer chaque section par un impact** chiffré ou une question rhétorique
5. **Éviter les listes froides** : transformer en narration ou en scénario visuel
