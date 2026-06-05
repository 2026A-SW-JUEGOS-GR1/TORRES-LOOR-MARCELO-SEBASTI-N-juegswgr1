export default class MenuScene extends Phaser.Scene {
  constructor() {
    super('MenuScene');
  }

  create() {
    this.add.text(240, 280, 'Menu Scene', { fontSize: '32px', color: '#ffffff' });
  }
}
