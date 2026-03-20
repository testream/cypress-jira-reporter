// ─────────────────────────────────────────────────────────────────────────────
// Navigation Tests
//
// These tests verify that the Cypress kitchen sink app loads correctly and
// navigation between pages works as expected.
//
// One test is deliberately broken to demonstrate how Testream surfaces E2E
// failures in Jira — including the screenshot captured at the moment of failure.
//
// Look for the "INTENTIONALLY FAILING" comment below.
// ─────────────────────────────────────────────────────────────────────────────

describe('Navigation', () => {
  it('loads the homepage', () => {
    cy.visit('/');
    cy.title().should('include', 'Cypress');
  });

  it('displays the main heading', () => {
    cy.visit('/');
    cy.get('h1').should('be.visible');
  });

  it('navigates to the actions page', () => {
    cy.visit('/commands/actions');
    cy.url().should('include', '/commands/actions');
  });

  it('navigates to the assertions page', () => {
    cy.visit('/commands/assertions');
    cy.url().should('include', '/commands/assertions');
  });

  it('navigates to the querying page', () => {
    cy.visit('/commands/querying');
    cy.url().should('include', '/commands/querying');
  });

  // ─────────────────────────────────────────────────────────────────────────
  // INTENTIONALLY FAILING TEST
  //
  // This test asserts the wrong page title to simulate a real regression.
  // In Testream you will see the exact diff, the full error message, and
  // a screenshot taken at the moment of failure — ready to attach to a Jira issue.
  // ─────────────────────────────────────────────────────────────────────────
  it('has the correct page title', () => {
    cy.visit('/');
    // BUG: wrong expected title — the real title is "Cypress.io: Kitchen Sink"
    cy.title().should('equal', 'Cypress Kitchen Sink');
  });
});
