const Storage = {
  async getTiles() {
    const data = await browser.storage.local.get("tiles");

    if (!data.tiles) {
      const initial = [
        {
          id: 1,
          title: "Google",
          url: "https://google.com",
          preview: null
        },
        {
          id: 2,
          title: "GitHub",
          url: "https://github.com",
          preview: null
        }
      ];

      await browser.storage.local.set({ tiles: initial });
      return initial;
    }

    return data.tiles;
  },

  async updateTile(updatedTile) {
    const data = await browser.storage.local.get("tiles");
    const tiles = data.tiles || [];

    const index = tiles.findIndex(t => t.id === updatedTile.id);
    if (index === -1) return;

    tiles[index] = updatedTile;
    await browser.storage.local.set({ tiles });
  }
};
