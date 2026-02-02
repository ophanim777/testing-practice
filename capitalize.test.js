import capitalize from '../capitalize.js';

test('capitalizes the first character', () => {
  expect(capitalize('hello')).toBe('Hello');
});

test('works with already capitalized strings', () => {
  expect(capitalize('Hello')).toBe('Hello');
});
