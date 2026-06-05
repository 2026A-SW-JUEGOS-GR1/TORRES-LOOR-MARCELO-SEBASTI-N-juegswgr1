export default class EndScene extends Phaser.Scene {
  constructor() {
    super('EndScene');
  }

  init(data) {
    this.finalScore = data.score || 0;
  }

  create() {
    this.add.text(400, 250, '¡NIVEL COMPLETADO!', {
      fontSize: '48px',
      fill: '#0f0',
    }).setOrigin(0.5);
    this.add.text(400, 320, 'Score Final: ' + this.finalScore, {
      fontSize: '32px',
      fill: '#fff',
    }).setOrigin(0.5);
    this.add.text(400, 400, 'Presiona R para reiniciar', {
      fontSize: '24px',
      fill: '#aaa',
    }).setOrigin(0.5);

    this.input.keyboard.once('keydown-R', () => {
      this.sound.stopAll();
      this.scene.start('MenuScene');
    });
  }
}
