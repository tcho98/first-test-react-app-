// cypress/support/component.js
import { mount } from "cypress/react"; // avec Cypress 10+ / 15

// Expose une commande globale cy.mount(<Component />)
// eslint-disable-next-line no-undef
Cypress.Commands.add("mount", mount);

// (facultatif) éviter certains lint errors
export {};
