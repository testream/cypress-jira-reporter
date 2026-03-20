// ─────────────────────────────────────────────────────────────────────────────
// Actions Tests
//
// These tests exercise form interactions on the Cypress kitchen sink actions
// page: typing, clearing, clicking, focusing, and submitting.
//
// See the "INTENTIONALLY FAILING" comment below for a test that is
// deliberately broken to demonstrate Testream failure inspection in Jira.
// ─────────────────────────────────────────────────────────────────────────────

describe('Actions', () => {
  beforeEach(() => {
    cy.visit('/commands/actions');
  });

  it('types text into the email input', () => {
    cy.get('.action-email')
      .type('tester@example.com')
      .should('have.value', 'tester@example.com');
  });

  it('focuses an input and gains the focus class', () => {
    cy.get('.action-focus')
      .focus()
      .should('have.class', 'focus');
  });

  it('blurs an input and gains the error class', () => {
    cy.get('.action-blur')
      .type('some text')
      .blur()
      .should('have.class', 'error');
  });

  it('clicks a button', () => {
    cy.get('.action-btn').first().click();
  });

  it('the actions page has form inputs and buttons', () => {
    // Verify the page has rendered its interactive elements before interacting
    cy.get('input').should('have.length.greaterThan', 0);
    cy.get('button').should('have.length.greaterThan', 0);
  });

  // ─────────────────────────────────────────────────────────────────────────
  // INTENTIONALLY FAILING TEST
  //
  // After calling .clear() the input value should be empty. This test
  // incorrectly asserts the original value is still present, simulating a
  // developer misunderstanding the behaviour. Testream will show the
  // expected vs actual diff plus the failure screenshot in Jira.
  // ─────────────────────────────────────────────────────────────────────────
  it('clears the email input', () => {
    cy.get('.action-email').type('user@example.com').clear();
    // BUG: after .clear() the value is '' — asserting it still has the typed value
    cy.get('.action-email').should('have.value', 'user@example.com');
  });
});
