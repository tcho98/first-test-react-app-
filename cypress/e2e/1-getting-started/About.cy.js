/* global cy */
// About.test.js
describe("aboutPage", () => {
  beforeEach(() => {
    // Si tu as défini baseUrl dans cypress.config, fais cy.visit('/about')
    cy.visit("/about");
  });

  it("Renders correctly", () => {
    cy.contains("I'm the about page!");
  });

  it("switch btn toggles text", () => {
    cy.contains("h2", "It's on!"); // état initial

    cy.get(".switchBtn").click();

    cy.contains("h2", "It's rolling!");

    cy.get(".switchBtn").click();
    cy.contains("h2", "It's on!");
  });

  it("Input works correctly", () => {
    cy.get(".testInput").type("Testing the test");
    cy.get(".printInputBtn").click();
    cy.contains("Testing the test");
    cy.get(".printInputBtn").click();
    cy.contains("Testing the test").should("not.exist");
  });
});
