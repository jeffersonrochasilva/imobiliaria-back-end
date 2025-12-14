const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API Imobiliária",
      version: "1.0.0",
      description: "API para cadastro de imóveis e agendamento de visitas",
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Servidor local",
      },
    ],
  },
  apis: ["./src/routes/*.js"], // onde ficam os comentários
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
