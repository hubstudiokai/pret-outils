import assert from 'node:assert/strict';
import { test } from 'node:test';

import { amount } from '../src/format.js';

test('an amount has two decimals, a comma and a no-break space', () => {
  assert.equal(amount(1250), '12,50\u00a0€');
  assert.equal(amount(5000), '50,00\u00a0€');
});
