// Schematic Grid Animation
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let lines = [];
let packets = [];

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

class GridLine {
    constructor(horizontal, yOrX) {
        this.horizontal = horizontal;
        if (horizontal) {
            this.y = yOrX;
            this.x = 0;
            this.length = width;
        } else {
            this.x = yOrX;
            this.y = 0;
            this.length = height;
        }
        this.color = `rgba(255, 255, 255, 0.03)`;
    }

    draw() {
        ctx.beginPath();
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 1;
        if (this.horizontal) {
            ctx.moveTo(0, this.y);
            ctx.lineTo(width, this.y);
        } else {
            ctx.moveTo(this.x, 0);
            ctx.lineTo(this.x, height);
        }
        ctx.stroke();
    }
}

class DataPacket {
    constructor() {
        this.reset();
    }

    reset() {
        this.horizontal = Math.random() > 0.5;
        this.size = Math.random() * 2 + 2;
        this.speed = Math.random() * 3 + 2;

        if (this.horizontal) {
            this.x = -10;
            this.y = Math.floor(Math.random() * (height / 50)) * 50 + 25; // Snap to grid
        } else {
            this.x = Math.floor(Math.random() * (width / 50)) * 50 + 25; // Snap to grid
            this.y = -10;
        }
        this.color = '#ffffff';
    }

    update() {
        if (this.horizontal) {
            this.x += this.speed;
            if (this.x > width) this.reset();
        } else {
            this.y += this.speed;
            if (this.y > height) this.reset();
        }
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x - this.size / 2, this.y - this.size / 2, this.size, this.size);
    }
}

function init() {
    lines = [];
    packets = [];

    // Create static grid lines
    for (let y = 25; y < height; y += 50) {
        lines.push(new GridLine(true, y));
    }
    for (let x = 25; x < width; x += 50) {
        lines.push(new GridLine(false, x));
    }

    // Create data packets
    for (let i = 0; i < 15; i++) {
        packets.push(new DataPacket());
    }
}

function animate() {
    ctx.clearRect(0, 0, width, height);

    lines.forEach(line => line.draw());
    packets.forEach(packet => {
        packet.update();
        packet.draw();
    });

    requestAnimationFrame(animate);
}

window.addEventListener('resize', () => {
    resize();
    init();
});

resize();
init();
animate();

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
