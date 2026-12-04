@home
Feature: Home page
  Background:
    Given I am on the home page

  Scenario: Verify homepage title
    Then the page title should contain "Vellum"

  Scenario Outline: Verify navigation links work correctly
    When I click the "<path>" navigation link
    Then the URL should be "<path>"

    Examples:
      | path        |
      | /shop       |
      | /categories |
      | /creators   |
      | /           |


        