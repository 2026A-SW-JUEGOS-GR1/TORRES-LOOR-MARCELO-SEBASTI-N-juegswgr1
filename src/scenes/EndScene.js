export default class EndScene extends Phaser.Scene {
  constructor() {
    super('EndScene');
  }

  create() {
    this.add.text(270, 280, 'End Scene', { fontSize: '32px', color: '#ffffff' });
  }
}
