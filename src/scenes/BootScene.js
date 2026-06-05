export default class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  preload() {
    this.load.image('halloween_tileset', 'assets/images/halloween_tileset.png');
    this.load.image('bg_level', 'assets/images/400B.png');
    this.load.audio('bgm', 'assets/audio/bgm.mp3');
    this.load.audio('collect', 'assets/audio/collect.mp3');
    this.load.audio('victory', 'assets/audio/victory.mp3');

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
