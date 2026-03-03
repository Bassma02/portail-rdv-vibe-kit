# 🎬 SKILL : animation

## Rôle
Définit les animations p5.js disponibles et comment les intégrer dans les slides.

---

## Animation 1 : particle-network

**Usage** : Slide Cover, Conclusion
**Effet** : Réseau de particules flottantes interconnectées

```javascript
const particleNetwork = function(p) {
  let particles = [];
  const NUM = 65;
  const CONNECT_DIST = 130;
  const COLOR_SEC = [26, 158, 124];   // #1A9E7C
  const COLOR_ACC = [200, 151, 43];   // #C8972B
  
  p.setup = function() {
    let canvas = p.createCanvas(p.windowWidth, p.windowHeight);
    canvas.position(0, 0);
    canvas.style('z-index', '0');
    for(let i = 0; i < NUM; i++) {
      particles.push({
        x: p.random(p.width),
        y: p.random(p.height),
        vx: p.random(-0.4, 0.4),
        vy: p.random(-0.4, 0.4),
        r: p.random(2, 5),
        col: p.random() > 0.7 ? COLOR_ACC : COLOR_SEC
      });
    }
  };
  
  p.draw = function() {
    p.background(13, 33, 55, 20);
    for(let i = 0; i < particles.length; i++) {
      let pt = particles[i];
      pt.x += pt.vx; pt.y += pt.vy;
      if(pt.x < 0) pt.x = p.width;
      if(pt.x > p.width) pt.x = 0;
      if(pt.y < 0) pt.y = p.height;
      if(pt.y > p.height) pt.y = 0;
      p.noStroke();
      p.fill(pt.col[0], pt.col[1], pt.col[2], 200);
      p.ellipse(pt.x, pt.y, pt.r * 2);
      for(let j = i + 1; j < particles.length; j++) {
        let other = particles[j];
        let d = p.dist(pt.x, pt.y, other.x, other.y);
        if(d < CONNECT_DIST) {
          let alpha = p.map(d, 0, CONNECT_DIST, 100, 0);
          p.stroke(pt.col[0], pt.col[1], pt.col[2], alpha);
          p.strokeWeight(0.6);
          p.line(pt.x, pt.y, other.x, other.y);
        }
      }
    }
  };
};
new p5(particleNetwork);
```

---

## Animation 2 : pulse-rings

**Usage** : Slide Problématique
**Effet** : Cercles concentriques qui pulsent vers l'extérieur

```javascript
const pulseRings = function(p) {
  let rings = [];
  let cx, cy;
  
  p.setup = function() {
    let canvas = p.createCanvas(p.windowWidth, p.windowHeight);
    canvas.position(0, 0);
    canvas.style('z-index', '0');
    cx = p.width / 2;
    cy = p.height / 2;
    for(let i = 0; i < 4; i++) {
      rings.push({ r: i * 80, alpha: 255 - i * 50, speed: 0.8 });
    }
  };
  
  p.draw = function() {
    p.clear();
    p.background(13, 33, 55, 0);
    rings.forEach(ring => {
      ring.r += ring.speed;
      ring.alpha -= 0.5;
      if(ring.r > 400 || ring.alpha <= 0) {
        ring.r = 0;
        ring.alpha = 120;
      }
      p.noFill();
      p.stroke(26, 158, 124, ring.alpha);
      p.strokeWeight(1.5);
      p.ellipse(cx, cy, ring.r * 2);
    });
  };
};
new p5(pulseRings);
```

---

## Animation 3 : data-flow

**Usage** : Slide Solution / Architecture
**Effet** : Particules qui coulent entre les couches de l'architecture

```javascript
const dataFlow = function(p) {
  // Flux de particules de haut (Portal) vers bas (BC Core)
  // Sur 3 chemins verticaux représentant les 3 couches
  let dots = [];
  const PATHS = [
    { x: p.windowWidth * 0.25 },  // Portal → API
    { x: p.windowWidth * 0.5  },  // API → BC
    { x: p.windowWidth * 0.75 }   // BC → Dashboard
  ];
  
  p.setup = function() {
    let canvas = p.createCanvas(p.windowWidth, p.windowHeight);
    canvas.position(0, 0);
    canvas.style('z-index', '0');
    for(let i = 0; i < 30; i++) {
      let path = PATHS[Math.floor(Math.random() * PATHS.length)];
      dots.push({
        x: path.x + p.random(-20, 20),
        y: p.random(-100, p.height),
        speed: p.random(1.5, 3.5),
        size: p.random(3, 7),
        col: p.random() > 0.5 ? [26,158,124] : [200,151,43]
      });
    }
  };
  
  p.draw = function() {
    p.background(13, 33, 55, 15);
    dots.forEach(d => {
      d.y += d.speed;
      if(d.y > p.height + 50) d.y = -50;
      p.noStroke();
      p.fill(d.col[0], d.col[1], d.col[2], 180);
      p.ellipse(d.x, d.y, d.size);
    });
  };
};
new p5(dataFlow);
```

---

## Animation 4 : counter-animation

**Usage** : Slide Conclusion / Comparaison
**Effet** : Compteurs qui s'incrémentent (CSS + JS, pas p5)

```javascript
function animateCounter(elementId, targetValue, prefix = '', suffix = '', duration = 2000) {
  const el = document.getElementById(elementId);
  const start = performance.now();
  const isNegative = targetValue < 0;
  const abs = Math.abs(targetValue);
  
  function easeOutQuart(t) { return 1 - Math.pow(1 - t, 4); }
  
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeOutQuart(progress);
    const current = Math.round(eased * abs);
    el.textContent = prefix + (isNegative ? '-' : '+') + current + suffix;
    if(progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// Usage sur la slide :
// animateCounter('stat-noshow', -25, '', '%', 2000);
// animateCounter('stat-utilisation', 30, '', '%', 2000);
// animateCounter('stat-errors', -40, '', '%', 2500);
// animateCounter('stat-satisfaction', 60, '', '%', 2500);
```

---

## Animation 5 : flow-step-reveal

**Usage** : Slide Flux global
**Effet** : Les étapes du flux apparaissent une par une avec délai

```javascript
// CSS + JS — pas p5
function revealFlowSteps() {
  const steps = document.querySelectorAll('.flow-step');
  steps.forEach((step, i) => {
    step.style.opacity = '0';
    step.style.transform = 'translateY(20px)';
    setTimeout(() => {
      step.style.transition = 'all 0.5s ease';
      step.style.opacity = '1';
      step.style.transform = 'translateY(0)';
    }, i * 300);
  });
}
// Appeler après DOMContentLoaded
document.addEventListener('DOMContentLoaded', revealFlowSteps);
```

---

## Règles d'intégration

1. **Canvas p5 toujours en position:absolute, z-index:0**
2. **Contenu slide toujours en position:relative, z-index:10**
3. **background() p5 avec alpha faible** (15-25) pour effet traîne
4. **p.clear()** pour animations sans fond (transparentes)
5. **Éviter les animations lourdes** sur slides avec beaucoup de texte
6. **frameRate(30)** si performance limitée
