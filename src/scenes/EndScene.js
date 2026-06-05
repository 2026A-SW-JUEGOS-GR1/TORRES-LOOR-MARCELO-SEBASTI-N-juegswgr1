export default class EndScene extends Phaser.Scene {
  constructor() {
    super('EndScene');
  }

  init(data) {
    this.finalScore = data.score || 0;
    this.isWin = data.win;
  }

  create() {
    this.add.image(400, 300, 'bg_level').setTint(0x222222);

    if (this.isWin) {
      this.add.text(400, 210, '¡VICTORIA!', {
        fontSize: '64px',
        fill: '#00ff66',
        fontStyle: 'bold',
      }).setOrigin(0.5);

      this.add.text(400, 280, 'Escapaste con exito', {
        fontSize: '34px',
        fill: '#d9ffd0',
      }).setOrigin(0.5);
    } else {
      this.add.text(400, 210, '¡DERROTA!', {
        fontSize: '64px',
        fill: '#ff2a2a',
        fontStyle: 'bold',
      }).setOrigin(0.5);

      this.add.text(400, 280, 'Los refuerzos te capturaron', {
        fontSize: '34px',
        fill: '#ffd0d0',
      }).setOrigin(0.5);
    }

    this.add.text(400, 320, 'Score Final: ' + this.finalScore, {
      fontSize: '32px',
      fill: '#fff',
      backgroundColor: '#000000',
    }).setOrigin(0.5);
    this.add.text(400, 400, 'Presiona R para reiniciar', {
      fontSize: '24px',
      fill: '#aaa',
      backgroundColor: '#000000',
    }).setOrigin(0.5);

    this.input.keyboard.once('keydown-R', () => {
      this.sound.stopAll();
      this.scene.start('MenuScene');
    });
  }
}
