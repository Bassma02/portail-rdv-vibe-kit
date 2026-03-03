/**
 * Portail Clients RDV - Presentation Engine
 */

let currentSlide = 1;
const totalSlides = 11;
let currentP5 = null;
let slideData = [];

// Scale presentation to fit window
function scalePresentation() {
    const container = document.getElementById('presentation-container');
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    const scaleX = windowWidth / 1920;
    const scaleY = windowHeight / 1080;
    const scale = Math.min(scaleX, scaleY);
    container.style.transform = `scale(${scale})`;
}

window.addEventListener('resize', scalePresentation);
window.addEventListener('load', async () => {
    scalePresentation();
    try {
        const response = await fetch('data/slides-content.json');
        const data = await response.json();
        slideData = data.slides;
        updateSlide(1);
    } catch (e) {
        console.error("Failed to load slide content", e);
        updateSlide(1);
    }
});

// Navigation functions
function toggleNotes() {
    const panel = document.getElementById('speaker-notes-panel');
    panel.classList.toggle('active');
}

function updateNotes(index) {
    const content = document.getElementById('notes-content');
    const slideInfo = slideData.find(s => s.id === index);
    if (slideInfo && slideInfo.speaker_notes) {
        content.textContent = slideInfo.speaker_notes;
    } else {
        content.textContent = "Aucune note pour cette diapositive.";
    }
}
function nextSlide() {
    if (currentSlide < totalSlides) {
        currentSlide++;
        updateSlide(currentSlide);
    }
}

function prevSlide() {
    if (currentSlide > 1) {
        currentSlide--;
        updateSlide(currentSlide);
    }
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
    if (e.key === 'ArrowLeft') prevSlide();
});

function updateSlide(index) {
    // Hide all slides
    document.querySelectorAll('.slide').forEach(s => s.classList.remove('active'));

    // Show current slide
    const slide = document.getElementById(`slide-${index}`);
    if (slide) {
        slide.classList.add('active');
        document.getElementById('slide-counter').textContent = `${index} / ${totalSlides}`;

        // Handle Animations
        const animType = slide.getAttribute('data-animation');
        initAnimation(animType);

        // Update speaker notes
        updateNotes(index);

        // Specific Slide Triggers
        if (index === 9) {
            animateCounter('stat-noshow', -25, '', '%', 1500);
            animateCounter('stat-utilisation', 30, '', '%', 1500);
            animateCounter('stat-errors', -40, '', '%', 1500);
            animateCounter('stat-satisfaction', 60, '', '%', 1500);
        }

        if (index === 11) {
            animateCounter('final-stat-noshow', -25, '↓', '%', 2000);
            animateCounter('final-stat-utilisation', 30, '↑', '%', 2000);
            animateCounter('final-stat-errors', -40, '↓', '%', 2000);
            animateCounter('final-stat-satisfaction', 60, '↑', '%', 2000);
        }
    }
}

// --- Animation Engine ---


function animateCounter(elementId, targetValue, prefix = '', suffix = '', duration = 2000) {
    const el = document.getElementById(elementId);
    if (!el) return;
    const startValue = 0;
    const startTime = performance.now();
    const isNegative = targetValue < 0;
    const absTarget = Math.abs(targetValue);

    function easeOutQuart(t) { return 1 - Math.pow(1 - t, 4); }

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeOutQuart(progress);
        const current = Math.round(eased * absTarget);

        el.textContent = prefix + (isNegative ? '-' : '+') + current + suffix;

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    requestAnimationFrame(update);
}

function initAnimation(type) {
    // Clean up previous p5 instance
    if (currentP5) {
        currentP5.remove();
        currentP5 = null;
    }

    if (!type) {
        document.getElementById('bg-animation').innerHTML = '';
        return;
    }

    const container = document.getElementById('bg-animation');

    if (type === 'particleNetwork') {
        const count = currentSlide === 11 ? 30 : 65;
        currentP5 = new p5(p => particleNetwork(p, { count }), container);
    } else if (type === 'pulseRings') {
        currentP5 = new p5(pulseRings, container);
    } else if (type === 'dataFlow') {
        currentP5 = new p5(dataFlow, container);
    }
}

// --- p5.js Sketches (from animation.skill.md) ---

const particleNetwork = function (p, options = {}) {
    let particles = [];
    const NUM = options.count || 65;
    const CONNECT_DIST = 130;
    const COLOR_SEC = [26, 158, 124];   // #1A9E7C
    const COLOR_ACC = [200, 151, 43];   // #C8972B

    p.setup = function () {
        p.createCanvas(1920, 1080);
        for (let i = 0; i < NUM; i++) {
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

    p.draw = function () {
        p.background(13, 33, 55, 20); // Dark Primary with trail
        for (let i = 0; i < particles.length; i++) {
            let pt = particles[i];
            pt.x += pt.vx; pt.y += pt.vy;
            if (pt.x < 0) pt.x = p.width;
            if (pt.x > p.width) pt.x = 0;
            if (pt.y < 0) pt.y = p.height;
            if (pt.y > p.height) pt.y = 0;
            p.noStroke();
            p.fill(pt.col[0], pt.col[1], pt.col[2], 200);
            p.ellipse(pt.x, pt.y, pt.r * 2);
            for (let j = i + 1; j < particles.length; j++) {
                let other = particles[j];
                let d = p.dist(pt.x, pt.y, other.x, other.y);
                if (d < CONNECT_DIST) {
                    let alpha = p.map(d, 0, CONNECT_DIST, 100, 0);
                    p.stroke(pt.col[0], pt.col[1], pt.col[2], alpha);
                    p.strokeWeight(0.6);
                    p.line(pt.x, pt.y, other.x, other.y);
                }
            }
        }
    };
};

const pulseRings = function (p) {
    let rings = [];
    let cx, cy;

    p.setup = function () {
        p.createCanvas(1920, 1080);
        cx = p.width / 2;
        cy = p.height / 2;
        for (let i = 0; i < 4; i++) {
            rings.push({ r: i * 80, alpha: 255 - i * 50, speed: 0.8 });
        }
    };

    p.draw = function () {
        p.clear();
        p.background(13, 33, 55, 0);
        rings.forEach(ring => {
            ring.r += ring.speed;
            ring.alpha -= 0.5;
            if (ring.r > 400 || ring.alpha <= 0) {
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

const dataFlow = function (p) {
    let dots = [];
    const PATHS = [
        { x: 1920 * 0.25 },
        { x: 1920 * 0.5 },
        { x: 1920 * 0.75 }
    ];

    p.setup = function () {
        p.createCanvas(1920, 1080);
        for (let i = 0; i < 30; i++) {
            let path = PATHS[Math.floor(Math.random() * PATHS.length)];
            dots.push({
                x: path.x + p.random(-20, 20),
                y: p.random(-100, p.height),
                speed: p.random(1.5, 3.5),
                size: p.random(3, 7),
                col: p.random() > 0.5 ? [26, 158, 124] : [200, 151, 43]
            });
        }
    };

    p.draw = function () {
        p.background(13, 33, 55, 15);
        dots.forEach(d => {
            d.y += d.speed;
            if (d.y > p.height + 50) d.y = -50;
            p.noStroke();
            p.fill(d.col[0], d.col[1], d.col[2], 180);
            p.ellipse(d.x, d.y, d.size);
        });
    };
};
