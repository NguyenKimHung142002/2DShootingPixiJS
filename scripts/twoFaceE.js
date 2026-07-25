import { Character } from "./character.js";
import { Bullet } from "./bullet.js";
import { HealthDrop } from "./healthDrop.js";


export class TwoFaceE extends Character {
    constructor(drops) {
        super();
        this.active = true;
        this.visible = true;
        //first stage animation
        this.currentStage = 'down';
        this.row = 0;
        this.speed = 1.2;
        this.loadSprite();
        this.shootInterval = Math.random() * (3000 - 1000) + 1000;
        this.healDrops = drops;

    }


    async loadSprite() {
        //Load SpriteSheet
        this.spritesheet = await PIXI.Assets.load('./public/images/batman/TwoFace.png');

        this.frameWidth = this.spritesheet.width / 6;
        this.frameHeight = this.spritesheet.height / 4;

        //create animation
        const frames = this.createFrame();

        const animationSprite = new PIXI.AnimatedSprite(frames);
        //run setup method from Character class to set up the sprite 
        this.setUp(animationSprite);

        //add health bar
        this.addPlayerHealBar()

    }

    //create frames for the animation
    createFrame() {
        const frames = [];

        //loop sprite that i want to animate
        for (let col = 0; col < 3; col++) {
            frames.push(
                new PIXI.Texture({
                    source: this.spritesheet.source,
                    frame: new PIXI.Rectangle(
                        col * this.frameWidth,
                        this.row * this.frameHeight,
                        this.frameWidth,
                        this.frameHeight
                    )
                })
            )
        }
        return frames;
    }

    createDefeatFrame() {
        const frames = [];
        frames.push(
            new PIXI.Texture({
                source: this.spritesheet.source,
                frame: new PIXI.Rectangle(
                    4 * this.frameWidth,
                    3 * this.frameHeight,
                    this.frameWidth,
                    this.frameHeight
                )
            })
        )
        return frames;
    }
    //change the animation based on the direction of the player
    changeAnimation(stage) {
        if (!this.spritesheet || !this.sprite) {
            return;
        }
        if (stage === this.currentStage) { return; }
        this.currentStage = stage;

        switch (stage) {
            case 'down':
                this.row = 0;
                break;

            case 'left':
                this.row = 1;
                break;

            case 'right':
                this.row = 2;
                break;

            case 'up':
                this.row = 3;
                break;

            default:
                this.row = 0;
                break;

        }

        //create new frames for the animation
        const frames = this.createFrame();
        //replace the current frames with the new frames
        this.sprite.textures = frames;
        //start from the first frame of the new animation
        this.sprite.gotoAndPlay(0);

    }

    shoot(target, ticker, bullets) {
        this.shootTimer += ticker.deltaMS;
        if (this.shootTimer >= this.shootInterval) {
            this.shootTimer = 0;
            //random shoot time
            this.shootInterval = Math.random() * (3000 - 1000) + 1000;
            for (let i = bullets.length - 1; i >= 0; i--) {
                if (bullets[i].active == false) {
                    bullets[i].activeWeapon();
                    bullets[i].position.set(this.position.x, this.position.y);
                    bullets[i].setTargetDirection(target, 200, 200);
                    return bullets[i];
                }
            }

            const bullet = new Bullet();
            bullet.position.set(this.position.x, this.position.y);
            this.parent.addChild(bullet);
            bullet.setTargetDirection(target, 200, 200);
            bullets.push(bullet);
            return bullet;
        }
        return null;
    }

    //drop something on death
    createDrop() {
        
        //console.log(this.shootInterval);
        for (let i = this.healDrops.length - 1; i >= 0; i--) {
            if (this.healDrops[i].active == false) {
                this.healDrops[i].activeDrop();
                this.healDrops[i].position.set(this.position.x, this.position.y);
                return this.healDrops[i];
            }
        }

        const healthDrop = new HealthDrop();
        healthDrop.position.set(this.position.x, this.position.y);
        this.parent.addChild(healthDrop);
        this.healDrops.push(healthDrop);
        return healthDrop;

    }

}