/* global cy */
// About.test.js
describe("AboutPage", () => {
  it("Renders correctly", () => {
    // eslint-disable-next-line no-undef
    cy.visit("http://localhost:3000");
    // eslint-disable-next-line no-undef
    cy.contains("I'm the about page!");
  });

  it("switch btn toggles text", () => {
    cy.contains("It's on!");
    cy.get(".switchBtn").click();
    cy.contains("It's rolling!");
    cy.get(".switchBtn").click();
    cy.contains("It's on!");
  });

  it("Input works correctly", () => {
    // eslint-disable-next-line no-undef
    cy.get(".testInput").type("Testing the test");
    cy.get(".printInputBtn").click();
    cy.contains("Testing the test");

    cy.get(".printInputBtn").click();
    cy.contains("Testing the test").should("not.exist");
  });
});
