class LoginPage {
  constructor(page) {
    this.page = page;
    this.email = page.getByPlaceholder('Email');
    this.password = page.getByPlaceholder('Password');
    this.submit = page.getByRole('button', { name: 'Submit' });
    this.signUp = page.getByRole('button', { name: 'Sign up' });
    this.error = page.locator('#error');
  }
  goto() { return this.page.goto('/'); }
  async login(email, password) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submit.click();
  }
}

class SignUpPage {
  constructor(page) {
    this.page = page;
    this.submit = page.getByRole('button', { name: 'Submit' });
    this.cancel = page.getByRole('button', { name: 'Cancel' });
    this.error = page.locator('#error');
    this.password = page.locator('#password');
  }
  goto() { return this.page.goto('/addUser'); }
  async fill(u) {
    for (const key of ['firstName', 'lastName', 'email', 'password']) {
      await this.page.locator(`#${key}`).fill(u[key] || '');
    }
  }
}

class ContactListPage {
  constructor(page) {
    this.page = page;
    this.add = page.getByRole('button', { name: 'Add a New Contact' });
    this.logout = page.getByRole('button', { name: 'Logout' });
  }
  goto() { return this.page.goto('/contactList'); }
  row(text) { return this.page.getByRole('row').filter({ hasText: text }); }
}

class ContactForm {
  constructor(page) {
    this.page = page;
    this.submit = page.getByRole('button', { name: 'Submit' });
    this.cancel = page.getByRole('button', { name: 'Cancel' });
    this.error = page.locator('#error');
  }
  field(name) { return this.page.locator(`#${name}`); }
  goto() { return this.page.goto('/addContact'); }
  async fill(data) {
    for (const [key, value] of Object.entries(data)) await this.field(key).fill(value);
  }
}

class DetailsPage {
  constructor(page) {
    this.page = page;
    this.edit = page.getByRole('button', { name: 'Edit Contact' });
    this.remove = page.getByRole('button', { name: 'Delete Contact' });
    this.back = page.getByRole('button', { name: 'Return to Contact List' });
    this.body = page.locator('body');
  }
}
module.exports = { LoginPage, SignUpPage, ContactListPage, ContactForm, DetailsPage };
