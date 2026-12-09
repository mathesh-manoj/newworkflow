// Generated from: features\login.feature
import { test } from "playwright-bdd";

test.describe('Login Functionlity', () => {

  test('login using page object model', { tag: ['@pom'] }, async ({ Given, When, Then, page }) => { 
    await Given('the user is on the login page', null, { page }); 
    await When('the user enter the username "standard_user"', null, { page }); 
    await When('the user enter the password "secret_sauce"', null, { page }); 
    await When('click the login button', null, { page }); 
    await Then('the inventory page shoube be display', null, { page }); 
  });

});

// == technical section ==

test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));
test.afterEach('AfterEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('after', { page }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":46,"tags":["@pom"],"steps":[{"pwStepLine":7,"gherkinStepLine":48,"keywordType":"Context","textWithKeyword":"Given the user is on the login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":49,"keywordType":"Action","textWithKeyword":"When the user enter the username \"standard_user\"","stepMatchArguments":[{"group":{"start":28,"value":"\"standard_user\"","children":[{"start":29,"value":"standard_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":50,"keywordType":"Action","textWithKeyword":"When the user enter the password \"secret_sauce\"","stepMatchArguments":[{"group":{"start":28,"value":"\"secret_sauce\"","children":[{"start":29,"value":"secret_sauce","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":10,"gherkinStepLine":51,"keywordType":"Action","textWithKeyword":"When click the login button","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":52,"keywordType":"Outcome","textWithKeyword":"Then the inventory page shoube be display","stepMatchArguments":[]}]},
]; // bdd-data-end