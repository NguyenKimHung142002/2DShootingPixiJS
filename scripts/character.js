export class Character extends PIXI.Container {
    constructor() {
        super();
        this.speed = 5;
        this.shootTimer = 0;
        this.shootInterval = 2000;
        this.maxHealth = 100;
        this.currentHealth = this.maxHealth;

    }
    setUp(sprite, speed = 0.1) {
        this.sprite = sprite;
        this.sprite.animationSpeed = speed;
        this.sprite.tint = 0xffffff;
        this.setAnchor();
        this.setWidth();
        this.setHeight();

        this.addChild(this.sprite);
        this.sprite.play();
    }

    shoot(target, ticker) {

    }

    setAnchor(x = 0.5, y = 0.5) {
        if (this.sprite.anchor)
            this.sprite.anchor.set(x, y);
    }
    setWidth(width = 50) {
        this.width = width;
        if (this.sprite)
            this.sprite.width = width;
    }
    setHeight(height = 50) {
        this.height = height;
        if (this.sprite)
            this.sprite.height = height;
    }
    move(x, y, maxWidth, maxHeigh) {
        this.position.x += x * this.speed;
        this.position.y += y * this.speed;

        // console.log(`x: ${x}, y: ${y}`);

        if (Math.abs(x) > Math.abs(y)) {
            if (x < 0) {
                this.changeAnimation('left');
            } else if (x > 0) {
                this.changeAnimation('right');
            }
        } else {
            if (y < 0) {
                this.changeAnimation('up');
            } else if (y > 0) {
                this.changeAnimation('down');
            }
        }

        if (maxWidth) {
            //keep the player within the bounds of the screen
            this.position.x = Math.max(this.width / 2, Math.min(maxWidth - this.width / 2, this.position.x));
            this.position.y = Math.max(this.height / 2, Math.min(maxHeigh - this.height / 2, this.position.y));
        }
    }

    followTarget(target, stop = 200) {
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

    // healBarForcharacter
    async addPlayerHealBar() {
        //background
        this.healthBackground = new PIXI.Graphics()
            .rect(0, 0, this.frameWidth, 5)
            .fill(0xff0000)
            .stroke({
                width: 1,
                color: 0x000000
            });

        //health
        this.healthBar = new PIXI.Graphics()
            .rect(0, 0, this.frameWidth, 5)
            .fill(0x00ff00)
            .stroke({
                width: 1,
                color: 0x000000
            });

        this.healthBar.position.set(-this.frameWidth / 2, -this.frameWidth / 2 - 5);
        this.healthBackground.position.set(-this.frameWidth / 2, -this.frameWidth / 2 - 5);
        this.addChild(this.healthBackground);
        this.addChild(this.healthBar);

    }
    tintCharacter() {
        // Return to normal after 100ms
        this.tint = 0xff0000;
        setTimeout(() => {
            this.tint = 0xffffff;
        }, 100);
    }
    caculateHealth(health) {
        this.currentHealth += health;
        this.tintCharacter();


        if (this.currentHealth <= 0) {
            this.currentHealth = 0;
            this.updateHealthBar(this.currentHealth);

            return this.defeated();
        }
        if (this.currentHealth > this.maxHealth) this.currentHealth = this.maxHealth;

        this.updateHealthBar(this.currentHealth);

        return this.currentHealth;
    }

    createDrop() {

    }

    defeated() {
        this.active = false;
        this.sprite.stop();
        if (this.healDrops) this.createDrop();
        const defeateFrame = this.createDefeatFrame();
        //console.log(defeateFrame.length > 0);
        if (defeateFrame) {
            this.sprite.textures = defeateFrame;
            this.sprite.gotoAndStop(0);
        }
        // this.sprite.gotoAndPlay(0);
        return this.active;
    }

    setActive() {
        this.active = true;
        this.currentHealth = this.maxHealth;
        this.updateHealthBar(this.currentHealth);
        this.sprite.textures = this.createFrame();
        this.sprite.gotoAndPlay(0);

        return this.active;
    }

    createDefeatFrame() {
        return null;
    }

    updateHealthBar(currentHeal) {
        const healPercent = this.currentHealth / this.maxHealth;

        this.healthBar.width = this.frameWidth * healPercent;
    }
}