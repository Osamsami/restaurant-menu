// Run with node test-menu.js. Test form behavior without a browser dependency.
const assert = require('node:assert/strict');
let submit;
const form = { addEventListener: (_, fn) => { submit = fn; }, reset() {} };
const summary = { classList: { remove() {} }, textContent: '' };
const quantity = { value: '2', insertAdjacentElement(_, el) { this.error = el; } };
const fields = {
  'customer-name': { value: 'A & B <guest>' }, quantity,
  'order-summary': summary, 'menu-item': { selectedIndex: 0, options: [{ text: 'Soup' }] }
};
global.document = {
  addEventListener: (_, fn) => fn(), querySelector: () => form,
  getElementById: id => fields[id],
  createElement: () => ({ classList: { add() {} }, style: {} })
};
require('./script.js');
const event = { preventDefault() {} };
submit(event);
assert.ok(summary.textContent.includes('A & B <guest>'));
assert.ok(summary.textContent.includes('2 x Soup'));
assert.equal(summary.innerHTML, undefined);
for (const value of ['0', '1.5', '2abc', '', '9007199254740992']) {
  quantity.value = value;
  quantity.error = null;
  submit(event);
  assert.ok(quantity.error.textContent);
}
