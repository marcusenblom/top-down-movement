class Camera {
  constructor() {
    this.x = 0;
    this.y = 0;
  }

  follow(target) {
    this.x = target.x - CANVAS_WIDTH / 2;
    this.y = target.y - CANVAS_HEIGHT / 2;
  }
}
