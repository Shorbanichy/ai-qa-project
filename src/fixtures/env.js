function credentials() {
  const { TEST_EMAIL: email, TEST_PASSWORD: password } = process.env;
  if (!email || !password) throw new Error('Set TEST_EMAIL and TEST_PASSWORD in .env or GitHub Secrets');
  return { email, password };
}
module.exports = { credentials };
