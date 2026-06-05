export default class EndScene extends Phaser.Scene {
  constructor() {
    super('EndScene');
    this.finalScore = 0;
  }

  init(data) {
    this.finalScore = data?.score ?? 0;
  }

  create() {
    this.add.text(400, 220, '¡NIVEL COMPLETADO!', {
      fontSize: '56px',
      color: '#ffffff',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    this.add.text(400, 300, 'Score Final: ' + this.finalScore, {
      fontSize: '36px',
      color: '#ffffff',
      backgroundColor: '#000000',
    }).setOrigin(0.5);

    this.add.text(400, 520, 'Presiona R para reiniciar', {
      fontSize: '28px',
      color: '#ffffff',
    }).setOrigin(0.5);

    this.input.keyboard.once('keydown-R', () => {
      this.scene.start('MenuScene');
    });
  }
}
