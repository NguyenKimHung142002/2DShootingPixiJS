import { Character } from "./character.js";
import { Batarang } from "./batarang.js";

export class MainChar extends Character {
    constructor() {
        super();

        //first stage animation
        this.currentStage = 'down';
        this.row = 0;
        this.shootInterval = 1000;

        this.loadSprite();
        //add a weapon to the player
        this.weaponPivot = new PIXI.Container();
        this.batarang = new Batarang();
        this.batarang.position.x = 50;
        this.weaponPivot.addChild(this.batarang);
        this.addChild(this.weaponPivot);

    }

    async loadSprite() {
        //Load batman SpriteSheet
        this.spritesheet = await PIXI.Assets.load('./public/images/batman/batman.png');

        this.frameWidth = this.spritesheet.width / 12;
        this.frameHeight = this.spritesheet.height / 8;

        //create down animation
        const frames = this.createFrame();

        const animationSprite = new PIXI.AnimatedSprite(frames);
        //run setup method from Character class to set up the sprite 
        this.setUp(animationSprite);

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
    //change the animation based on the direction of the player
    changeAnimation(stage) {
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



    shootBatarang(target, ticker, bullets) {

        this.shootTimer += ticker.deltaMS;
        if (this.shootTimer >= this.shootInterval) {
            this.shootTimer = 0;

            const position = this.batarang.getGlobalPosition();

            for (let i = bullets.length - 1; i >= 0; i--) {
                if (bullets[i].active == false) {
                    bullets[i].activeWeapon();
                    bullets[i].position.set(position.x, position.y);
                    bullets[i].setTarget(target);
                    return bullets[i];
                }
            }

            const batarang = new Batarang();
            batarang.position.set(position.x, position.y);
            batarang.setTarget(target);
            this.parent.addChild(batarang);
            bullets.push(batarang);
            return batarang;
        }
        return null;
    }


}