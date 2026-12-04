@shop
Feature: Shop page

  Background:
    Given I am on the shop page

  Scenario: Verify products are displayed
    Then I should see at least 1 product
    And the first product should be displayed

    Scenario: Verify search functionality
    When I search for "Daybook"
    Then I should see the Daybook product
    And I should not see the Fieldwork product


  