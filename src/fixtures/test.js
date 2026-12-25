const base = require('@playwright/test');
const { Api, userData } = require('../api/client');
const { credentials } = require('./env');

exports.expect = base.expect;
exports.test = base.test.extend({
  // API client for our test account. Every contact it creates is removed afterwards.
  api: async ({ request }, use) => {
    const { email, password } = credentials();
    const res = await new Api(request).login(email, password);
    base.expect(res.status(), 'login of the test account').toBe(200);
    const api = new Api(request, (await res.json()).token);
    const before = new Set((await (await api.list()).json()).map(c => c._id));
    await use(api);
    for (const c of await (await api.list()).json()) if (!before.has(c._id)) await api.remove(c._id);
  },
  // A throwaway user, deleted afterwards.
  tempUser: async ({ playwright, baseURL }, use) => {
    const ctx = await playwright.request.newContext({ baseURL });
    const data = userData();
    const res = await new Api(ctx).register(data);
    base.expect(res.status(), 'create temporary user').toBe(201);
    const api = new Api(ctx, (await res.json()).token);
    await use({ ...data, api });
    const login = await new Api(ctx).login(data.email, data.password);
    if (login.ok()) await new Api(ctx, (await login.json()).token).deleteMe();
    await ctx.dispose();
  },
});
