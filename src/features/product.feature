@product
Feature: Product page

  Background:
    Given I am on the product page

  Scenario: Verify product details
    Then I should see the product name "Daybook - Printable Planner Set"
    And I should see the product price "$12"

  Scenario: Verify Add to Cart functionality
    Then the Add to Cart button should be displayed and enabled
    When I add the product to the cart
    And I open the cart
       Then the URL should be "/cart"
    And I should see the product in the cart