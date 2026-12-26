class Starter extends Phaser.Scene {
  create() {
    this.add.text(42, 38, 'TIDESHIFT     /     起始场景', {fontSize:'24px',color:'#68eadc'});
    this.add.rectangle(480, 380, 580, 22, 0x368886);
    this.actor = this.add.rectangle(250, 355, 24, 28, 0xffc155);
    this.keys = this.input.keyboard.createCursorKeys();
  }
  update(time, delta) {
    const direction = Number(this.keys.right.isDown) - Number(this.keys.left.isDown);
    this.actor.x = Phaser.Math.Clamp(this.actor.x + direction * delta * 0.23, 202, 758);
  }
}
new Phaser.Game({type:Phaser.CANVAS, parent:'stage', width:960, height:540,
  backgroundColor:'#122239', scene:Starter, banner:false});
