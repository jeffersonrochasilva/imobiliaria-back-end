const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagge");

const app = express();

app.use(express.json());
//rota da docuementação
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/", (req, res) => {
  res.send("Hello from Express! Testando o nodemon");
});

app.get("/teste", (req, res) => {
  res.send("testando mais uma rota de node.js");
});

module.exports = app;
