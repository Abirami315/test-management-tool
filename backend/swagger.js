const swaggerJSDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Login App API",
      version: "1.0.0",
      description: "Login, Signup, Projects & Test Cases APIs",
    },
    servers: [
      {
        url: "http://localhost:5000",
      },
    ],
  },

  apis: ["./server.js"],
};

const swaggerSpec = swaggerJSDoc(options);
module.exports = swaggerSpec;
