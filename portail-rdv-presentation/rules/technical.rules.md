# ⚙️ TECHNICAL RULES — Animation & Génération

## Règle T1 : Librairie p5.js — Usage obligatoire sur slides clés

Utiliser **p5.js v1.9.0** pour les animations interactives.

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.9.0/p5.min.js"></script>
```

### Slides avec animation p5.js obligatoire :

| Slide | Animation | Description |
|-------|-----------|-------------|
| 1 (Cover) | `particle-network` | Réseau de particules connectées en arrière-plan |
| 5 (Problématique) | `pulse-rings` | Cercles pulsants autour du texte central |
| 8 (Solution) | `data-flow` | Flux de données animé entre les couches |
| 10 (Flux global) | `flow-diagram` | Diagramme de flux animé étape par étape |
| 13 (Conclusion) | `counter-animation` | Compteurs qui s'incrémentent pour les KPIs |

---

## Règle T2 : Templates p5.js à utiliser

### particle-network (Cover)
```javascript
// Réseau de particules inter-connectées
// Couleurs : #1A9E7C avec opacity 0.3
// Vitesse : lente (0.3-0.8 px/frame)
// Connexion si distance < 120px
// Nombre : 60-80 particules
new p5(function(p) {
  let particles = [];
  p.setup = function() {
    p.createCanvas(1920, 1080);
    for(let i = 0; i < 70; i++) {
      particles.push({
        x: p.random(p.width),
        y: p.random(p.height),
        vx: p.random(-0.5, 0.5),
        vy: p.random(-0.5, 0.5)
      });
    }
  };
  p.draw = function() {
    p.background(13, 33, 55, 25); // PRIMARY avec alpha
    particles.forEach(pt => {
      pt.x += pt.vx; pt.y += pt.vy;
      if(pt.x < 0 || pt.x > p.width) pt.vx *= -1;
      if(pt.y < 0 || pt.y > p.height) pt.vy *= -1;
      p.fill(26, 158, 124, 180); // SECONDARY
      p.noStroke();
      p.circle(pt.x, pt.y, 4);
      particles.forEach(other => {
        let d = p.dist(pt.x, pt.y, other.x, other.y);
        if(d < 120) {
          p.stroke(26, 158, 124, p.map(d, 0, 120, 80, 0));
          p.strokeWeight(0.8);
          p.line(pt.x, pt.y, other.x, other.y);
        }
      });
    });
  };
});
```

### data-flow (Solution)
```javascript
// Flux de données entre 3 couches verticales
// Particules qui descendent le long de chemins définis
// Couleur : ACCENT (#C8972B) pour les données qui transitent
```

### counter-animation (Conclusion)
```javascript
// Compteurs qui s'incrémentent progressivement
// -25%, +30%, -40%, +60%
// Durée : 2 secondes par compteur
// Easing : easeOutQuart
```

---

## Règle T3 : Format de sortie HTML

Chaque slide générée en HTML doit respecter :

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Slide {N} — {Titre}</title>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.9.0/p5.min.js"></script>
  <style>
    /* Variables CSS obligatoires */
    :root {
      --primary: #0D2137;
      --secondary: #1A9E7C;
      --accent: #C8972B;
      --card-bg: #132840;
      --light: #F0F4F8;
      --white: #FFFFFF;
      --muted: #94A3B8;
      --font-heading: 'Trebuchet MS', sans-serif;
      --font-body: 'Calibri', sans-serif;
    }
    /* Reset */
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      width: 1920px; height: 1080px; overflow: hidden;
      background: var(--primary);
      font-family: var(--font-body);
    }
    /* Canvas p5 en arrière-plan */
    #p5-canvas { position: absolute; top: 0; left: 0; z-index: 0; }
    /* Contenu au-dessus du canvas */
    .slide-content { position: relative; z-index: 10; }
  </style>
</head>
<body>
  <div id="p5-canvas"></div>
  <div class="slide-content">
    <!-- Contenu de la slide -->
  </div>
</body>
</html>
```

---

## Règle T4 : Responsive / Mobile

La présentation DOIT fonctionner sur mobile.

```css
/* Breakpoints obligatoires */
@media (max-width: 768px) {
  body { transform: scale(0.4); transform-origin: top left; }
  .grid-2col { grid-template-columns: 1fr; }
  .stat-number { font-size: 40pt; }
}
@media (max-width: 480px) {
  body { transform: scale(0.25); }
}
```

Ou utiliser une vue "mobile-first" avec scroll vertical pour les slides.

---

## Règle T5 : Composants CSS réutilisables

Définir ces classes CSS pour toutes les slides :

```css
/* Carte standard */
.card {
  background: var(--card-bg);
  border-left: 4px solid var(--secondary);
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.3);
}

/* Badge section label */
.section-label {
  font-family: var(--font-heading);
  font-size: 11px;
  letter-spacing: 4px;
  text-transform: uppercase;
  color: var(--secondary);
  margin-bottom: 12px;
}

/* Stat grande */
.stat-big {
  font-family: var(--font-heading);
  font-size: 72px;
  font-weight: bold;
  color: var(--accent);
  line-height: 1;
}

/* Bouton/badge */
.badge {
  background: rgba(26, 158, 124, 0.2);
  border: 1px solid var(--secondary);
  color: var(--secondary);
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 13px;
}

/* Footer */
.footer {
  position: absolute;
  bottom: 20px;
  left: 0; right: 0;
  text-align: center;
  color: var(--muted);
  font-size: 10px;
  letter-spacing: 2px;
}
```

---

## Règle T6 : Vérification avant livraison

Checklist technique obligatoire :
- [ ] p5.js chargé depuis CDN
- [ ] Variables CSS définies dans :root
- [ ] Dimensions 1920x1080 respectées
- [ ] Footer présent sur toutes les slides
- [ ] Pas de scrollbar visible
- [ ] Texte lisible (contraste WCAG AA minimum)
- [ ] Animations non bloquantes (requestAnimationFrame)
- [ ] Mobile : zoom/scale appliqué
- [ ] Aucune dépendance externe non CDN
