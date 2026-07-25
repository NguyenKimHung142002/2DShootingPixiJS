import { Weapon } from "./weapon.js";
export class Batarang extends Weapon {
    constructor() {
        super();
        this.damage = 40;
        this.loadSprite();

    }

    async loadSprite() {
        //Load batman SpriteSheet
        const weaponTexture = await PIXI.Assets.load('./public/images/batman/batarang.png');
        const weaponSprite = new PIXI.Sprite(weaponTexture);

        this.setUp(weaponSprite, 100, 100);
    }

    
}