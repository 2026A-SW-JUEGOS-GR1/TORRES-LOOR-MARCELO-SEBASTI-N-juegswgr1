export default class MenuScene extends Phaser.Scene {
  constructor() {
    super('MenuScene');
  }

  create() {
    this.add.image(400, 300, 'bg_level').setTint(0x444444);

    this.add.text(400, 150, 'LA REBELION DEL ORCO', {
      fontSize: '56px',
      fill: '#ff5500',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    this.add.text(
      400,
      250,
      'Tras siglos de cautiverio, es hora de escapar.\nDestruye a los 3 guardias antes de que lleguen\nlos refuerzos en 20 segundos.',
      {
        fontSize: '28px',
        fill: '#f3e9d2',
        align: 'center',
      }
    ).setOrigin(0.5);

    this.add.sprite(400, 400, 'orc_sprite').setFrame(0).setScale(3);

    this.add.text(400, 540, 'PRESIONA ESPACIO PARA INICIAR', {
      fontSize: '32px',
      fill: '#fff',
      backgroundColor: '#000000',
    }).setOrigin(0.5);

    this.input.keyboard.once('keydown-SPACE', () => {
      this.sound.stopAll();
      this.scene.start('PlayScene');
    });
  }
}
