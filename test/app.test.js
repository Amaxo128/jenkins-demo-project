const { add } = require('../src/app');

test('add sums two numbers correctly', () => {
  expect(add(2, 3)).toBe(5);
});

test('add handles negative numbers', () => {
  expect(add(-1, 1)).toBe(0);
});
