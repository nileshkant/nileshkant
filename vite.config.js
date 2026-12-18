// The retired city is only built in isolation for its original regression tests.
export default ({ mode }) => ({
  build:
    mode === "city-test"
      ? {
          outDir: "node_modules/.city-test",
          rollupOptions: { input: "city.html" },
        }
      : {},
  plugins: [
    {
      name: "retire-city",
      configureServer(server) {
        server.middlewares.use("/city.html", (_req, res) => {
          res.writeHead(302, { Location: "/" });
          res.end();
        });
      },
    },
  ],
});
