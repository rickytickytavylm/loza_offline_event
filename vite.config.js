export default {
  build: { assetsInlineLimit: 1100000, modulePreload: false },
  plugins: [
    {
      name: "local-preview",
      enforce: "post",
      transformIndexHtml(html) {
        return html
          .replace('type="module" crossorigin', "defer")
          .replace('stylesheet" crossorigin', 'stylesheet"');
      },
    },
  ],
};
