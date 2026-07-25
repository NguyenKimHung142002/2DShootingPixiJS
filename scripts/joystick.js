export class Joystick extends PIXI.Container {

    constructor() {
        super();


        this.radius = 60;
        this.stickRadius = 25;

        this.directionX = 0;
        this.directionY = 0;

        this.isDragging = false;

        // Outer circle
        this.base = new PIXI.Graphics()
            .circle(0, 0, this.radius)
            .fill({
                color: 0x888888,
                alpha: 0.5
            });

        // Inner handle
        this.stick = new PIXI.Graphics()
            .circle(0, 0, this.stickRadius)
            .fill({
                color: 0xffffff,
                alpha: 0.8
            });

        this.addChild(this.base);
        this.addChild(this.stick);

        this.setupEvents();
    }

    setupEvents() {
        this.eventMode = "static";

        this.on("pointerdown", (event) => {
            this.isDragging = true;
            this.updateJoystick(event);
        });

        this.on("pointermove", (event) => {
            if (!this.isDragging) return;

            this.updateJoystick(event);
        });

        this.on("pointerup", () => {
            this.resetJoystick();
        });

        this.on("pointerupoutside", () => {
            this.resetJoystick();
        });
    }

    resetJoystick() {
        this.isDragging = false;

        this.stick.position.set(0, 0);

        this.directionX = 0;
        this.directionY = 0;
    }

    updateJoystick(event) {
        const position = event.getLocalPosition(this);

        let dx = position.x;
        let dy = position.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > this.radius) {
            dx = (dx / distance) * this.radius;
            dy = (dy / distance) * this.radius;
        }

        //normalize
        // Convert joystick position to -1 to 1
        this.directionX = dx / this.radius;
        this.directionY = dy / this.radius;

        this.stick.position.set(dx, dy);
    }
}