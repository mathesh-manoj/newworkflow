Feature: Login Functionlity
    
    @smoke
    Scenario:successfull Login

        Given the user is on the login page
        When the user is enter the valid credentials
        Then click the login button 
        Then the inventory page should be display
    
    @smoke
    Scenario:login with invalid credentials

        Given the user is on the login page
        When the user is enter the invalid credentials
        Then click the login button 
        Then the login error messge should be shown
    
    @slake
    Scenario Outline: Login with different credentials

         Given the user is on the login page
         When a user enter "<username>" and "<password>"
         Then click the login button
         Then the login result shoube be "<result>"

         Examples:
                | username         | password      | result|
                | standard_user    | secret_sauce  | sucess|
                | standard_user    | manoij        | failure|
                | locked_out_user  | secret_sauce | sucess|     
                | problem_user     | secret_sauce | sucess| 
                | visual_user      | secret_sauce | sucess| 
    
    @regression
    Scenario: login using data table

        Given the user is on the login page
        When the user enter the following credetnials 
          | username      | password |
          | standard_user | secret_sauce|
        When click the login button
        Then the inventory page shoube be display

    @pom
    Scenario: login using page object model 
        
        Given the user is on the login page 
        When the user enter the username "standard_user"
        When the user enter the password "secret_sauce"
        When click the login button
        Then the inventory page shoube be display



