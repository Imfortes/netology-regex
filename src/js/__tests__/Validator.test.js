import Validator from '../classes/Validator';

const validator = new Validator();

describe('Validator.validateUsername', () => {
  test('should return false for non-string input', () => {
    expect(validator.validateUsername(123)).toBe(false);
    expect(validator.validateUsername(null)).toBe(false);
    expect(validator.validateUsername(undefined)).toBe(false);
  });

  test('should return false if contains invalid characters', () => {
    expect(validator.validateUsername('user@name')).toBe(false);
    expect(validator.validateUsername('user.name')).toBe(false);
    expect(validator.validateUsername('user$name')).toBe(false);
  });

  test('should return false if starts with digit, dash or underscore', () => {
    expect(validator.validateUsername('1user')).toBe(false);
    expect(validator.validateUsername('-user')).toBe(false);
    expect(validator.validateUsername('_user')).toBe(false);
  });

  test('should return false if ends with digit, dash or underscore', () => {
    expect(validator.validateUsername('user1')).toBe(false);
    expect(validator.validateUsername('user-')).toBe(false);
    expect(validator.validateUsername('user_')).toBe(false);
  });

  test('should return false if contains 4 or more consecutive digits', () => {
    expect(validator.validateUsername('user1234name')).toBe(false);
    expect(validator.validateUsername('u1234')).toBe(false);
  });

  test('should return true for valid usernames', () => {
    expect(validator.validateUsername('user_123a')).toBe(true);
    expect(validator.validateUsername('User-Name')).toBe(true);
    expect(validator.validateUsername('a1b2c3d')).toBe(true);
    expect(validator.validateUsername('hello-world')).toBe(true);
    expect(validator.validateUsername('user12a')).toBe(true);
    expect(validator.validateUsername('')).toBe(false);
  });
})


