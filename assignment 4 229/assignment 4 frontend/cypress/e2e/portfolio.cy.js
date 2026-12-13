describe("COMP229 Assignment 4 - Portfolio E2E Tests", () => {
  const baseUrl = "http://localhost:5173";
  const testEmail = `brad.test.${Date.now()}@live.ca`;
  const testPassword = "Password123!";

  it("1. Sign Up a new user", () => {
    cy.visit(baseUrl);
    cy.contains("Sign Up").click();
    cy.get('input[name="firstname"]').type("Bradley");
    cy.get('input[name="lastname"]').type("Thomas");
    cy.get('input[name="email"]').type(testEmail);
    cy.get('input[name="password"]').type(testPassword);
    cy.contains("Create Account").click();
    cy.contains("Sign In").should("be.visible");
  });

  it("2. Sign In with the created user", () => {
    cy.visit(baseUrl);
    cy.contains("Sign In").click();
    cy.get('input[name="email"]').type(testEmail);
    cy.get('input[name="password"]').type(testPassword);
    cy.get('button[type="submit"]').click();
    cy.contains("Admin Dashboard").should("be.visible");
  });

  it("3. Add one project", () => {
    cy.visit(baseUrl);
    cy.contains("Sign In").click();
    cy.get('input[name="email"]').type(testEmail);
    cy.get('input[name="password"]').type(testPassword);
    cy.get('button[type="submit"]').click();

    cy.get('input[name="title"]').type("Ascension RPG");
    cy.get('input[name="completion"]').type("2026-12-12");
    cy.get('input[name="description"]').type("Full 3D game built in C# and Unity.");
    cy.contains("Add Project").click();
    cy.contains("Ascension RPG").should("be.visible");
  });

  it("4. Edit one project", () => {
    cy.visit(baseUrl);
    cy.contains("Sign In").click();
    cy.get('input[name="email"]').type(testEmail);
    cy.get('input[name="password"]').type(testPassword);
    cy.get('button[type="submit"]').click();

    cy.contains("Edit").first().click();
    cy.get('input[name="title"]').clear().type("Ascension RPG - Updated");
    cy.contains("Update Project").click();
    cy.contains("Ascension RPG - Updated").should("be.visible");
  });

  it("5. Sign out", () => {
    cy.visit(baseUrl);
    cy.contains("Sign In").click();
    cy.get('input[name="email"]').type(testEmail);
    cy.get('input[name="password"]').type(testPassword);
    cy.get('button[type="submit"]').click();

    cy.contains("Sign Out").click();
    cy.contains("Welcome to My Portfolio").should("be.visible");
  });
});
