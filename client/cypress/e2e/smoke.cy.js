/// <reference types="cypress" />

describe('Budget Buddy smoke', () => {
  it('logs in, adds expense, sees it listed', () => {
    // Mock login
    cy.intercept('POST', '/auth/login', { token: 'cypress-token' }).as('login');
    cy.intercept('GET', '/api/expenses', []).as('getExpensesEmpty');
    cy.visit('/login');
    cy.get('input[name="email"]').type('test@example.com');
    cy.get('input[name="password"]').type('password123');
    cy.contains('button', /login/i).click();
    cy.wait('@login');

    // After login redirect to dashboard; mock list and create
    cy.intercept('GET', '/api/expenses', { body: [] }).as('list1');
    cy.intercept('POST', '/api/expenses', (req) => {
      req.reply({ _id: '1', ...req.body });
    }).as('create');
    cy.intercept('GET', '/api/expenses', { body: [{ _id: '1', description: 'Coffee', amount: 3.5, category: 'Food', type: 'expense', date: new Date().toISOString() }] }).as('list2');

    cy.url().should('include', '/dashboard');
    cy.get('[data-cy="input-description"]').type('Coffee');
    cy.get('[data-cy="input-amount"]').type('3.5');
    cy.get('[data-cy="input-category"]').type('Food');
    cy.get('[data-cy="btn-add-expense"]').click();
    cy.wait('@create');

    cy.get('[data-cy="expenses-list"]').contains('Coffee');
  });

  it('shows real-time connection status', () => {
    cy.intercept('POST', '/auth/login', { token: 'cypress-token' }).as('login');
    cy.visit('/login');
    cy.get('input[name="email"]').type('test@example.com');
    cy.get('input[name="password"]').type('password123');
    cy.contains('button', /login/i).click();
    cy.wait('@login');

    cy.url().should('include', '/dashboard');
    // Should show live indicator when real-time is enabled
    cy.contains('🟢 Live').should('be.visible');
  });
});


