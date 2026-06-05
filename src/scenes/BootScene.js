export default class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  preload() {
    this.load.image('halloween_tileset', 'assets/images/halloween_tileset.png');

    this.load.spritesheet('orc_sprite', 'assets/images/orc_sprite.png', {
      frameWidth: 100,
      frameHeight: 100,
    });

    this.load.spritesheet('soldier_sprite', 'assets/images/soldier_sprite.png', {
      frameWidth: 100,
      frameHeight: 100,
    });
  }

  create() {
    this.scene.start('MenuScene');
  }
}
