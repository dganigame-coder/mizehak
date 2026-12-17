/**
 * Aqua Engine - Core Physics Controller
 * Optimized for "mizehak" sport game
 */
class AquaEngine {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.entities = [];
        this.gravity = 0.98;
    }

    update() {
        this.entities.forEach(entity => {
            entity.vy += this.gravity;
            entity.x += entity.vx;
            entity.y += entity.vy;
        });
    }

    render() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.entities.forEach(e => {
            this.ctx.beginPath();
            this.ctx.arc(e.x, e.y, 5, 0, Math.PI * 2);
            this.ctx.fill();
        });
    }

    loop() {
        this.update();
        this.render();
        requestAnimationFrame(() => this.loop());
    }
}
