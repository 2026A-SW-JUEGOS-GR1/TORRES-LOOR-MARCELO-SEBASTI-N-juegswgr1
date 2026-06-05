export default class PlayScene extends Phaser.Scene {
  constructor() {
    super('PlayScene');
  }

  create() {
    this.add.text(260, 280, 'Play Scene', { fontSize: '32px', color: '#ffffff' });
  }
}
