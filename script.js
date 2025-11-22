// Particle System
class Particle {
    constructor() {
        this.x = Math.random() * window.innerWidth;
        this.y = Math.random() * window.innerHeight;
        this.size = Math.random() * 4 + 1;
        this.speedX = (Math.random() - 0.5) * 2;
        this.speedY = (Math.random() - 0.5) * 2;
        this.opacity = Math.random() * 0.5 + 0.3;
        this.color = this.getRandomColor();
        this.element = null;
        this.create();
    }

    getRandomColor() {
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#ffd93d', '#6bcf7f', '#ff85a2'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    create() {
        this.element = document.createElement('div');
        this.element.className = 'particle';
        this.element.style.left = this.x + 'px';
        this.element.style.top = this.y + 'px';
        this.element.style.width = this.size + 'px';
        this.element.style.height = this.size + 'px';
        this.element.style.backgroundColor = this.color;
        this.element.style.borderRadius = '50%';
        this.element.style.opacity = this.opacity;
        this.element.style.boxShadow = `0 0 ${this.size * 2}px ${this.color}`;
        document.getElementById('particles').appendChild(this.element);
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Wrap around edges
        if (this.x < 0) this.x = window.innerWidth;
        if (this.x > window.innerWidth) this.x = 0;
        if (this.y < 0) this.y = window.innerHeight;
        if (this.y > window.innerHeight) this.y = 0;

        this.element.style.left = this.x + 'px';
        this.element.style.top = this.y + 'px';
    }
}

// Initialize particles
const particles = [];
const particleCount = 50;

for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
}

// Animation loop
function animate() {
    particles.forEach(particle => particle.update());
    requestAnimationFrame(animate);
}

animate();

// Recreate particles on window resize
window.addEventListener('resize', () => {
    // Particles will continue working as they wrap around the new dimensions
});

// Add interaction: particles react to mouse
document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    particles.forEach(particle => {
        const dx = mouseX - particle.x;
        const dy = mouseY - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 100) {
            particle.speedX -= (dx / distance) * 0.5;
            particle.speedY -= (dy / distance) * 0.5;
        }
    });
});