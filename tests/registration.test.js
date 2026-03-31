/**
 * Tests for RegistrationHandler module
 */

import { RegistrationHandler } from '../src/js/modules/registration.js';
import { Utils } from '../src/js/modules/utils.js';

// ─── DOM fixture ─────────────────────────────────────────────────────────────

function buildDOM() {
  document.body.innerHTML = `
    <form id="registration-form" novalidate>
      <div class="form__group">
        <label for="reg-username">Username</label>
        <input id="reg-username" type="text" data-field="username" />
      </div>
      <div class="form__group">
        <label for="reg-email">Email</label>
        <input id="reg-email" type="email" data-field="email" />
      </div>
      <div class="form__group">
        <label for="reg-password">Password</label>
        <div class="form__input-wrapper">
          <input id="reg-password" type="password" data-field="password" />
          <button type="button" class="form__toggle-password" data-target="reg-password" aria-label="Show password"></button>
        </div>
      </div>
      <div class="form__group">
        <label for="reg-confirm-password">Confirm password</label>
        <div class="form__input-wrapper">
          <input id="reg-confirm-password" type="password" data-field="confirmPassword" />
          <button type="button" class="form__toggle-password" data-target="reg-confirm-password" aria-label="Show confirm password"></button>
        </div>
      </div>
      <button type="submit" id="registration-submit" disabled>Create Account</button>
    </form>
    <div id="registered-users-list"></div>
  `;
}

function setValue(id, value) {
  const el = document.getElementById(id);
  el.value = value;
  el.dispatchEvent(new Event('input', { bubbles: true }));
}

function fillForm({ username = '', email = '', password = '', confirmPassword = '' } = {}) {
  setValue('reg-username', username);
  setValue('reg-email', email);
  setValue('reg-password', password);
  setValue('reg-confirm-password', confirmPassword);
}

function seedUsers(users) {
  localStorage.setItem('registered_users', JSON.stringify(users));
}

// ─── Setup / teardown ─────────────────────────────────────────────────────────

beforeEach(() => {
  jest.useFakeTimers();
  buildDOM();
  // localStorage is cleared and spied on in setup.js
});

afterEach(() => {
  jest.useRealTimers();
  document.body.innerHTML = '';
});

// ─── Tests ────────────────────────────────────────────────────────────────────

describe('RegistrationHandler', () => {
  describe('initialisation', () => {
    test('instantiates without throwing when form is present', () => {
      expect(() => new RegistrationHandler()).not.toThrow();
    });

    test('does not throw when registration form is absent', () => {
      document.body.innerHTML = '<div></div>';
      expect(() => new RegistrationHandler()).not.toThrow();
    });

    test('submit button is disabled on init', () => {
      new RegistrationHandler();
      expect(document.getElementById('registration-submit').disabled).toBe(true);
    });

    test('renders the user list on init', () => {
      seedUsers([
        { id: 'user-1', username: 'alice', email: 'alice@test.com', password: 'x', createdAt: new Date().toISOString() }
      ]);
      new RegistrationHandler();
      expect(document.getElementById('registered-users-list').querySelector('.registration__user-list')).not.toBeNull();
    });
  });

  describe('field validation — username', () => {
    test('submit stays disabled when username is empty', () => {
      new RegistrationHandler();
      setValue('reg-username', '');
      expect(document.getElementById('registration-submit').disabled).toBe(true);
    });

    test('shows error when username is too short', () => {
      new RegistrationHandler();
      setValue('reg-username', 'ab');
      const group = document.getElementById('reg-username').closest('.form__group');
      expect(group.querySelector('.form__error')).not.toBeNull();
      expect(group.querySelector('.form__error').textContent).toMatch(/at least 3/i);
    });

    test('shows error when username is too long', () => {
      new RegistrationHandler();
      setValue('reg-username', 'a'.repeat(21));
      const group = document.getElementById('reg-username').closest('.form__group');
      expect(group.querySelector('.form__error').textContent).toMatch(/at most 20/i);
    });

    test('shows error for invalid characters', () => {
      new RegistrationHandler();
      setValue('reg-username', 'john doe!');
      const group = document.getElementById('reg-username').closest('.form__group');
      expect(group.querySelector('.form__error').textContent).toMatch(/letters, numbers/i);
    });

    test('clears error for valid username', () => {
      new RegistrationHandler();
      setValue('reg-username', 'ab');
      setValue('reg-username', 'john_doe');
      const group = document.getElementById('reg-username').closest('.form__group');
      expect(group.querySelector('.form__error')).toBeNull();
      expect(document.getElementById('reg-username').classList.contains('form__input--valid')).toBe(true);
    });
  });

  describe('field validation — email', () => {
    test('shows error for invalid email', () => {
      new RegistrationHandler();
      setValue('reg-email', 'not-an-email');
      const group = document.getElementById('reg-email').closest('.form__group');
      expect(group.querySelector('.form__error').textContent).toMatch(/valid email/i);
    });

    test('accepts valid email', () => {
      new RegistrationHandler();
      setValue('reg-email', 'user@example.com');
      const group = document.getElementById('reg-email').closest('.form__group');
      expect(group.querySelector('.form__error')).toBeNull();
    });
  });

  describe('field validation — password', () => {
    test('shows error when password is too short', () => {
      new RegistrationHandler();
      setValue('reg-password', 'abc1');
      const group = document.getElementById('reg-password').closest('.form__group');
      expect(group.querySelector('.form__error').textContent).toMatch(/at least 8/i);
    });

    test('shows error when password has no letter', () => {
      new RegistrationHandler();
      setValue('reg-password', '12345678');
      const group = document.getElementById('reg-password').closest('.form__group');
      expect(group.querySelector('.form__error').textContent).toMatch(/letter/i);
    });

    test('shows error when password has no number', () => {
      new RegistrationHandler();
      setValue('reg-password', 'abcdefgh');
      const group = document.getElementById('reg-password').closest('.form__group');
      expect(group.querySelector('.form__error').textContent).toMatch(/number/i);
    });

    test('accepts valid password', () => {
      new RegistrationHandler();
      setValue('reg-password', 'Secure99');
      const group = document.getElementById('reg-password').closest('.form__group');
      expect(group.querySelector('.form__error')).toBeNull();
    });
  });

  describe('field validation — confirmPassword', () => {
    test('shows error when passwords do not match', () => {
      new RegistrationHandler();
      setValue('reg-password', 'Secure99');
      setValue('reg-confirm-password', 'Different1');
      const group = document.getElementById('reg-confirm-password').closest('.form__group');
      expect(group.querySelector('.form__error').textContent).toMatch(/do not match/i);
    });

    test('clears error when passwords match', () => {
      new RegistrationHandler();
      setValue('reg-password', 'Secure99');
      setValue('reg-confirm-password', 'Secure99');
      const group = document.getElementById('reg-confirm-password').closest('.form__group');
      expect(group.querySelector('.form__error')).toBeNull();
    });

    test('re-validates confirmPassword when password changes', () => {
      new RegistrationHandler();
      setValue('reg-password', 'Secure99');
      setValue('reg-confirm-password', 'Secure99');
      // Now change password — confirm should become invalid
      setValue('reg-password', 'Changed1');
      const group = document.getElementById('reg-confirm-password').closest('.form__group');
      expect(group.querySelector('.form__error')).not.toBeNull();
    });
  });

  describe('submit button state', () => {
    test('remains disabled while any field is invalid', () => {
      new RegistrationHandler();
      setValue('reg-username', 'john_doe');
      setValue('reg-email', 'john@example.com');
      setValue('reg-password', 'Secure99');
      // confirmPassword still empty
      expect(document.getElementById('registration-submit').disabled).toBe(true);
    });

    test('enables when all fields are valid', () => {
      new RegistrationHandler();
      setValue('reg-username', 'john_doe');
      setValue('reg-email', 'john@example.com');
      setValue('reg-password', 'Secure99');
      setValue('reg-confirm-password', 'Secure99');
      expect(document.getElementById('registration-submit').disabled).toBe(false);
    });
  });

  describe('form submission', () => {
    function validFill() {
      fillForm({
        username: 'john_doe',
        email: 'john@example.com',
        password: 'Secure99',
        confirmPassword: 'Secure99',
      });
    }

    async function submitAndFlush() {
      document.getElementById('registration-form').dispatchEvent(new Event('submit', { bubbles: true }));
      jest.advanceTimersByTime(800);
      await Promise.resolve();
      await Promise.resolve(); // flush microtask queue twice
    }

    test('saves user to localStorage on valid submission', async () => {
      new RegistrationHandler();
      validFill();
      await submitAndFlush();

      expect(localStorage.setItem).toHaveBeenCalledWith(
        'registered_users',
        expect.stringContaining('john_doe')
      );
    });

    test('saved user object has expected shape', async () => {
      new RegistrationHandler();
      validFill();
      await submitAndFlush();

      const raw = localStorage.getItem('registered_users');
      const users = JSON.parse(raw);
      expect(users).toHaveLength(1);
      const user = users[0];
      expect(user).toHaveProperty('id');
      expect(user).toHaveProperty('username', 'john_doe');
      expect(user).toHaveProperty('email', 'john@example.com');
      expect(user).toHaveProperty('password');
      expect(user.password).not.toBe('Secure99'); // must be encoded
      expect(user).toHaveProperty('createdAt');
    });

    test('shows success message after registration', async () => {
      new RegistrationHandler();
      validFill();
      await submitAndFlush();

      const msg = document.querySelector('.form__message--success');
      expect(msg).not.toBeNull();
      expect(msg.textContent).toMatch(/john_doe/);
    });

    test('resets the form after successful registration', async () => {
      new RegistrationHandler();
      validFill();
      await submitAndFlush();

      expect(document.getElementById('reg-username').value).toBe('');
      expect(document.getElementById('reg-email').value).toBe('');
      expect(document.getElementById('reg-password').value).toBe('');
      expect(document.getElementById('reg-confirm-password').value).toBe('');
    });

    test('prevents duplicate email registration', async () => {
      seedUsers([
        { id: 'user-1', username: 'existing', email: 'john@example.com', password: 'x', createdAt: new Date().toISOString() }
      ]);
      new RegistrationHandler();
      validFill();
      await submitAndFlush();

      // setItem should only have been called during seedUsers, not during submit
      const newSaveCalls = localStorage.setItem.mock.calls.filter(
        ([k, v]) => k === 'registered_users' && JSON.parse(v).length > 1
      );
      expect(newSaveCalls.length).toBe(0);

      const errorMsg = document.querySelector('.form__message--error');
      expect(errorMsg).not.toBeNull();
      expect(errorMsg.textContent).toMatch(/already registered/i);
    });

    test('does not submit if form is invalid', async () => {
      new RegistrationHandler();
      // Only fill username — rest invalid
      setValue('reg-username', 'john_doe');
      await submitAndFlush();

      const userSaveCalls = localStorage.setItem.mock.calls.filter(([k]) => k === 'registered_users');
      expect(userSaveCalls.length).toBe(0);
    });
  });

  describe('password visibility toggle', () => {
    test('toggles password field type between password and text', () => {
      new RegistrationHandler();
      const input = document.getElementById('reg-password');
      const toggle = document.querySelector('[data-target="reg-password"]');

      expect(input.type).toBe('password');
      toggle.click();
      expect(input.type).toBe('text');
      toggle.click();
      expect(input.type).toBe('password');
    });

    test('updates aria-label on toggle', () => {
      new RegistrationHandler();
      const toggle = document.querySelector('[data-target="reg-password"]');
      expect(toggle.getAttribute('aria-label')).toBe('Show password');
      toggle.click();
      expect(toggle.getAttribute('aria-label')).toBe('Hide password');
    });
  });

  describe('user list rendering', () => {
    test('shows empty state message when no users', () => {
      new RegistrationHandler();
      expect(document.querySelector('.registration__list-empty')).not.toBeNull();
    });

    test('renders user cards for each stored user', () => {
      seedUsers([
        { id: '1', username: 'alice', email: 'alice@test.com', password: 'x', createdAt: new Date().toISOString() },
        { id: '2', username: 'bob', email: 'bob@test.com', password: 'y', createdAt: new Date().toISOString() },
      ]);
      new RegistrationHandler();
      expect(document.querySelectorAll('.registration__user-item').length).toBe(2);
    });

    test('displays correct username and email in card', () => {
      seedUsers([
        { id: '1', username: 'alice', email: 'alice@test.com', password: 'x', createdAt: new Date().toISOString() }
      ]);
      new RegistrationHandler();
      expect(document.querySelector('.registration__user-name').textContent).toBe('alice');
      expect(document.querySelector('.registration__user-email').textContent).toBe('alice@test.com');
    });

    test('displays avatar with first letter of username', () => {
      seedUsers([
        { id: '1', username: 'alice', email: 'alice@test.com', password: 'x', createdAt: new Date().toISOString() }
      ]);
      new RegistrationHandler();
      expect(document.querySelector('.registration__user-avatar').textContent).toBe('A');
    });

    test('shows user count in title', () => {
      seedUsers([
        { id: '1', username: 'alice', email: 'a@test.com', password: 'x', createdAt: new Date().toISOString() },
        { id: '2', username: 'bob', email: 'b@test.com', password: 'y', createdAt: new Date().toISOString() },
      ]);
      new RegistrationHandler();
      expect(document.querySelector('.registration__list-title').textContent).toMatch('(2)');
    });
  });
});
