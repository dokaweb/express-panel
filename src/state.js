const State = {
  tiles: [],

  async init() {
    this.tiles = await Storage.getTiles();
  }
};
