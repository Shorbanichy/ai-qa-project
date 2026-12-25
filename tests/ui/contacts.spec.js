const { test, expect } = require('../../src/fixtures/test');
const { contactData } = require('../../src/api/client');
const { ContactListPage, ContactForm, DetailsPage } = require('../../src/pages');

async function createAndOpen(page, api) {
  const contact = contactData();
  expect((await api.add(contact)).status()).toBe(201);
  const list = new ContactListPage(page);
  await list.goto();
  await list.row(contact.lastName).click();
  const details = new DetailsPage(page);
  await expect(details.body).toContainText(contact.lastName);
  return { contact, list, details };
}

test('FR-ADD-01 form opens @P1', async ({ page }) => {
  const list = new ContactListPage(page);
  await list.goto();
  await list.add.click();
  await expect(page).toHaveURL(/addContact/);
});

test('FR-ADD-02 contact can be added @P1', async ({ page, api }) => {
  const contact = contactData();
  const form = new ContactForm(page);
  await form.goto();
  await form.fill(contact);
  await form.submit.click();
  await expect(new ContactListPage(page).row(contact.lastName)).toBeVisible();
});

for (const [id, field] of [['FR-ADD-03', 'firstName'], ['FR-ADD-04', 'lastName']]) {
  test(`${id} ${field} is required @P1`, async ({ page, api }) => {
    const form = new ContactForm(page);
    await form.goto();
    await form.fill({ ...contactData(), [field]: '' });
    await form.submit.click();
    await expect(form.error).toContainText(field);
  });
}

test('FR-ADD-05 only the names are mandatory', async ({ page, api }) => {
  const { firstName, lastName } = contactData();
  const form = new ContactForm(page);
  await form.goto();
  await form.fill({ firstName, lastName });
  await form.submit.click();
  await expect(new ContactListPage(page).row(lastName)).toBeVisible();
});

for (const birthdate of ['abc', '1995-13-01']) {
  test(`FR-ADD-06 birthdate ${birthdate} is rejected`, async ({ page, api }) => {
    const form = new ContactForm(page);
    await form.goto();
    await form.fill(contactData({ birthdate }));
    await form.submit.click();
    await expect(form.error).toContainText('Birthdate is invalid');
  });
}

test('FR-ADD-08 invalid email is rejected', async ({ page, api }) => {
  const form = new ContactForm(page);
  await form.goto();
  await form.fill(contactData({ email: 'abc' }));
  await form.submit.click();
  await expect(form.error).not.toBeEmpty();
});

test('FR-ADD-09 adding can be cancelled', async ({ page }) => {
  const form = new ContactForm(page);
  await form.goto();
  page.on('dialog', d => d.accept());
  await form.cancel.click();
  await expect(page).toHaveURL(/contactList/);
});

test('FR-VIEW-01 table shows the columns @P1', async ({ page }) => {
  await new ContactListPage(page).goto();
  for (const name of ['Name', 'Birthdate', 'Email', 'Phone', 'Address', 'Country']) {
    await expect(page.getByRole('columnheader', { name, exact: true })).toBeVisible();
  }
});

test('FR-VIEW-03 and FR-ADD-07 details show saved values @P1', async ({ page, api }) => {
  const { contact, details } = await createAndOpen(page, api);
  for (const value of [contact.birthdate, contact.phone, contact.city, contact.country]) {
    await expect(details.body).toContainText(value);
  }
});

test('FR-VIEW-04 return to list', async ({ page, api }) => {
  const { details } = await createAndOpen(page, api);
  await details.back.click();
  await expect(page).toHaveURL(/contactList/);
});

test('FR-EDIT-01 contact can be edited @P1', async ({ page, api }) => {
  const { contact, details } = await createAndOpen(page, api);
  await details.edit.click();
  const form = new ContactForm(page);
  await expect(form.field('lastName')).toHaveValue(contact.lastName);
  await form.field('city').fill('Chattogram');
  await form.submit.click();
  await expect(details.body).toContainText('Chattogram');
});

test('FR-EDIT-02 edit keeps names required', async ({ page, api }) => {
  const { contact, details } = await createAndOpen(page, api);
  await details.edit.click();
  const form = new ContactForm(page);
  await expect(form.field('lastName')).toHaveValue(contact.lastName);
  await form.field('firstName').fill('');
  await form.submit.click();
  await expect(form.error).toContainText('firstName');
});

test('FR-EDIT-03 and FR-EDIT-04 confirmed delete removes the contact @P1', async ({ page, api }) => {
  const { contact, list, details } = await createAndOpen(page, api);
  let asked = false;
  page.once('dialog', d => { asked = true; return d.accept(); });
  await details.remove.click();
  await expect(list.add).toBeVisible();
  await expect(list.row(contact.lastName)).toHaveCount(0);
  expect(asked).toBe(true);
});

test('FR-EDIT-05 cancelled delete keeps the contact', async ({ page, api }) => {
  const { contact, list, details } = await createAndOpen(page, api);
  page.once('dialog', d => d.dismiss());
  await details.remove.click();
  await list.goto();
  await expect(list.row(contact.lastName)).toBeVisible();
});

test('E2E add, edit and delete a contact @P1', async ({ page, api }) => {
  const contact = contactData();
  const list = new ContactListPage(page);
  const form = new ContactForm(page);
  const details = new DetailsPage(page);
  await list.goto();
  await list.add.click();
  await form.fill(contact);
  await form.submit.click();
  await list.row(contact.lastName).click();
  await details.edit.click();
  await expect(form.field('lastName')).toHaveValue(contact.lastName);
  await form.field('phone').fill('8005550000');
  await form.submit.click();
  await expect(details.body).toContainText('8005550000');
  page.once('dialog', d => d.accept());
  await details.remove.click();
  await expect(list.add).toBeVisible();
  await expect(list.row(contact.lastName)).toHaveCount(0);
});
