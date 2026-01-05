class Sprite {
  constructor(config) {
    this.image = new Image();
    this.image.src = config.src;
    this.isLoaded = false;

    this.frameWidth = config.frameWidth || 32;
    this.frameHeight = config.frameHeight || 32;

    this.offsetX = config.offsetX ?? this.frameWidth / 2;
    this.offsetY = config.offsetY ?? this.frameHeight;

    this.image.onload = () => {
      this.isLoaded = true;
      this.sheetWidth = this.image.width;
      this.sheetHeight = this.image.height;
    };

    this.animations = config.animations || { idleDown: [[0, 0]] };
    this.currentAnimation = config.currentAnimation || "idleDown";
    this.currentAnimationFrame = 0;

    this.gameObject = config.gameObject;
  }

  // gameObject.x/y = tile coordinates
  // anchor point = center of tile

  draw(ctx, camera) {
    if (!this.isLoaded) return;

    const [frameX, frameY] =
      this.animations[this.currentAnimation][this.currentAnimationFrame];

    const worldX = this.gameObject.x + this.offsetX;
    const worldY = this.gameObject.y + this.offsetY;

    ctx.drawImage(
      this.image, // 1: Source image object
      frameX * this.frameWidth, // 2: Source x (top-left of frame in sprite sheet)
      frameY * this.frameHeight, // 3: Source y (top-left of frame in sprite sheet)
      this.frameWidth, // 4: Source width (width of one frame)
      this.frameHeight, // 5: Source height (height of one frame)
      worldX - camera.x, // 6: Destination x on canvas
      worldY - camera.y, // 7: Destination y on canvas
      this.frameWidth, // 8: Destination width on canvas
      this.frameHeight // 9: Destination height on canvas
    );
  }
}
