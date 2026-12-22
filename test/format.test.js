import assert from 'node:assert/strict';
import { test } from 'node:test';

import { amount, date } from '../src/format.js';

test('an amount has two decimals, a comma and a no-break space', () => {
  assert.equal(amount(1250), '12,50\u00a0€');
  assert.equal(amount(5000), '50,00\u00a0€');
});

test('a date is written in French', () => {
  assert.equal(date('2027-01-16'), 'samedi 16 janvier 2027');
  assert.equal(date('2027-01-01'), 'vendredi 1er janvier 2027');
});
