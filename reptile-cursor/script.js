const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let mouse = {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2
};

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resize();

window.addEventListener("resize", resize);

window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

class Segment {
    constructor(x, y, length, angle) {
        this.x = x;
        this.y = y;
        this.length = length;
        this.angle = angle;
    }
}

const segments = [];

const segmentCount = 45;

for (let i = 0; i < segmentCount; i++) {
    segments.push(
        new Segment(
            mouse.x,
            mouse.y,
            12,
            0
        )
    );
}

function update() {

    // Head follows mouse
    segments[0].x += (mouse.x - segments[0].x) * 0.18;
    segments[0].y += (mouse.y - segments[0].y) * 0.18;

    for (let i = 1; i < segments.length; i++) {

        const previous = segments[i - 1];
        const current = segments[i];

        const dx = previous.x - current.x;
        const dy = previous.y - current.y;

        const angle = Math.atan2(dy, dx);

        const distance = 11;

        current.x =
            previous.x - Math.cos(angle) * distance;

        current.y =
            previous.y - Math.sin(angle) * distance;

        current.angle = angle;
    }
}

function drawSegment(segment, index) {

    const size =
        13 * (1 - index / segmentCount * 0.65);

    ctx.save();

    ctx.translate(segment.x, segment.y);
    ctx.rotate(segment.angle);

    // Body segment
    ctx.beginPath();

    ctx.ellipse(
        0,
        0,
        size,
        size * 0.45,
        0,
        0,
        Math.PI * 2
    );

    ctx.strokeStyle = "rgba(210,210,210,0.75)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Small spine
    ctx.beginPath();
    ctx.moveTo(-size * 0.8, 0);
    ctx.lineTo(-size * 1.3, -size * 0.7);

    ctx.moveTo(-size * 0.8, 0);
    ctx.lineTo(-size * 1.3, size * 0.7);

    ctx.strokeStyle = "rgba(180,180,180,0.65)";
    ctx.lineWidth = 0.8;
    ctx.stroke();

    ctx.restore();
}

function drawLeg(x, y, angle, length) {

    ctx.save();

    ctx.translate(x, y);
    ctx.rotate(angle);

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(length * 0.55, -length * 0.35);
    ctx.lineTo(length, 0);

    ctx.strokeStyle = "rgba(190,190,190,0.7)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Toes
    ctx.beginPath();
    ctx.moveTo(length, 0);
    ctx.lineTo(length + 6, -4);

    ctx.moveTo(length, 0);
    ctx.lineTo(length + 6, 2);

    ctx.moveTo(length, 0);
    ctx.lineTo(length + 5, 5);

    ctx.stroke();

    ctx.restore();
}

function draw() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    update();

    // Draw body
    for (let i = segments.length - 1; i >= 0; i--) {
        drawSegment(segments[i], i);
    }

    // Draw legs
    for (let i = 5; i < segments.length - 5; i += 5) {

        const s = segments[i];

        drawLeg(
            s.x,
            s.y,
            s.angle + Math.PI / 2,
            18
        );

        drawLeg(
            s.x,
            s.y,
            s.angle - Math.PI / 2,
            18
        );
    }

    // Head
    const head = segments[0];

    ctx.beginPath();
    ctx.arc(
        head.x,
        head.y,
        8,
        0,
        Math.PI * 2
    );

    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Eyes
    ctx.fillStyle = "#fff";

    ctx.beginPath();
    ctx.arc(
        head.x + Math.cos(head.angle - 0.5) * 5,
        head.y + Math.sin(head.angle - 0.5) * 5,
        1.5,
        0,
        Math.PI * 2
    );
    ctx.fill();

    ctx.beginPath();
    ctx.arc(
        head.x + Math.cos(head.angle + 0.5) * 5,
        head.y + Math.sin(head.angle + 0.5) * 5,
        1.5,
        0,
        Math.PI * 2
    );
    ctx.fill();

    requestAnimationFrame(draw);
}

draw();