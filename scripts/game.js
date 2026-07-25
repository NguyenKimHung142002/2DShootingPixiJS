
import { MainChar } from './mainChar.js';
import { TwoFaceE } from './twoFaceE.js';
import { GameUI } from './gameUI.js';
import { Joystick } from './joystick.js';


const app = new PIXI.Application();

(async () => {

    await app.init({
        resizeTo: window,
    });
    app.canvas.style.position = 'absolute';
    document.body.appendChild(app.canvas);



    //load the background image from tileSheet
    const backgroundTileSheet = await PIXI.Assets.load('./public/images/map/map.png');
    const bgWidth = backgroundTileSheet.width / 15;
    const bgHeight = backgroundTileSheet.height / 8;
    const backgroundTexture = new PIXI.Texture({
        source: backgroundTileSheet.source,

        frame: new PIXI.Rectangle(3 * bgWidth, 0, bgWidth, bgHeight)
    });
    const backgroundSprite = new PIXI.TilingSprite({
        texture: backgroundTexture,
        width: app.screen.width,
        height: app.screen.height
    });
    backgroundSprite.tileScale.set(1.2, 1.2);
    app.stage.addChild(backgroundSprite);


    //create new player 
    const player = new MainChar();
    player.position.set(
        app.screen.width / 2,
        app.screen.height / 2
    );


    //add the sprite to the stage
    app.stage.addChild(player);
    //load UI
    const gameUI = new GameUI(player.maxHealth, app.screen.width, app.screen.height);
    app.stage.addChild(gameUI);
    controlPlayer(player, gameUI);

    //create new enemy
    let maxEnemy = 2;
    let round = 1;
    const enemies = [];
    let spawnTimer = 0;
    const spawnDelay = 1000;

    // array for object pooling
    const bullets = [];
    const batarangs = [];
    const healthDrops = [];
    //make the enemy follow the player
    app.ticker.add((ticker) => {
        if (gameUI.isPause) return;
        const activeEnemyCount = enemies.filter(enemy => enemy.active).length;

        //spawn new enemy when all enemy is defeated
        if (activeEnemyCount == 0) {
            spawnTimer += ticker.deltaMS;

            if (spawnTimer >= spawnDelay) {
                for (let i = 0; i < maxEnemy; i++) {
                    spawmEnemy(enemies, healthDrops);

                }
                maxEnemy += 1;
                gameUI.roundUpdate(round++);
                spawnTimer = 0;
            }
        }
        //enemy follow the player
        for (const enemy of enemies) {
            if (enemy.active == false) continue;

            enemy.followTarget(player);
            //enemy shoot the player 
            enemy.shoot(player, ticker, bullets);

        }
        //move the bullets
        for (let i = bullets.length - 1; i >= 0; i--) {
            if (bullets[i].active == false) continue;

            bullets[i].update();
            if (bullets[i].checkCollision(player)) {
                //console.log("player :", player.maxHeal -=1);
                bullets[i].deactivateWeapon();
                gameUI.caculatePlayerHealth(-bullets[i].damage);
                gameUI.hurtSoundEffect();
                player.tintCharacter();

            }
            else if (bullets[i].isOutOffScreen(app.screen)) {
                bullets[i].deactivateWeapon();
            }
        }

        //rotate the weapon pivot to make the weapon rotate around the player
        player.weaponPivot.rotation += 0.01;


        //playerAutoShoot
        const target = findNearestEnemy(player, enemies);

        if (target) {
            player.shootBatarang(target, ticker, batarangs);

            //move the bullets
            for (let i = batarangs.length - 1; i >= 0; i--) {
                if (batarangs[i].active == false) continue;

                batarangs[i].followTarget();

                if (batarangs[i].checkCollision()) {
                    //console.log("player :", player.maxHeal -=1);               
                    batarangs[i].target.caculateHealth(-batarangs[i].damage);
                    gameUI.hitSoundEffect();
                    batarangs[i].deactivateWeapon();

                }
                else if (batarangs[i].isOutOffScreen(app.screen)) {
                    batarangs[i].deactivateWeapon();
                }
            }
        }

        //collect drops
        //move the bullets
        for (let i = healthDrops.length - 1; i >= 0; i--) {
            if (healthDrops[i].active == false) continue;

            if (healthDrops[i].checkCollision(player)) {
                //console.log("player :", player.maxHeal -=1);               
                gameUI.caculatePlayerHealth(healthDrops[i].heal);
                gameUI.collectSoundEffect();
                healthDrops[i].deactivateDrop();

            }
            else if (healthDrops[i].isOutOffScreen(app.screen)) {
                healthDrops[i].deactivateDrop();
            }
        }

    });

    //sort children
    app.stage.sortableChildren = true;
    gameUI.zIndex = 100;

    //play theme
    themePlay();


})();

function spawmEnemy(enemies, drops) {


    for (const enemy of enemies) {
        if (!enemy.active) {
            enemy.setActive();
            enemy.position.set(
                Math.random() * app.screen.width,
                Math.random() * app.screen.height
            );
            return enemy;
        }
    }

    const enemy = new TwoFaceE(drops);
    enemy.position.set(
        Math.random() * app.screen.width,
        Math.random() * app.screen.height
    );
    app.stage.addChild(enemy);
    enemies.push(enemy);
    return enemy;

}

function controlPlayer(player, gameUI) {

    //joystick
    const joystick = new Joystick();

    joystick.position.set(
        120,
        app.screen.height - 120
    );

    app.stage.addChild(joystick);

    //add Keyboard input
    const keys = {};

    window.addEventListener('keydown', (event) => {
        keys[event.key] = true;
    });

    window.addEventListener('keyup', (event) => {
        keys[event.key] = false;
    });

    //add ticker for looping the game
    app.ticker.add(() => {
        if (gameUI.isPause) return;

        let moveX = 0;
        let moveY = 0;

        if (keys['ArrowLeft'] || keys['a']) {
            moveX = -1;
        }

        if (keys['ArrowRight'] || keys['d']) {
            moveX = 1;
        }

        if (keys['ArrowUp'] || keys['w']) {
            moveY = -1;
        }

        if (keys['ArrowDown'] || keys['s']) {
            moveY = 1;
        }

        //joystick
        if (joystick.isDragging) {
            moveX = joystick.directionX;
            moveY = joystick.directionY;
        }

        player.move(moveX, moveY, app.screen.width, app.screen.height);
    });
}

function findNearestEnemy(player, enemies) {
    let nearestEnemy = null;
    let nearestDistance = Infinity;

    for (const enemy of enemies) {
        if (!enemy.active) continue;

        const dx = enemy.x - player.x;
        const dy = enemy.y - player.y;
        const distance = Math.sqrt(
            dx * dx + dy * dy
        );

        if (distance < nearestDistance) {
            nearestDistance = distance;
            nearestEnemy = enemy;
        }
    }

    return nearestEnemy;
}

function themePlay() {
    const themeMusic = new Audio("./public/sounds/theme.mp3");

    themeMusic.loop = true;
    themeMusic.volume = 0.3;
    document.addEventListener("pointerdown", () => {
        themeMusic.play();
    }, { once: true });
}