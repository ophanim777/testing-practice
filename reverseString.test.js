import reverseString from '../reverseString.js';

test('reverses a string', () => {
  expect(reverseString('hello')).toBe('olleh');
});

test('works with spaces and punctuation', () => {
  expect(reverseString('Hello, World!')).toBe('!dlroW ,olleH');
});
