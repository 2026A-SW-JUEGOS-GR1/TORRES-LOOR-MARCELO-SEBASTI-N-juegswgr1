export default class PlayScene extends Phaser.Scene {
  constructor() {
    super('PlayScene');
  }

  create() {
    this.add.image(400, 300, 'bg_level');

    this.player = this.physics.add.sprite(400, 500, 'orc_sprite');
    this.player.setSize(36, 22, true);
    this.player.setOffset(32, 74);
    this.player.setCollideWorldBounds(true);

    this.cursors = this.input.keyboard.createCursorKeys();

    this.anims.create({
      key: 'left',
      frames: this.anims.generateFrameNumbers('orc_sprite', { start: 0, end: 3 }),
      frameRate: 10,
      repeat: -1,
    });

    this.anims.create({
      key: 'right',
      frames: this.anims.generateFrameNumbers('orc_sprite', { start: 0, end: 3 }),
      frameRate: 10,
      repeat: -1,
    });

    this.anims.create({
      key: 'up',
      frames: this.anims.generateFrameNumbers('orc_sprite', { start: 0, end: 3 }),
      frameRate: 10,
      repeat: -1,
    });

    this.anims.create({
      key: 'down',
      frames: this.anims.generateFrameNumbers('orc_sprite', { start: 0, end: 3 }),
      frameRate: 10,
      repeat: -1,
    });

    this.score = 0;
    this.scoreText = this.add.text(16, 16, 'Score: 0', {
      fontSize: '32px',
      fill: '#fff',
      backgroundColor: '#000',
    });

    this.soldiers = this.physics.add.staticGroup();
    this.soldiers.create(200, 200, 'soldier_sprite');
    this.soldiers.create(600, 150, 'soldier_sprite');
    this.soldiers.create(400, 450, 'soldier_sprite');

    this.obstacles = this.physics.add.staticGroup();

    let obs1 = this.add.zone(400, 200, 100, 150);
    this.physics.add.existing(obs1, true);
    this.obstacles.add(obs1);

    let obs2 = this.add.zone(150, 400, 300, 50);
    this.physics.add.existing(obs2, true);
    this.obstacles.add(obs2);

    let obs3 = this.add.zone(650, 400, 300, 50);
    this.physics.add.existing(obs3, true);
    this.obstacles.add(obs3);

    this.physics.add.collider(this.player, this.obstacles);
    this.physics.add.overlap(this.player, this.soldiers, this.collectSoldier, null, this);
  }

  update() {
    const speed = 160;

    this.player.setVelocity(0);

    if (this.cursors.left.isDown) {
      this.player.setVelocityX(-speed);
      this.player.anims.play('left', true);
    } else if (this.cursors.right.isDown) {
      this.player.setVelocityX(speed);
      this.player.anims.play('right', true);
    } else if (this.cursors.up.isDown) {
      this.player.setVelocityY(-speed);
      this.player.anims.play('up', true);
    } else if (this.cursors.down.isDown) {
      this.player.setVelocityY(speed);
      this.player.anims.play('down', true);
    } else {
      this.player.anims.stop();
    }
  }

  collectSoldier(player, soldier) {
    soldier.destroy();
    this.score += 10;
    this.scoreText.setText('Score: ' + this.score);

    if (this.score === 30) {
      this.scene.start('EndScene', { score: this.score });
    }
  }
}
