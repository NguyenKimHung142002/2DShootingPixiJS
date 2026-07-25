import { Drop } from "./drop.js";

export class HealthDrop extends Drop {
    constructor() {
        super();
        this.createDrop();

        this.setWidth(20);
        this.setHeight(20);

        this.heal = 10;
        this.dropChance = 0.2;
    }

    async createDrop() {
        if (Math.random() < 0.2) {
            const healthDropTexture = await PIXI.Assets.load('./public/images/drops/potion.png');
            const healthDropSprite = new PIXI.Sprite(healthDropTexture);

            this.setUp(healthDropSprite, 100, 100);
            return healthDropSprite;
        }

        return;
    }


}