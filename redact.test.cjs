const {test} = require('node:test');
const assert = require('node:assert/strict');
const {redact, restore} = require('./redact.js');
test('email and token round trip', () => {
  const original = 'Email alice@example.com with ghp_abcdefghijklmnopqrstuvwxyz123456';
  const r = redact(original);
  assert.equal(r.counts.EMAIL, 1);
  assert.equal(r.counts.TOKEN, 1);
  assert.ok(!r.text.includes('alice@example.com'));
  assert.ok(!r.text.includes('ghp_'));
  assert.equal(restore(r.text, r.map), original);
});
test('private key and overlapping email', () => {
  const key = '-----BEGIN PRIVATE KEY-----\na@example.com\n-----END PRIVATE KEY-----';
  const r = redact(key);
  assert.equal(r.counts.PRIVATE_KEY, 1);
  assert.equal(r.counts.EMAIL, undefined);
  assert.equal(restore(r.text, r.map), key);
});
test('international phone', () => {
  const r = redact('Call +44 7700 900123 now');
  assert.equal(r.counts.PHONE, 1);
  assert.equal(restore(r.text, r.map), 'Call +44 7700 900123 now');
});
test('placeholder collision', () => {
  const input = '[PS_REDACTED_EMAIL_1] a@example.com';
  const r = redact(input);
  assert.equal(restore(r.text,r.map), input);
});
test('ordinary text and unknown placeholder are unchanged', () => {
  assert.equal(redact('hello 123').text, 'hello 123');
  assert.equal(restore('[PS_REDACTED_EMAIL_9]', {}), '[PS_REDACTED_EMAIL_9]');
});
