class Keyboard {
  constructor() {
    this.heldKeys = new Set();

    window.addEventListener("keydown", (e) => {
      if (e.repeat) return;
      this.heldKeys.add(e.key);
    });

    window.addEventListener("keyup", (e) => {
      this.heldKeys.delete(e.key);
    });
  }

  isHeld(key) {
    return this.heldKeys.has(key);
  }
}
