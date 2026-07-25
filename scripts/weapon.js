export class Weapon extends PIXI.Container {
    constructor() {
        super();
        this.speed = 5;
        this.width = 20;
        this.height = 20;
        this.active = true;
        this.visible = true;
        this.damage = 10;

    }
    setUp(sprite, width = 20, height = 20) {
        this.sprite = sprite;

        this.addChild(this.sprite);
        this.setAnchor();
        this.setWidth(width);
        this.setHeight(height);
        // this.position.set(50, 0);
    }
    setAnchor(x = 0.5, y = 0.5) {
        if (this.sprite.anchor)
            this.sprite.anchor.set(x, y);
    }
    setWidth(width = 5) {
        this.width = width;
        if (this.sprite)
            this.sprite.width = width;
    }
    setHeight(height = 5) {
        this.height = height;
        if (this.sprite)
            this.sprite.height = height;
    }

    move(x, y) {
        this.position.x += x * this.speed;
        this.position.y += y * this.speed;
    }

    followTarget(target = this.target, stop = 0) {
        if (!target.active || !this.target.active ) {
            this.deactivateWeapon(); 
            return;
        }

        //find the direction to the target
        const dx = target.position.x - this.position.x;
        const dy = target.position.y - this.position.y;

        //caculate the distance between the player and the target
        const distance = Math.sqrt(dx * dx + dy * dy);
        //avoid division by zero
        if (distance <= stop) return;

        //normalize the direction vector
        const moveX = dx / distance;
        const moveY = dy / distance;

        this.move(moveX, moveY);
    }

    setTarget(target)
    {
        this.target = target;
    }

    setTargetDirection(target, offSetX = 0, offSetY = 0) {

        //random offset around target
        const randomX = (Math.random() - 0.5) * offSetX;
        const randomY = (Math.random() - 0.5) * offSetY;


        //find the direction to the target
        const dx = target.position.x + randomX - this.position.x;
        const dy = target.position.y + randomY - this.position.y;

        //caculate the distance between the player and the target
        const distance = Math.sqrt(dx * dx + dy * dy);
        //avoid division by zero
        if (distance <= stop) return;

        //normalize the direction vector
        this.directionX = dx / distance;
        this.directionY = dy / distance;
    }


    update() {
        this.move(this.directionX, this.directionY);
    }

    isOutOffScreen(screen) {
        const bounds = this.getBounds();
        return (
            bounds.right < 0 ||
            bounds.left > screen.width ||
            bounds.bottom < 0 ||
            bounds.top > screen.height
        );
    }

    deactivateWeapon()
    {
        this.active = false;
        this.visible = false;
        this.target = null;
    }

    activeWeapon()
    {
        this.active = true;
        this.visible = true;
    }

    checkCollision(objectB = this.target) {
        if (!objectB) return;

        const a = this.getBounds();
        const b = objectB.getBounds();

        return (
            a.x < b.x + b.width &&
            a.x + a.width > b.x &&
            a.y < b.y + b.height &&
            a.y + a.height > b.y
        );
    }

}
