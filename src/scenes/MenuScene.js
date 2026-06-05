export default class MenuScene extends Phaser.Scene {
  constructor() {
    super('MenuScene');
  }

  create() {
    this.add.text(400, 300, 'PRESIONA ESPACIO PARA INICIAR', {
      fontSize: '32px',
      fill: '#fff',
    }).setOrigin(0.5);

    this.input.keyboard.once('keydown-SPACE', () => {
      this.sound.stopAll();
      this.scene.start('PlayScene');
    });
  }
}
