# 🚀 Portail Clients RDV — Vibe Coding Kit pour Antigravity

## Description du projet

Ce ZIP contient tout le nécessaire pour générer automatiquement une **présentation de soutenance PFE** professionnelle pour le projet **Portail Clients RDV**, une extension Microsoft Business Central qui digitalise la prise de RDV et le suivi des réparations automobile.

---

## 📁 Structure du ZIP

```
portail-rdv-presentation/
├── README.md                    ← Ce fichier
├── vibecoding.json              ← Config principale Antigravity
├── rules/
│   ├── design.rules.md          ← Règles de design (couleurs, typo, layout)
│   ├── content.rules.md         ← Règles de contenu et langue
│   └── technical.rules.md      ← Règles techniques (p5.js, animations)
├── skills/
│   ├── slide-builder.skill.md   ← Skill de construction de slides
│   ├── animation.skill.md       ← Skill d'animation p5.js
│   └── storytelling.skill.md    ← Skill de narration métier
├── prompts/
│   ├── phase-01-intro.md        ← Prompt Slide 1 : Page de garde
│   ├── phase-02-metier.md       ← Prompt Slide 2 : Introduction métier
│   ├── phase-03-avant.md        ← Prompt Slide 3-4 : Situation AVANT
│   ├── phase-04-problematique.md ← Prompt Slide 5 : Problématique
│   ├── phase-05-objectifs.md    ← Prompt Slide 6 : Objectifs
│   ├── phase-06-solution.md     ← Prompt Slide 7-8 : Solution APRÈS
│   ├── phase-07-comparaison.md  ← Prompt Slide 9 : AVANT/APRÈS tableau
│   ├── phase-08-flux.md         ← Prompt Slide 10 : Flux global
│   ├── phase-09-valeur.md       ← Prompt Slide 11 : Valeur stratégique
│   ├── phase-10-technique.md    ← Prompt Slide 12 : Dimension ERP
│   └── phase-11-conclusion.md   ← Prompt Slide 13 : Conclusion
├── data/
│   ├── acteurs.json             ← Les acteurs du système
│   ├── slides-content.json      ← Contenu complet de chaque slide
│   ├── kpis.json                ← KPIs et métriques projet
│   ├── flux.json                ← Flux technique et métier
│   └── tech-stack.json         ← Stack technique détaillée
└── assets/
    ├── color-palette.json       ← Palette de couleurs officielle
    └── icons-manifest.json      ← Liste des icônes à utiliser
```

---

## 🎯 Objectif de la présentation

Soutenance PFE devant un encadrant ERP / Business Central.
**13 slides** | Style **startup tech / SaaS / transformation digitale** | **Français**

### Slides à générer :
1. Page de garde
2. Introduction métier — Le garage automobile
3. Situation actuelle — Avant la solution (scénario narratif)
4. Les problèmes opérationnels (7 pain points)
5. Problématique stratégique
6. Objectifs du projet (fonctionnels / techniques / stratégiques)
7. La solution — Architecture & composants
8. Scénario après solution
9. Comparaison AVANT / APRÈS (tableau + KPIs)
10. Flux global technique + métier
11. Valeur ajoutée stratégique
12. Dimension technique ERP (AL, Codeunits, API Pages, Azure ML)
13. Conclusion forte

---

## 🎨 Identité visuelle

- **Primary** : `#0D2137` (Navy profond)
- **Secondary** : `#1A9E7C` (Teal/Vert émeraude)
- **Accent** : `#C8972B` (Or/Doré)
- **Light** : `#F0F4F8` (Blanc cassé)
- **Text** : `#FFFFFF` sur fonds sombres

**Fonts** : Trebuchet MS (titres) + Calibri (corps)
**Librairie animation** : p5.js pour effets visuels

---

## ⚡ Comment utiliser ce kit

1. Importer ce ZIP dans Antigravity
2. Charger `vibecoding.json` comme config principale
3. Exécuter les prompts dans l'ordre `phase-01` → `phase-11`
4. Les `data/*.json` alimentent automatiquement le contenu
5. Les `rules/` s'appliquent à toutes les slides
6. Les `skills/` sont invoqués à la demande par les prompts

---

## 🏢 Contexte projet

- **Entreprise** : bs-link.ma × clik-decision.com
- **Ville** : Casablanca, Maroc
- **Année** : 2025
- **Type** : PFE (Projet de Fin d'Études)
- **ERP** : Microsoft Dynamics 365 Business Central
- **Stack** : AL Extension + Next.js/React + Azure AI + OAuth 2.0
