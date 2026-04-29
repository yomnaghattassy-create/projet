# ============================================================
# Feature: Assign Tuteur to Project — SCRUM-21
# Epic 3 – Attribution et Encadrement des Projets
# ============================================================

Feature: Assign Tuteur to Project
  As a coordinator
  I want to assign an available tuteur to a project
  So that every project has proper academic supervision

  Background:
    Given the database contains a project with id 1 and title "Gestion des PFE"
    And the database contains an available tuteur with id 2 named "Dr. Ben Ali"
    And I am authenticated as a coordinator with a valid JWT

  # ── Scenario 1: Happy Path ────────────────────────────────
  Scenario: Successfully assign an available tuteur to a project
    When I send a POST request to "/api/admin/assign-tuteur" with body:
      """
      { "projectId": 1, "tuteurId": 2 }
      """
    Then the response status should be 200
    And the response body should contain "successfully assigned"
    And the project with id 1 should have tuteurId equal to 2

  # ── Scenario 2: Tuteur not available ─────────────────────
  Scenario: Fail when tuteur is not available
    Given the tuteur with id 3 has availability set to false
    When I send a POST request to "/api/admin/assign-tuteur" with body:
      """
      { "projectId": 1, "tuteurId": 3 }
      """
    Then the response status should be 409
    And the response body should contain "not available"

  # ── Scenario 3: Project not found ────────────────────────
  Scenario: Fail when project does not exist
    When I send a POST request to "/api/admin/assign-tuteur" with body:
      """
      { "projectId": 9999, "tuteurId": 2 }
      """
    Then the response status should be 404
    And the response body should contain "not found"

  # ── Scenario 4: Unauthorized role ────────────────────────
  Scenario: Reject request from non-coordinator user
    Given I am authenticated as a "etudiant" with a valid JWT
    When I send a POST request to "/api/admin/assign-tuteur" with body:
      """
      { "projectId": 1, "tuteurId": 2 }
      """
    Then the response status should be 403
    And the response body should contain "Access denied"

  # ── Scenario 5: Missing fields ───────────────────────────
  Scenario: Fail when request body is incomplete
    When I send a POST request to "/api/admin/assign-tuteur" with body:
      """
      { "projectId": 1 }
      """
    Then the response status should be 400
    And the response body should contain "required"
