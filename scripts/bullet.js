import { Weapon } from "./weapon.js";

export class Bullet extends Weapon {
    constructor() {
        super();

        this.speed = 7;

        this.setUp(this.createBullet());

        this.setWidth(20);
        this.setHeight(20);
    }

    createBullet() {
        const bullet = new PIXI.Graphics();

        bullet.circle(0, 0, 5);
        bullet.fill(0xffff00);
        

        return bullet;
    }

    
}