// @ts-nocheck

import "phaser";

import { GameObjects, Scene } from "phaser";

const COLOR_PRIMARY = 0xe6f8f8;
const COLOR_LIGHT = 0x535353;
const ICON_COLOR = 0xf9ffba;

var content = `ضع القمامة في مكانها المناسب
 إستعمل فأرة الحاسوب لتحريك القمامة`;

var GetValue = Phaser.Utils.Objects.GetValue;

var createTextBox = function (scene, x, y, config) {
  var wrapWidth = GetValue(config, "wrapWidth", 0);
  var fixedWidth = GetValue(config, "fixedWidth", 0);
  var fixedHeight = GetValue(config, "fixedHeight", 0);
  var textBox = scene.rexUI.add
    .textBox({
      x: x,
      y: y,
      background: scene.rexUI.add
        .roundRectangle(0, 0, 2, 2, 20, COLOR_PRIMARY)
        .setStrokeStyle(2, COLOR_LIGHT),

      icon: scene.rexUI.add.roundRectangle(0, 0, 2, 2, 20, ICON_COLOR),

      text: getBBcodeText(scene, wrapWidth, fixedWidth, fixedHeight),
      typing: {
        wrap: true,
      },
      action: scene.add
        .image(0, 0, "nextPage")
        .setTint(COLOR_LIGHT)
        .setVisible(false),
      space: {
        left: 20,
        right: 20,
        top: 20,
        bottom: 20,
        icon: 10,
        text: 10,
      },
      name: "instructions",
    })
    .setOrigin(0)
    // .setDepth(1)
    .layout();

  textBox
    .setInteractive({ cursor: "pointer" })
    .on(
      "pointerdown",
      function () {
        var icon = this.getElement("action").setVisible(false);
        this.resetChildVisibleState(icon);
        if (this.isTyping) {
          this.stop(true);
        } else {
          this.typeNextPage();
        }
      },
      textBox
    )
    .on(
      "pageend",
      function () {
        if (this.isLastPage) {
          return;
        }

        var icon = this.getElement("action").setVisible(true);
        this.resetChildVisibleState(icon);
        icon.y -= 30;
        var tween = scene.tweens.add({
          targets: icon,
          y: "+=30", // '+=100'
          ease: "Bounce", // 'Cubic', 'Elastic', 'Bounce', 'Back'
          duration: 500,
          repeat: 0, // -1: infinity

          yoyo: false,
        });
      },
      textBox
    );

  return textBox;
};

var getBBcodeText = function (scene, wrapWidth, fixedWidth, fixedHeight) {
  return scene.rexUI.add.BBCodeText(0, 0, "", {
    fixedWidth: fixedWidth,
    fixedHeight: fixedHeight,
    color: 0x000000,
    fontSize: "20px",
    wrap: {
      mode: "word",
      width: wrapWidth,
    },
    maxLines: 1,
  });
};
export default class Main extends Scene {
  rexUI: any;
  constructor() {
    super("main");
  }

  preload() {
    this.load.scenePlugin(
      "rexuiplugin",
      "/games-assets/rexuiplugin.min.js",
      "rexUI",
      "rexUI"
    );
    this.load.image("nextPage", "/games-assets/demo/arrow-down-left.png");
  }

  create() {
    const gameWidth = Number(this.game.config.width);
    const gameHeight = Number(this.game.config.height);
    var duration = 0;
    this.time.addEvent({
      delay: 1000,
      callback: updateCounter,
      callbackScope: this,
      loop: true,
    });
    function updateCounter() {
      duration++;
    }
    // background
    const bg = this.add
      .image(0, 0, "street")
      .setOrigin(0)
      .setDisplaySize(gameWidth, gameHeight);

    //submit result
    const submitGame = async () => {
      this.game.config.submitGame({
        variables: {
          game_id: this.game.config.gameId,
          duration,
        },
      });
    };

    // instructions
    const ahyini = this.add.image(20, 30, "ahyini").setOrigin(0).setScale(0.7);
    const instructionsText = createTextBox(
      this,
      20 + ahyini.width * ahyini.scale,
      10 + (ahyini.height * ahyini.scale) / 2,
      {
        wrapWidth: 450,
      }
    ).start(content, 50);

    //garbage cans
    const paperCan = this.add
      .image(gameWidth / 4, gameHeight / 2, "paper-can")
      .setOrigin(0)
      .setScale(0.5);
    paperCan.x = paperCan.x - (paperCan.width * paperCan.scale) / 2;

    const organicCan = this.add
      .image(gameWidth / 2, gameHeight / 2, "organic-can")
      .setOrigin(0)
      .setScale(0.5);
    organicCan.x = organicCan.x - (organicCan.width * organicCan.scale) / 2;

    const plasticCan = this.add
      .image((gameWidth * 3) / 4, gameHeight / 2, "plastic-can")
      .setOrigin(0)
      .setScale(0.5);
    plasticCan.x = plasticCan.x - (plasticCan.width * plasticCan.scale) / 2;

    //  Paper drop zone
    var paperZone = this.add
      .zone(
        paperCan.x,
        paperCan.y,
        paperCan.width * paperCan.scale,
        paperCan.height * paperCan.scale
      )
      .setOrigin(0)
      .setName("Paper")
      .setRectangleDropZone(
        paperCan.width * paperCan.scale,
        paperCan.height * paperCan.scale
      );

    // Just a visual display of the drop zone

    //  Organic drop zone
    var organicZone = this.add
      .zone(
        organicCan.x,
        organicCan.y,
        organicCan.width * organicCan.scale,
        organicCan.height * organicCan.scale
      )
      .setOrigin(0)
      .setName("Organic")
      .setRectangleDropZone(
        organicCan.width * organicCan.scale,
        organicCan.height * organicCan.scale
      );

    //  Plastic drop zone
    var plasticZone = this.add
      .zone(
        plasticCan.x,
        plasticCan.y,
        plasticCan.width * plasticCan.scale,
        plasticCan.height * plasticCan.scale
      )
      .setOrigin(0)
      .setName("Plastic")
      .setRectangleDropZone(
        plasticCan.width * plasticCan.scale,
        plasticCan.height * plasticCan.scale
      );

    //garbage
    let garbage: Array<GameObjects.Image> = [];
    const bottle = this.add
      .image(0, 0, "bottle")
      .setDisplaySize(50, 100)
      .setData("type", "Plastic")
      .setInteractive({ cursor: "pointer" });
    bottle.rotation = 45;
    this.input.setDraggable(bottle);
    garbage.push(bottle);

    const cup = this.add
      .sprite(0, 0, "cup")
      .setDisplaySize(45, 86)
      // .setScale(0.05)
      .setData("type", "Plastic")
      .setInteractive({ cursor: "pointer" });
    this.input.setDraggable(cup);
    garbage.push(cup);
    const banana = this.add
      .sprite(0, 0, "banana")
      .setDisplaySize(100, 100)
      .setData("type", "Organic")
      .setInteractive({ cursor: "pointer" });
    this.input.setDraggable(banana);
    garbage.push(banana);
    const fish = this.add
      .sprite(0, 0, "fish")
      .setDisplaySize(100, 100)
      .setData("type", "Organic")
      .setInteractive({ cursor: "pointer" });
    this.input.setDraggable(fish);
    garbage.push(fish);
    const box = this.add
      .sprite(0, 0, "box")
      .setDisplaySize(100, 100)
      .setData("type", "Paper")
      .setInteractive({ cursor: "pointer" });
    this.input.setDraggable(box);
    garbage.push(box);
    //put garbage on scene
    garbage.forEach((item, i) => {
      item.x = 120 * i + 150;
      item.y = 0.9 * gameHeight;
    });
    //drag nd drop events
    this.input.on(
      "drag",
      (pointer: any, gameObject: any, dragX: number, dragY: number) => {
        gameObject.x = pointer.x;
        gameObject.y = pointer.y;
      }
    );
    this.input.on(
      "drop",
      (pointer: any, gameObject: GameObjects.Image, zone: GameObjects.Zone) => {
        if (zone.name !== gameObject.getData("type")) {
          const wrongImg = this.add
            .image(pointer.x, pointer.y, "wrong")
            .setScale(0.3);
          setTimeout(() => {
            wrongImg.destroy();
          }, 1000);
          gameObject.x = gameObject.input.dragStartX;
          gameObject.y = gameObject.input.dragStartY;
        } else {
          gameObject.destroy();
        }
        const remainingGarbage = garbage.filter((item) => item.visible);
        if (remainingGarbage.length == 0) {
          //GAME COMPLETED
          submitGame();
          instructionsText.start("احسنت الشارع أصبح نظيفا");
        }
      }
    );
    this.input.on(
      "dragend",
      function (pointer: any, gameObject: any, dropped: any) {
        if (!dropped) {
          gameObject.x = gameObject.input.dragStartX;
          gameObject.y = gameObject.input.dragStartY;
        }
      }
    );
  }
}
