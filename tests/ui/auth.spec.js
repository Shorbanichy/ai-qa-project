const { test, expect } = require('../../src/fixtures/test');
const { userData, contactData } = require('../../src/api/client');
const { LoginPage, SignUpPage, ContactListPage } = require('../../src/pages');

test.use({ storageState: { cookies: [], origins: [] } }); // start as a guest

test('FR-AUTH-01 Sign up button opens Add User @P1', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.signUp.click();
  await expect(page).toHaveURL(/addUser/);
});

test('FR-AUTH-02 new user can sign up @P1', async ({ page, request }) => {
  const user = userData();
  const signUp = new SignUpPage(page);
  await signUp.goto();
  await signUp.fill(user);
  await signUp.submit.click();
  await expect(page).toHaveURL(/contactList/);
  const { Api } = require('../../src/api/client');
  const res = await new Api(request).login(user.email, user.password);
  await new Api(request, (await res.json()).token).deleteMe();
});

test('FR-AUTH-03 used email is rejected @P1', async ({ page, tempUser }) => {
  const signUp = new SignUpPage(page);
  await signUp.goto();
  await signUp.fill(tempUser);
  await signUp.submit.click();
  await expect(signUp.error).toContainText('Email address is already in use');
});

for (const field of ['firstName', 'lastName', 'email', 'password']) {
  test(`FR-AUTH-04 sign-up without ${field} is rejected @P1`, async ({ page }) => {
    const signUp = new SignUpPage(page);
    await signUp.goto();
    await signUp.fill({ ...userData(), [field]: '' });
    await signUp.submit.click();
    await expect(signUp.error).not.toBeEmpty();
    await expect(page).toHaveURL(/addUser/);
  });
}

test('FR-AUTH-05 sign-up can be cancelled', async ({ page }) => {
  const signUp = new SignUpPage(page);
  await signUp.goto();
  await signUp.cancel.click();
  await expect(new LoginPage(page).signUp).toBeVisible();
});

test('FR-AUTH-06 password is masked', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await expect(login.password).toHaveAttribute('type', 'password');
});

test('FR-AUTH-07 registered user can log in @P1', async ({ page, tempUser }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(tempUser.email, tempUser.password);
  await expect(page).toHaveURL(/contactList/);
});

for (const [name, email] of [['wrong password', null], ['unknown email', 'nobody@example.com']]) {
  test(`FR-AUTH-08 ${name} is rejected @P1`, async ({ page, tempUser }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(email || tempUser.email, 'wrong-password-1');
    await expect(login.error).toHaveText('Incorrect username or password');
  });
}

test('FR-AUTH-09 and FR-AUTH-10 logout protects contacts @P1', async ({ page, tempUser }) => {
  const login = new LoginPage(page);
  const list = new ContactListPage(page);
  const contact = contactData();
  expect((await tempUser.api.add(contact)).status()).toBe(201);
  await login.goto();
  await login.login(tempUser.email, tempUser.password);
  await expect(list.row(contact.lastName)).toBeVisible();
  await list.logout.click();
  await expect(login.signUp).toBeVisible();
  await page.goto('/contactList', { waitUntil: 'networkidle' });
  await expect(list.row(contact.lastName)).toHaveCount(0);
});
