// Bubble Shooter Game Script
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreValue = document.getElementById('scoreValue');

// Set canvas size
canvas.width = 800;
canvas.height = 600;

let score = 0;
let bubbles = [];
let particles = [];

// Bubble class
class Bubble {
    constructor(x, y, radius, color) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.color = color;
        this.vx = (Math.random() - 0.5) * 2;
        this.vy = (Math.random() - 0.5) * 2;
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off walls
        if (this.x - this.radius < 0 || this.x + this.radius > canvas.width) {
            this.vx *= -1;
            this.x = Math.max(this.radius, Math.min(canvas.width - this.radius, this.x));
        }
        if (this.y - this.radius < 0 || this.y + this.radius > canvas.height) {
            this.vy *= -1;
            this.y = Math.max(this.radius, Math.min(canvas.height - this.radius, this.y));
        }
    }
}

// Create initial bubbles
function createBubbles() {
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'];
    for (let i = 0; i < 10; i++) {
        const x = Math.random() * (canvas.width - 60) + 30;
        const y = Math.random() * (canvas.height - 60) + 30;
        const radius = 20;
        const color = colors[Math.floor(Math.random() * colors.length)];
        bubbles.push(new Bubble(x, y, radius, color));
    }
}

// Handle mouse click
canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    for (let i = bubbles.length - 1; i >= 0; i--) {
        const bubble = bubbles[i];
        const distance = Math.sqrt((mouseX - bubble.x) ** 2 + (mouseY - bubble.y) ** 2);

        if (distance < bubble.radius) {
            bubbles.splice(i, 1);
            score += 10;
            scoreValue.textContent = score;
            createParticles(bubble.x, bubble.y, bubble.color);
        }
    }
});

// Create particles for bubble pop effect
function createParticles(x, y, color) {
    for (let i = 0; i < 5; i++) {
        const angle = (Math.PI * 2 * i) / 5;
        const vx = Math.cos(angle) * 3;
        const vy = Math.sin(angle) * 3;
        particles.push({
            x: x,
            y: y,
            vx: vx,
            vy: vy,
            life: 30,
            maxLife: 30,
            color: color,
            radius: 3
        });
    }
}

// Update and draw particles
function updateParticles() {
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.1; // Gravity
        p.life--;

        if (p.life <= 0) {
            particles.splice(i, 1);
        }
    }
}

function drawParticles() {
    for (const p of particles) {
        ctx.globalAlpha = p.life / p.maxLife;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
    }
    ctx.globalAlpha = 1;
}

// Game loop
function gameLoop() {
    // Clear canvas
    ctx.fillStyle = '#e6f7ff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Update and draw bubbles
    for (const bubble of bubbles) {
        bubble.update();
        bubble.draw(ctx);
    }

    // Update and draw particles
    updateParticles();
    drawParticles();

    // Spawn new bubbles if needed
    if (bubbles.length < 5) {
        const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'];
        const x = Math.random() * (canvas.width - 60) + 30;
        const y = Math.random() * (canvas.height - 60) + 30;
        const color = colors[Math.floor(Math.random() * colors.length)];
        bubbles.push(new Bubble(x, y, 20, color));
    }

    requestAnimationFrame(gameLoop);
}

// Initialize and start game
createBubbles();
gameLoop();
