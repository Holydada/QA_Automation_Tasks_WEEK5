
// This file is processed and loaded automatically before your test files.
// You can put global hooks here.
import './commands'
Cypress.on("uncaught:exception", (err, runnable) => {
  // Returning false prevents Cypress from failing the test on this error
  return false;
});