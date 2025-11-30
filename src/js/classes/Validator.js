export default class Validator {
  constructor() {

  }

  validateUsername(username) {
    if (typeof username !== 'string') return false;

    if (!/^[a-zA-Z0-9_-]+$/.test(username)) return false;

    if (/^[0-9_-]/.test(username) || /[0-9_-]$/.test(username)) return false;

    if (/\d{4,}/.test(username)) return false;

    return true;
  }
}
