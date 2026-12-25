const { randomUUID } = require('crypto');

const uid = () => randomUUID().replace(/-/g, '').slice(0, 8);
const contactData = (extra = {}) => ({
  firstName: 'Auto', lastName: `T${uid()}`, birthdate: '1995-05-10',
  email: 'auto@example.com', phone: '8005551234', city: 'Dhaka', country: 'Bangladesh', ...extra,
});
const userData = () => ({ firstName: 'Temp', lastName: 'User', email: `qa.${uid()}@example.com`, password: `Pw!${uid()}` });

class Api {
  constructor(request, token) { this.request = request; this.token = token; }
  opts(data) {
    return { data, headers: this.token ? { Authorization: `Bearer ${this.token}` } : {} };
  }
  register(user) { return this.request.post('/users', this.opts(user)); }
  login(email, password) { return this.request.post('/users/login', this.opts({ email, password })); }
  logout() { return this.request.post('/users/logout', this.opts()); }
  deleteMe() { return this.request.delete('/users/me', this.opts()); }
  add(contact) { return this.request.post('/contacts', this.opts(contact)); }
  list() { return this.request.get('/contacts', this.opts()); }
  get(id) { return this.request.get(`/contacts/${id}`, this.opts()); }
  put(id, data) { return this.request.put(`/contacts/${id}`, this.opts(data)); }
  patch(id, data) { return this.request.patch(`/contacts/${id}`, this.opts(data)); }
  remove(id) { return this.request.delete(`/contacts/${id}`, this.opts()); }
}
module.exports = { Api, contactData, userData, uid };
