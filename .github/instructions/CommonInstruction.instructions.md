---
applyTo: '**'
---
.env file will be already created in the root directory of the project with the necessary environment variables.
.env file will be hidden in the file explorer by default.
So every time assume .env file is present in the root directory of the project.

Understand the Goal: Create a reliable Playwright test using the provided Test Steps and Test Actions.

Translate "Expected Results" into expect statements:

For each "Expected Result" in the Test Steps, add a Playwright await expect(...) assertion.

Example: "Products page should open" becomes await expect(page.locator('.title')).toHaveText('Products');

Example: "Your Cart page should open" becomes await expect(page.locator('.title')).toHaveText('Your Cart');

Prioritize expect for waiting:

Do not use page.waitForTimeout(milliseconds) or other hardcoded waits.

Use assertions like toBeVisible(), toHaveText(), and toHaveURL() to automatically wait for the correct state before proceeding.

Add a Global Timeout:

Set a default timeout for the page context to handle slower environments.

Add this line at the beginning of the test: page.setDefaultTimeout(15000); (or a similar value).

Use Robust Locators:

Prefer [data-test=...] attributes, as they are stable for automation.

Use page.getByText(...) for content verification.