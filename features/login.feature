Feature: Login Functionality

  Scenario: Successful login

    Given the user is on the login page
    When the user enters valid credentials
    And clicks the login button
    Then the inventory page should be displayed