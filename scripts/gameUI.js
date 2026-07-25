export class GameUI extends PIXI.Container {

    constructor(maxHealth, appWidth, appHeight) {
        super();
        this.healthBarWidth = 200;
        this.healthBarHeight = 25;
        this.maxWidth = appWidth;
        this.maxHeight = appHeight;
        this.sortableChildren = true;
        this.isPause = false;
        this.position.set(20, 20)

        this.addPlayerHealBar(maxHealth);
        this.menuButton();
        this.showMenu();
        this.addRoundText();
        this.soundEffect();
    }
    addRoundText() {
        this.roundText = new PIXI.Text({
            text: `ROUND: 1`,
            style: {
                fill: 0xffffff,
                fontSize: 20,
                stroke: {
                    color: 0x333333,
                    width: 5
                }
            }

        });

        this.roundText.anchor.set(0.5);
        this.roundText.position.set(this.maxWidth / 2, 20);
        this.roundText.zIndex = 100;
        this.addChild(this.roundText);
    }
    roundUpdate(number = 1) {
        this.roundText.text = `ROUND: ${number}`;

    }

    menuButton() {
        //create menu button
        this.menuButton = new PIXI.Container();
        const buttonBackground = new PIXI.Graphics()
            .roundRect(0, 0, 60, 40, 10)
            .fill(0x333333)
            .stroke({
                width: 2,
                color: 0xffffff
            });
        const buttonText = new PIXI.Text({
            text: "MENU",
            style: {
                fill: 0xffffff,
                fontSize: 10
            }
        });
        buttonText.anchor.set(0.5);
        buttonText.position.set(60 / 2, 40 / 2);

        this.menuButton.addChild(buttonBackground);
        this.menuButton.addChild(buttonText);

        this.menuButton.position.set(this.maxWidth - 100, 10);

        //make it clickable
        this.menuButton.eventMode = "static";
        this.menuButton.cursor = "pointer";
        this.menuButton.on("pointerdown", () => {
            this.openMenu();
        });



        this.addChild(this.menuButton);


    }

    openMenu() {
        this.isPause = true;
        this.menu.visible = true;
    }

    closeMenu() {
        this.isPause = false;
        this.menu.visible = false;
    }

    reloadGame() {
        window.location.reload();
    }

    //open menu
    showMenu() {
        this.isPause = true;
        console.log(this.isPause);

        //add menu popUp
        this.menu = new PIXI.Container();
        const menuWidth = 350;
        const menuHeight = 280;
        const buttonWidth = 60;
        const buttonHeight = 40;
        const menuBackground = new PIXI.Graphics()
            .roundRect(0, 0, menuWidth, menuHeight, 10)
            .fill({
                color: 0x222222,
                alpha: 0.8
            })
            .stroke({
                width: 2,
                color: 0xffffff
            });

        this.menu.pivot.set(menuWidth / 2, menuHeight / 2);
        this.menu.position.set(this.maxWidth / 2, this.maxHeight / 2);

        const menuText = new PIXI.Text({
            text: "RESUME",
            style: {
                fill: 0xffffff,
                fontSize: 20
            }
        });

        //resumeButton
        //create menu button
        this.resumeButton = new PIXI.Container();
        const resumeBackground = new PIXI.Graphics()
            .roundRect(0, 0, buttonWidth, buttonHeight, 10)
            .fill(0x333333)
            .stroke({
                width: 2,
                color: 0xffffff
            });
        const resumeText = new PIXI.Text({
            text: "RESUME",
            style: {
                fill: 0xffffff,
                fontSize: 10
            }
        });

        //create menu button
        this.restartButton = new PIXI.Container();
        const restartBackground = new PIXI.Graphics()
            .roundRect(0, 0, buttonWidth, buttonHeight, 10)
            .fill(0x333333)
            .stroke({
                width: 2,
                color: 0xffffff
            });
        const restartText = new PIXI.Text({
            text: "RESTART",
            style: {
                fill: 0xffffff,
                fontSize: 10
            }
        });

        this.resumeButton.pivot.set(buttonWidth / 2, buttonHeight / 2);
        this.resumeButton.position.set(menuWidth / 2, menuHeight / 2 - buttonHeight);
        resumeText.anchor.set(0.5);
        resumeText.position.set(buttonWidth / 2, buttonHeight / 2);

        this.restartButton.pivot.set(buttonWidth / 2, buttonHeight / 2);
        this.restartButton.position.set(menuWidth / 2, menuHeight / 2 + buttonHeight);
        restartText.anchor.set(0.5);
        restartText.position.set(buttonWidth / 2, buttonHeight / 2);


        this.menu.addChild(menuBackground);
        menuText.anchor.set(0.5);
        menuText.position.set(menuWidth / 2, 40);
        this.menu.addChild(menuText);

        this.resumeButton.addChild(resumeBackground);
        this.resumeButton.addChild(resumeText);
        this.restartButton.addChild(restartBackground);
        this.restartButton.addChild(restartText);

        this.menu.addChild(this.resumeButton);
        this.menu.addChild(this.restartButton);

        //make it clickable
        this.resumeButton.eventMode = "static";
        this.resumeButton.cursor = "pointer";
        this.resumeButton.on("pointerdown", () => {
            this.closeMenu();
        });

        this.restartButton.eventMode = "static";
        this.restartButton.cursor = "pointer";
        this.restartButton.on("pointerdown", () => {
            this.reloadGame();
        });

        this.addChild(this.menu);

    }

    //open menu
    defeatedMenu() {
        this.isPause = true;
        console.log(this.isPause);

        //add menu popUp
        this.menu = new PIXI.Container();
        const menuWidth = 350;
        const menuHeight = 280;
        const buttonWidth = 60;
        const buttonHeight = 40;
        const menuBackground = new PIXI.Graphics()
            .roundRect(0, 0, menuWidth, menuHeight, 10)
            .fill({
                color: 0x222222,
                alpha: 0.8
            })
            .stroke({
                width: 2,
                color: 0xffffff
            });

        this.menu.pivot.set(menuWidth / 2, menuHeight / 2);
        this.menu.position.set(this.maxWidth / 2, this.maxHeight / 2);

        const menuText = new PIXI.Text({
            text: "DEFEATED",
            style: {
                fill: 0xffffff,
                fontSize: 20
            }
        });

        //create menu button
        this.restartButton = new PIXI.Container();
        const restartBackground = new PIXI.Graphics()
            .roundRect(0, 0, buttonWidth, buttonHeight, 10)
            .fill(0x333333)
            .stroke({
                width: 2,
                color: 0xffffff
            });
        const restartText = new PIXI.Text({
            text: "RESTART",
            style: {
                fill: 0xffffff,
                fontSize: 10
            }
        });

        this.restartButton.pivot.set(buttonWidth / 2, buttonHeight / 2);
        this.restartButton.position.set(menuWidth / 2, menuHeight / 2);
        restartText.anchor.set(0.5);
        restartText.position.set(buttonWidth / 2, buttonHeight / 2);


        this.menu.addChild(menuBackground);
        menuText.anchor.set(0.5);
        menuText.position.set(menuWidth / 2, 40);
        this.menu.addChild(menuText);

        this.restartButton.addChild(restartBackground);
        this.restartButton.addChild(restartText);

        this.menu.addChild(this.restartButton);

        //make it clickable
        this.restartButton.eventMode = "static";
        this.restartButton.cursor = "pointer";
        this.restartButton.on("pointerdown", () => {
            this.reloadGame();
        });

        this.addChild(this.menu);


    }


    async addPlayerHealBar(maxHealth) {
        this.playerMaxHealth = maxHealth;
        this.playerCurrentHealth = maxHealth;

        //avatar
        const batmanSheet = await PIXI.Assets.load('./public/images/batman/batman.png');
        const batmanAvataTexture = new PIXI.Texture({
            source: batmanSheet.source,
            frame: new PIXI.Rectangle(
                0,
                0,
                batmanSheet.width / 12,
                batmanSheet.height / 8
            )
        });
        const batmanSprite = new PIXI.Sprite(batmanAvataTexture);

        //background
        this.healthBackground = new PIXI.Graphics()
            .roundRect(0, 0, this.healthBarWidth, this.healthBarHeight, 10)
            .fill(0xff0000)
            .stroke({
                width: 2,
                color: 0x000000
            });

        //health
        this.healthBar = new PIXI.Graphics()
            .roundRect(0, 0, this.healthBarWidth, this.healthBarHeight, 10)
            .fill(0x00ff00)
            .stroke({
                width: 2,
                color: 0x000000
            });

        batmanSprite.position.set(0, 0);
        this.healthBar.position.set(30, 15);
        this.healthBackground.position.set(30, 15);

        this.addChild(this.healthBackground);
        this.addChild(this.healthBar);
        this.addChild(batmanSprite);

    }

    caculatePlayerHealth(health) {
        this.playerCurrentHealth += health;

        if (this.playerCurrentHealth <= 0) {
            this.playerCurrentHealth = 0;
            this.defeatedMenu();
        }
        if (this.playerCurrentHealth > this.playerMaxHealth) this.playerCurrentHealth = this.playerMaxHealth;

        this.updateHealthBar(this.playerCurrentHealth);

        return this.playerCurrentHealth;
    }

    updateHealthBar(currentHeal) {
        const healPercent = this.playerCurrentHealth / this.playerMaxHealth;

        this.healthBar.width = this.healthBarWidth * healPercent;
    }


    //effect
    soundEffect() {
        this.hitSound = new Audio("./public/sounds/hit2.mp3");
        this.hitSound.volume = 0.2;

        this.hurtSound = new Audio("./public/sounds/hurt.mp3");
        this.hurtSound.volume = 1;

        this.collectSound = new Audio("./public/sounds/collect.mp3");
        this.collectSound.volume = 1;

    }
    hitSoundEffect() {
        this.hitSound.pause();
        this.hitSound.currentTime = 0;
        this.hitSound.play();
    }

    hurtSoundEffect() {
        this.hurtSound.pause();
        this.hurtSound.currentTime = 0;
        this.hurtSound.play();
    }
    collectSoundEffect() {
        this.collectSound.pause();
        this.collectSound.currentTime = 0;
        this.collectSound.play();
    }

}