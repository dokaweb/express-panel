(async () => {
  const container = document.getElementById("tiles");
  const tiles = await Storage.getTiles();

  for (const tile of tiles) {
    let preview = tile.preview;

    // если превью нет — генерируем и сохраняем
    if (!preview) {
      preview = await PreviewCanvas.generate(tile);

      tile.preview = preview;
      await Storage.updateTile(tile);
    }

    const el = document.createElement("div");
    el.className = "tile";

    const img = document.createElement("img");
    img.src = preview;

    el.appendChild(img);
    container.appendChild(el);
  }
})();
