const container = document.getElementById("tiles");
const form = document.getElementById("add-tile-form");

let tilesState = [];
let dragIndex = null;

async function render() {
  container.innerHTML = "";
  tilesState = await Storage.getTiles();

  for (let index = 0; index < tilesState.length; index++) {
    const tile = tilesState[index];

    let preview = tile.preview;
    if (!preview) {
      preview = await PreviewCanvas.generate(tile);
      tile.preview = preview;
      await Storage.updateTile(tile);
    }

    const el = document.createElement("div");
    el.className = "tile";
    el.draggable = true;
    el.dataset.index = index;

    const img = document.createElement("img");
    img.src = preview;

    el.appendChild(img);
    container.appendChild(el);

    // drag events
    el.addEventListener("dragstart", () => {
      dragIndex = index;
      el.classList.add("dragging");
    });

    el.addEventListener("dragend", () => {
      el.classList.remove("dragging");
      dragIndex = null;
    });

    el.addEventListener("dragover", (e) => {
      e.preventDefault();
      el.classList.add("drag-over");
    });

    el.addEventListener("dragleave", () => {
      el.classList.remove("drag-over");
    });

    el.addEventListener("drop", async () => {
      el.classList.remove("drag-over");
      if (dragIndex === null || dragIndex === index) return;

      const moved = tilesState.splice(dragIndex, 1)[0];
      tilesState.splice(index, 0, moved);

      await Storage.saveOrder(tilesState);
      await render();
    });
  }
}

// добавление плитки
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("tile-title").value.trim();
  const url = document.getElementById("tile-url").value.trim();
  if (!title || !url) return;

  const tile = {
    id: Date.now(),
    title,
    url,
    preview: null
  };

  await Storage.addTile(tile);
  form.reset();
  await render();
});

render();
