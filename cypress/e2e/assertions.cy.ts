// ─────────────────────────────────────────────────────────────────────────────
// Assertions Tests
//
// These tests demonstrate Cypress DOM assertions: visibility, text content,
// element existence, and attribute checks.
//
// See the "INTENTIONALLY FAILING" comment below for a test that is
// deliberately broken to demonstrate Testream failure inspection in Jira.
// ─────────────────────────────────────────────────────────────────────────────

describe('Assertions', () => {
  beforeEach(() => {
    cy.visit('/commands/assertions');
  });

  it('asserts the page heading is visible', () => {
    cy.get('h1').should('be.visible');
  });

  it('asserts the page URL contains assertions', () => {
    cy.url().should('include', '/commands/assertions');
  });

  it('asserts the assertion table exists', () => {
    cy.get('.assertion-table').should('exist');
  });

  it('asserts a table cell exists in the assertion table', () => {
    cy.get('.assertion-table tbody td').should('exist');
  });

  it('asserts the assertion table header is visible', () => {
    cy.get('.assertion-table thead').should('be.visible');
  });

  // ─────────────────────────────────────────────────────────────────────────
  // INTENTIONALLY FAILING TEST
  //
  // This test checks for a heading text that does not exist on the page.
  // The real heading says something different. This simulates a test
  // written against a stale copy of the UI. Testream will flag it in Jira
  // with the exact diff and a screenshot taken at failure time.
  // ─────────────────────────────────────────────────────────────────────────
  it('asserts the page heading text', () => {
    // BUG: wrong expected text — the real heading does not say this
    cy.get('h1').should('have.text', 'Wrong Page Heading');
  });
});
