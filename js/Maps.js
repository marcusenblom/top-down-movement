class Map {
  constructor(config) {
    this.gameObjects = config.gameObjects;

    this.lowerImage = new Image();
    this.lowerImage.src = config.lowerSrc;
  }

  drawLowerImage(ctx, camera) {
    ctx.drawImage(this.lowerImage, -camera.x, -camera.y);
  }

  drawGrid(ctx, camera) {
    ctx.strokeStyle = "rgba(255,0,0,0.3)"; // semi-transparent red
    ctx.lineWidth = 1;

    const cols = Math.ceil(ctx.canvas.width / TILE_SIZE) + 1;
    const rows = Math.ceil(ctx.canvas.height / TILE_SIZE) + 1;

    for (let x = 0; x < cols; x++) {
      const screenX = x * TILE_SIZE - (camera.x % TILE_SIZE);
      ctx.beginPath();
      ctx.moveTo(screenX, 0);
      ctx.lineTo(screenX, ctx.canvas.height);
      ctx.stroke();
    }

    for (let y = 0; y < rows; y++) {
      const screenY = y * TILE_SIZE - (camera.y % TILE_SIZE);
      ctx.beginPath();
      ctx.moveTo(0, screenY);
      ctx.lineTo(ctx.canvas.width, screenY);
      ctx.stroke();
    }
  }
}

window.Maps = {
  Ruins: new Map({
    lowerSrc: "assets/maps/ruins.png",
    gameObjects: {
      npc_vendor_1: new GameObject({
        x: tileToPixel(19, 7).x,
        y: tileToPixel(19, 7).y,
        src: "assets/sprites/sprite_vendor_1.png",
        frameWidth: 60,
        frameHeight: 70,
        offsetX: -32,
        offsetY: -66,
      }),
      hero: new GameObject({
        x: tileToPixel(19, 7).x,
        y: tileToPixel(19, 7).y,
        src: "assets/sprites/sprite_hero.png",
        isPlayer: true,
        frameWidth: 96,
        frameHeight: 80,
        offsetX: -48,
        offsetY: -54,
      }),
    },
  }),
};
