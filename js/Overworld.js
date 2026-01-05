const CANVAS_WIDTH = 500;
const CANVAS_HEIGHT = 300;
const TILE_SIZE = 32;

// DEBUG
const DEBUG = true;

function tileToPixel(tx, ty) {
  return {
    x: tx * TILE_SIZE + TILE_SIZE / 2,
    y: ty * TILE_SIZE + TILE_SIZE / 2,
  };
}

class Overworld {
  constructor(config) {
    this.element = config.element;
    this.canvas = this.element.querySelector("#game-canvas");
    this.ctx = this.canvas.getContext("2d");
    this.map = null;
    this.camera = new Camera();
    this.keyboard = new Keyboard();
    this.lastTime = 0;
  }

  startGameLoop() {
    const step = (time) => {
      const deltaTime = time - this.lastTime;
      this.lastTime = time;

      this.ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      const hero = this.map.gameObjects.hero;

      // 1. Update objects
      Object.values(this.map.gameObjects).forEach((object) => {
        object.update({
          keyboard: this.keyboard,
          deltaTime,
        });
      });

      // 2. Update camera AFTER movement
      this.camera.follow(hero);

      // 3. Draw map
      this.map.drawLowerImage(this.ctx, this.camera);

      // 4. Draw sprites + debug
      Object.values(this.map.gameObjects).forEach((object) => {
        object.sprite.draw(this.ctx, this.camera);

        if (DEBUG) {
          object.drawDebug(this.ctx, this.camera);
        }
      });

      if (DEBUG) {
        this.map.drawGrid(this.ctx, this.camera);
      }

      this.lastTime = time;
      requestAnimationFrame(step);
    };

    step();
  }

  init() {
    this.map = Maps.Ruins;
    this.startGameLoop();
  }
}
