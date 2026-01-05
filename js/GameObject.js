class GameObject {
  constructor(config) {
    this.x = config.x || 0;
    this.y = config.y || 0;
    this.isPlayer = config.isPlayer || false;

    this.speed = config.speed || 80;

    this.sprite = new Sprite({
      src: config.src,
      frameWidth: config.frameWidth || TILE_SIZE,
      frameHeight: config.frameHeight || TILE_SIZE,
      offsetX: config.offsetX || 0,
      offsetY: config.offsetY || 0,
      gameObject: this,
    });
  }

  update(state) {
    if (!this.isPlayer) return;

    const { keyboard, deltaTime } = state;

    // pixels to move this frame
    const move = this.speed * (deltaTime / 1000);

    if (keyboard.isHeld("w")) {
      this.y -= move;
    }
    if (keyboard.isHeld("s")) {
      this.y += move;
    }
    if (keyboard.isHeld("a")) {
      this.x -= move;
    }
    if (keyboard.isHeld("d")) {
      this.x += move;
    }
  }

  get tileX() {
    return Math.floor(this.x / TILE_SIZE);
  }

  get tileY() {
    return Math.floor(this.y / TILE_SIZE);
  }

  drawDebug(ctx, camera, color = "yellow") {
    const dotSize = 3;

    ctx.fillStyle = color;
    ctx.fillRect(
      this.x - camera.x - dotSize / 2,
      this.y - camera.y - dotSize / 2,
      dotSize,
      dotSize
    );
  }
}
