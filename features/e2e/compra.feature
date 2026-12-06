@e2e
Feature: SauceDemo purchase flow
  As a registered SauceDemo user
  I want to buy products from the catalog
  So that I receive my order confirmation

  Background:
    Given the user opens SauceDemo
    And logs in with username "standard_user" and password "secret_sauce"
    Then the product catalog is displayed

  Scenario Outline: Successful purchase of two products: <product1> and <product2>
    When the user adds the following products to the cart:
      | product    |
      | <product1> |
      | <product2> |
    And opens the cart
    Then the cart contains exactly the products:
      | product    |
      | <product1> |
      | <product2> |
    When the user proceeds to checkout with the data:
      | firstName   | lastName   | postalCode   |
      | <firstName> | <lastName> | <postalCode> |
    Then the order overview shows the products:
      | product    |
      | <product1> |
      | <product2> |
    And the order total is the subtotal plus tax
    When the user finishes the purchase
    Then the message "THANK YOU FOR YOUR ORDER" is displayed

    # The first example is the case requested in the test
    Examples:
      | product1                | product2                          | firstName | lastName | postalCode |
      | Sauce Labs Backpack     | Sauce Labs Bike Light             | Laura     | Gómez    | 110111     |
      | Sauce Labs Bolt T-Shirt | Sauce Labs Fleece Jacket          | Carlos    | Ruiz     | 050021     |
      | Sauce Labs Onesie       | Test.allTheThings() T-Shirt (Red) | Ana       | Torres   | 760001     |
