@e2e
Feature: SauceDemo purchase flow
  As a registered SauceDemo user
  I want to buy products from the catalog
  So that I receive my order confirmation

  Background:
    Given Laura opens SauceDemo
    And she logs in with username "standard_user" and password "secret_sauce"

  Scenario Outline: Successful purchase of <product1> and <product2>
    When she adds the following products to the cart:
      | product    |
      | <product1> |
      | <product2> |
    And she opens the cart
    Then she should see the selected products in the cart
    When she checks out with the following information:
      | firstName  | <firstName>  |
      | lastName   | <lastName>   |
      | postalCode | <postalCode> |
    Then she should see the selected products in the order overview
    And the order total should be the subtotal plus tax
    When she finishes the purchase
    Then she should see the message "THANK YOU FOR YOUR ORDER"

    Examples:
      | product1                | product2                 | firstName  | lastName | postalCode |
      | Sauce Labs Backpack     | Sauce Labs Bike Light    | Eliana     | Torres   | 110111     |
      | Sauce Labs Bolt T-Shirt | Sauce Labs Fleece Jacket | Jimana     | Torres   | 050021     |