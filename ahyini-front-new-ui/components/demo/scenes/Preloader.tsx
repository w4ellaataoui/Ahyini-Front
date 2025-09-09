import "phaser";

import { Scene } from "phaser";

export default class Preloader extends Scene {
  constructor() {
    super("preloader");
  }

  preload() {
    var progress = this.add.graphics();
    this.load.on("progress", function (value: any) {
      progress.clear();
      progress.fillStyle(0xffffff, 1);
      progress.fillRect(0, 270, 800 * value, 60);
    });
    this.load.on("complete", function () {
      progress.destroy();
    });

    this.load.image("ahyini", "/games-assets/demo/ahyini.png");
    this.load.image("bg", "/games-assets/demo/black-bg.png");
    this.load.image("street", "/games-assets/demo/street-bg.jpg");
    this.load.image("paper-can", "/games-assets/demo/paper-can.png");
    this.load.image("organic-can", "/games-assets/demo/organic-can.png");
    this.load.image("plastic-can", "/games-assets/demo/plastic-can.png");
    this.load.image("bottle", "/games-assets/demo/bottle.png");
    this.load.image("wrong", "/games-assets/demo/wrong.webp");
    this.load.image("cup", "/games-assets/demo/cup.png");
    this.load.image("fish", "/games-assets/demo/fish.png");
    this.load.image("banana", "/games-assets/demo/banana.png");
    this.load.image("box", "/games-assets/demo/box.png");
  }

  create() {
    const gameWidth = Number(this.game.config.width);
    const gameHeight = Number(this.game.config.height);
    const bg = this.add.image(gameWidth / 2, gameHeight / 2, "bg");

    let scaleX = this.cameras.main.width / bg.width;
    let scaleY = this.cameras.main.height / bg.height;
    let scale = Math.max(scaleX, scaleY);
    bg.setScale(scale).setScrollFactor(0);
    const ahyini = this.add.image(0, 0, "ahyini");
    Phaser.Display.Align.In.TopCenter(ahyini, bg);

    this.input.on("pointerdown", (_pointer: any) => {
      this.scene.start("main");
    });
    this.input.keyboard.on("keydown", (_event: any) => {
      this.scene.start("main");
    });
    this.add
      .text(
        Number(this.game.config.width) / 2,
        Number(this.game.config.height) / 2,
        "Appuyez sur une touche pour commencer..!",
        { align: "center" }
      )
      .setOrigin(0.5);
    this.add
      .text(gameWidth / 2, gameHeight / 2 + 50, "اضغط على اي زر للبدء..!", {
        align: "center",
      })
      .setOrigin(0.5);
  }
}
