const { test, expect } = require('../../src/fixtures/test');
const { Api, contactData, userData } = require('../../src/api/client');

async function created(api, extra) {
  const res = await api.add(contactData(extra));
  expect(res.status()).toBe(201);
  return res.json();
}

test('API-01 login returns user and token', async ({ request, tempUser }) => {
  const res = await new Api(request).login(tempUser.email, tempUser.password);
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.token).toBeTruthy();
  expect(body.user.email).toBe(tempUser.email);
});

test('API-01 wrong password gives 401', async ({ request, tempUser }) => {
  expect((await new Api(request).login(tempUser.email, 'wrong-password-1')).status()).toBe(401);
});

test('NFR-05 login response has no password', async ({ request, tempUser }) => {
  const res = await new Api(request).login(tempUser.email, tempUser.password);
  expect((await res.json()).user.password).toBeUndefined();
});

test('API-02 logout makes the token invalid', async ({ tempUser }) => {
  expect((await tempUser.api.logout()).status()).toBe(200);
  expect((await tempUser.api.list()).status()).toBe(401);
});

test('API-03 add contact returns id and owner', async ({ api }) => {
  const body = await created(api);
  expect(body._id).toBeTruthy();
  expect(body.owner).toBeTruthy();
});

for (const field of ['firstName', 'lastName']) {
  test(`API-03 add without ${field} gives 400`, async ({ api }) => {
    expect((await api.add(contactData({ [field]: '' }))).status()).toBe(400);
  });
}

test('API-03 invalid birthdate gives 400', async ({ api }) => {
  expect((await api.add(contactData({ birthdate: 'abc' }))).status()).toBe(400);
});

test('API-04 list contains the new contact', async ({ api }) => {
  const c = await created(api);
  const res = await api.list();
  expect(res.status()).toBe(200);
  expect((await res.json()).map(x => x._id)).toContain(c._id);
});

test('API-05 get one contact', async ({ api }) => {
  const c = await created(api);
  const res = await api.get(c._id);
  expect(res.status()).toBe(200);
  expect((await res.json()).lastName).toBe(c.lastName);
});

test('API-06 delete user', async ({ tempUser }) => {
  expect((await tempUser.api.deleteMe()).status()).toBe(200);
  expect((await tempUser.api.list()).status()).toBe(401);
});

test('API-07 create user', async ({ request }) => {
  const res = await new Api(request).register(userData());
  expect(res.status()).toBe(201);
  await new Api(request, (await res.json()).token).deleteMe();
});

test('API-08 PUT replaces a contact', async ({ api }) => {
  const c = await created(api);
  const res = await api.put(c._id, contactData({ city: 'Sylhet' }));
  expect(res.status()).toBe(200);
  expect((await res.json()).city).toBe('Sylhet');
});

test('API-09 PATCH changes only the sent field', async ({ api }) => {
  const c = await created(api);
  const res = await api.patch(c._id, { firstName: 'Changed' });
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.firstName).toBe('Changed');
  expect(body.lastName).toBe(c.lastName);
});

test('API-10 delete contact', async ({ api }) => {
  const c = await created(api);
  expect((await api.remove(c._id)).status()).toBe(200);
  expect((await api.get(c._id)).status()).toBe(404);
});

for (const [method, call] of [
  ['list', a => a.list()], ['add', a => a.add(contactData())], ['logout', a => a.logout()], ['delete user', a => a.deleteMe()],
]) {
  test(`NFR-06 ${method} without token gives 401`, async ({ request }) => {
    expect((await call(new Api(request))).status()).toBe(401);
  });
}

test('FR-VIEW-02 another user cannot see or read my contact', async ({ api, tempUser }) => {
  const c = await created(api);
  const theirs = await (await tempUser.api.list()).json();
  expect(theirs.map(x => x._id)).not.toContain(c._id);
  expect((await tempUser.api.get(c._id)).status()).toBe(404);
});
