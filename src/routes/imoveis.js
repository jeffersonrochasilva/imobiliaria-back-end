const app = require("../app");

app.get("/imoveis", (req, res) => {
  res.send("Lista de imóveis");
});
