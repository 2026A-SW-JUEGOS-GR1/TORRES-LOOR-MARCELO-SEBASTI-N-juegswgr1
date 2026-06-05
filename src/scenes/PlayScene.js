export default class PlayScene extends Phaser.Scene {
  constructor() {
    super('PlayScene');
  }

  create() {
    this.add.image(400, 300, 'bg_level');

    this.music = this.sound.add('bgm', { loop: true, volume: 0.5 });
    this.music.play();
    this.levelEnded = false;

    this.score = 0;
    this.scoreText = this.add.text(16, 16, 'Score: 0', {
      fontSize: '32px',
      fill: '#fff',
      backgroundColor: '#000',
    });

    this.initialTime = 20;
    this.timeText = this.add.text(600, 16, 'Tiempo: 20', {
      fontSize: '32px',
      fill: '#ff0',
      backgroundColor: '#000',
    });

    this.time.addEvent({
      delay: 1000,
      callback: this.onTimerTick,
      callbackScope: this,
      loop: true,
    });

    this.player = this.physics.add.sprite(400, 500, 'orc_sprite');
    this.player.setCollideWorldBounds(true);
    this.player.setSize(40, 40).setOffset(30, 60);

    this.anims.create({
      key: 'down',
      frames: this.anims.generateFrameNumbers('orc_sprite', { start: 0, end: 3 }),
      frameRate: 10,
      repeat: -1,
    });
    this.anims.create({
      key: 'left',
      frames: this.anims.generateFrameNumbers('orc_sprite', { start: 8, end: 11 }),
      frameRate: 10,
      repeat: -1,
    });
    this.anims.create({
      key: 'right',
      frames: this.anims.generateFrameNumbers('orc_sprite', { start: 16, end: 19 }),
      frameRate: 10,
      repeat: -1,
    });
    this.anims.create({
      key: 'up',
      frames: this.anims.generateFrameNumbers('orc_sprite', { start: 24, end: 27 }),
      frameRate: 10,
      repeat: -1,
    });

    this.cursors = this.input.keyboard.createCursorKeys();

    this.obstacles = this.physics.add.staticGroup();
    const obs1 = this.add.zone(400, 200, 100, 150);
    const obs2 = this.add.zone(150, 400, 300, 50);
    const obs3 = this.add.zone(650, 400, 300, 50);
    this.physics.add.existing(obs1, true);
    this.physics.add.existing(obs2, true);
    this.physics.add.existing(obs3, true);
    this.obstacles.addMultiple([obs1, obs2, obs3]);
    this.physics.add.collider(this.player, this.obstacles);

    this.soldiers = this.physics.add.staticGroup();
    this.soldiers.create(200, 200, 'soldier_sprite');
    this.soldiers.create(600, 150, 'soldier_sprite');
    this.soldiers.create(400, 450, 'soldier_sprite');

    this.physics.add.overlap(this.player, this.soldiers, this.collectSoldier, null, this);
  }

  update() {
    if (this.levelEnded) {
      this.player.setVelocity(0);
      this.player.anims.stop();
      return;
    }

    this.player.setVelocity(0);

    if (this.cursors.left.isDown) {
      this.player.setVelocityX(-160);
      this.player.anims.play('left', true);
    } else if (this.cursors.right.isDown) {
      this.player.setVelocityX(160);
      this.player.anims.play('right', true);
    } else if (this.cursors.up.isDown) {
      this.player.setVelocityY(-160);
      this.player.anims.play('up', true);
    } else if (this.cursors.down.isDown) {
      this.player.setVelocityY(160);
      this.player.anims.play('down', true);
    } else {
      this.player.anims.stop();
    }
  }

  onTimerTick() {
    if (this.levelEnded) {
      return;
    }

    this.initialTime -= 1;
    this.timeText.setText('Tiempo: ' + this.initialTime);

    if (this.initialTime <= 0) {
      this.levelEnded = true;
      this.music.stop();
      this.sound.stopAll();
      this.scene.start('EndScene', { score: this.score, win: false });
    }
  }

  collectSoldier(player, soldier) {
    if (this.levelEnded) {
      return;
    }

    soldier.destroy();
    this.sound.play('collect');
    this.score += 10;
    this.scoreText.setText('Score: ' + this.score);

    if (this.score >= 30) {
      this.levelEnded = true;
      this.music.stop();
      this.sound.play('victory');
      this.time.delayedCall(2000, () => {
        this.scene.start('EndScene', { score: this.score, win: true });
      });
    }
  }
}
