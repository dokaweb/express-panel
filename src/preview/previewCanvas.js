const PreviewCanvas = {
  TILE_WIDTH: 180,
  TILE_HEIGHT: 110,

  generateFallback(title) {
    const canvas = document.createElement("canvas");
    canvas.width = this.TILE_WIDTH;
    canvas.height = this.TILE_HEIGHT;

    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#2a3240";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 20px system-ui";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const text = title.slice(0, 2).toUpperCase();
    ctx.fillText(text, canvas.width / 2, canvas.height / 2);

    return canvas.toDataURL("image/png");
  },

  generateFromFavicon(url) {
    const faviconUrl = new URL("/favicon.ico", url).href;

    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";

      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = this.TILE_WIDTH;
        canvas.height = this.TILE_HEIGHT;

        const ctx = canvas.getContext("2d");

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const size = 48;
        ctx.drawImage(
          img,
          (canvas.width - size) / 2,
          (canvas.height - size) / 2,
          size,
          size
        );

        resolve(canvas.toDataURL("image/png"));
      };

      img.onerror = () => resolve(null);
      img.src = faviconUrl;
    });
  },

  async generate(tile) {
    const faviconPreview = await this.generateFromFavicon(tile.url);
    if (faviconPreview) return faviconPreview;

    return this.generateFallback(tile.title);
  }
};
