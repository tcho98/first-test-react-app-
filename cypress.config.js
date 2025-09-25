// cypress.config.js
const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000", // <--- ajoute ça
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
