/**
 * Registration Module
 * Handles user registration with validation, localStorage persistence, and UI rendering
 */

import { Utils } from './utils.js';

const STORAGE_KEY = 'registered_users';

/**
 * Encode password using btoa with a salt prefix (basic obfuscation for client-side storage)
 * Not a substitute for server-side hashing — mirrors the task's "hash or encode" requirement.
 */
function encodePassword(password) {
  const salt = 'tdt100$';
  return btoa(unescape(encodeURIComponent(salt + password)));
}

/**
 * Validation rules for each registration field
 */
const VALIDATION_RULES = {
  username: [
    { test: (v) => v.length > 0, message: 'Username is required.' },
    { test: (v) => v.length >= 3, message: 'Username must be at least 3 characters.' },
    { test: (v) => v.length <= 20, message: 'Username must be at most 20 characters.' },
    { test: (v) => /^[a-zA-Z0-9_]+$/.test(v), message: 'Username may only contain letters, numbers, and underscores.' },
  ],
  email: [
    { test: (v) => v.length > 0, message: 'Email is required.' },
    { test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), message: 'Please enter a valid email address.' },
  ],
  password: [
    { test: (v) => v.length > 0, message: 'Password is required.' },
    { test: (v) => v.length >= 8, message: 'Password must be at least 8 characters.' },
    { test: (v) => /[a-zA-Z]/.test(v), message: 'Password must include at least one letter.' },
    { test: (v) => /[0-9]/.test(v), message: 'Password must include at least one number.' },
  ],
  confirmPassword: [
    { test: (v) => v.length > 0, message: 'Please confirm your password.' },
  ],
};

/**
 * Validate a single field value against its rules.
 * @param {string} name - Field name key in VALIDATION_RULES
 * @param {string} value - Trimmed field value
 * @param {string} [passwordValue] - Required when validating confirmPassword
 * @returns {{ valid: boolean, message: string }}
 */
function validateFieldValue(name, value, passwordValue = '') {
  const rules = VALIDATION_RULES[name] || [];

  for (const rule of rules) {
    if (!rule.test(value)) {
      return { valid: false, message: rule.message };
    }
  }

  if (name === 'confirmPassword' && value !== passwordValue) {
    return { valid: false, message: 'Passwords do not match.' };
  }

  return { valid: true, message: '' };
}

export class RegistrationHandler {
  constructor() {
    this.form = document.getElementById('registration-form');
    this.submitBtn = document.getElementById('registration-submit');
    this.userListContainer = document.getElementById('registered-users-list');
    this._fieldValidity = { username: false, email: false, password: false, confirmPassword: false };

    if (this.form) {
      this.init();
    }
  }

  init() {
    this._storeOriginalButtonText();
    this._attachFieldListeners();
    this._attachSubmitListener();
    this._attachPasswordToggleListeners();
    this._renderUserList();
    this._updateSubmitState();
  }

  // ─── Private helpers ────────────────────────────────────────────────────────

  _storeOriginalButtonText() {
    if (this.submitBtn) {
      this.submitBtn.setAttribute('data-original-text', this.submitBtn.textContent.trim());
    }
  }

  _getPasswordValue() {
    const pwField = this.form.querySelector('#reg-password');
    return pwField ? pwField.value : '';
  }

  _attachFieldListeners() {
    const fieldNames = ['username', 'email', 'password', 'confirmPassword'];

    fieldNames.forEach((name) => {
      const field = this.form.querySelector(`[data-field="${name}"]`);
      if (!field) return;

      // Real-time validation on every input
      field.addEventListener('input', () => {
        this._validateAndRenderField(name, field);
        // When password changes, re-validate confirmPassword
        if (name === 'password') {
          const confirmField = this.form.querySelector('[data-field="confirmPassword"]');
          if (confirmField && confirmField.value.length > 0) {
            this._validateAndRenderField('confirmPassword', confirmField);
          }
        }
        this._updateSubmitState();
      });

      // Also validate on blur for fields user skips
      field.addEventListener('blur', () => {
        if (field.value.length > 0) {
          this._validateAndRenderField(name, field);
          this._updateSubmitState();
        }
      });
    });
  }

  _attachSubmitListener() {
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this._handleSubmit();
    });
  }

  /**
   * Run validation for one field and update the DOM accordingly.
   */
  _validateAndRenderField(name, field) {
    const value = field.value.trim();
    const passwordValue = name === 'confirmPassword' ? this._getPasswordValue() : '';
    const { valid, message } = validateFieldValue(name, value, passwordValue);

    this._fieldValidity[name] = valid;

    if (valid) {
      this._clearFieldError(field);
    } else {
      this._showFieldError(field, message);
    }
  }

  _showFieldError(field, message) {
    field.classList.add('form__input--error');
    field.classList.remove('form__input--valid');
    field.setAttribute('aria-invalid', 'true');

    const group = field.closest('.form__group');
    if (!group) return;

    let errorEl = group.querySelector('.form__error');
    if (!errorEl) {
      errorEl = document.createElement('span');
      errorEl.className = 'form__error';
      errorEl.setAttribute('role', 'alert');
      errorEl.id = `${field.id}-error`;
      field.setAttribute('aria-describedby', errorEl.id);
      group.appendChild(errorEl);
    }
    errorEl.textContent = message;
  }

  _clearFieldError(field) {
    field.classList.remove('form__input--error');
    field.classList.add('form__input--valid');
    field.setAttribute('aria-invalid', 'false');

    const group = field.closest('.form__group');
    if (!group) return;

    const errorEl = group.querySelector('.form__error');
    if (errorEl) errorEl.remove();
  }

  _clearAllFieldStates() {
    const fields = this.form.querySelectorAll('[data-field]');
    fields.forEach((field) => {
      field.classList.remove('form__input--error', 'form__input--valid');
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
      const group = field.closest('.form__group');
      const errorEl = group && group.querySelector('.form__error');
      if (errorEl) errorEl.remove();
    });
    this._fieldValidity = { username: false, email: false, password: false, confirmPassword: false };
  }

  _updateSubmitState() {
    if (!this.submitBtn) return;
    const allValid = Object.values(this._fieldValidity).every(Boolean);
    this.submitBtn.disabled = !allValid;
    // Keep aria-disabled in sync for assistive technologies
    this.submitBtn.setAttribute('aria-disabled', String(!allValid));
  }

  _attachPasswordToggleListeners() {
    const toggleBtns = this.form.querySelectorAll('.form__toggle-password');
    toggleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-target');
        const input = document.getElementById(targetId);
        if (!input) return;
        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
        btn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
        btn.classList.toggle('form__toggle-password--active', isPassword);
      });
    });
  }

  _setLoadingState(loading) {
    if (!this.submitBtn) return;
    if (loading) {
      this.submitBtn.disabled = true;
      this.submitBtn.setAttribute('data-original-text', this.submitBtn.getAttribute('data-original-text') || 'Create Account');
      this.submitBtn.textContent = '';
      this.submitBtn.classList.add('btn--loading');
      this.form.classList.add('form--loading');
    } else {
      this.submitBtn.classList.remove('btn--loading');
      this.form.classList.remove('form--loading');
      this.submitBtn.textContent = this.submitBtn.getAttribute('data-original-text') || 'Create Account';
      this._updateSubmitState();
    }
  }

  // ─── Form message ───────────────────────────────────────────────────────────

  _showFormMessage(message, type = 'info') {
    this._removeFormMessage();

    const messageEl = document.createElement('div');
    messageEl.className = `form__message form__message--${type} slide-in-down`;
    messageEl.setAttribute('role', type === 'error' ? 'alert' : 'status');
    messageEl.id = 'registration-form-message';
    messageEl.textContent = message;

    this.form.insertBefore(messageEl, this.form.firstChild);

    if (type === 'success') {
      setTimeout(() => {
        if (messageEl.parentNode) messageEl.remove();
      }, 6000);
    }
  }

  _removeFormMessage() {
    const existing = document.getElementById('registration-form-message');
    if (existing) existing.remove();
  }

  // ─── Storage helpers ────────────────────────────────────────────────────────

  _getUsers() {
    return Utils.storage.get(STORAGE_KEY, []);
  }

  _saveUsers(users) {
    Utils.storage.set(STORAGE_KEY, users);
  }

  _emailExists(email) {
    return this._getUsers().some((u) => u.email.toLowerCase() === email.toLowerCase());
  }

  // ─── Submit ─────────────────────────────────────────────────────────────────

  async _handleSubmit() {
    // Final full validation pass before persisting
    const fieldNames = ['username', 'email', 'password', 'confirmPassword'];
    let allValid = true;

    fieldNames.forEach((name) => {
      const field = this.form.querySelector(`[data-field="${name}"]`);
      if (!field) return;
      this._validateAndRenderField(name, field);
      if (!this._fieldValidity[name]) allValid = false;
    });

    if (!allValid) {
      this._showFormMessage('Please correct the errors below.', 'error');
      return;
    }

    const email = this.form.querySelector('[data-field="email"]').value.trim();

    if (this._emailExists(email)) {
      this._showFieldError(
        this.form.querySelector('[data-field="email"]'),
        'This email address is already registered.'
      );
      this._fieldValidity.email = false;
      this._updateSubmitState();
      this._showFormMessage('This email address is already registered.', 'error');
      return;
    }

    this._setLoadingState(true);

    // Simulate async persistence (mirrors existing contact form pattern)
    await Utils.delay(800);

    const newUser = {
      id: Utils.generateId('user'),
      username: this.form.querySelector('[data-field="username"]').value.trim(),
      email,
      password: encodePassword(this.form.querySelector('[data-field="password"]').value),
      createdAt: new Date().toISOString(),
    };

    const users = this._getUsers();
    users.push(newUser);
    this._saveUsers(users);

    this._setLoadingState(false);
    this._showFormMessage(`Welcome, ${newUser.username}! Your account has been created successfully.`, 'success');

    // Clear the form
    this.form.reset();
    this._clearAllFieldStates();
    this._updateSubmitState();

    // Refresh the user list
    this._renderUserList();
  }

  // ─── User list rendering ────────────────────────────────────────────────────

  _renderUserList() {
    if (!this.userListContainer) return;

    const users = this._getUsers();
    this.userListContainer.innerHTML = '';

    const heading = document.createElement('h3');
    heading.className = 'registration__list-title';
    heading.textContent = `Registered Users (${users.length})`;
    this.userListContainer.appendChild(heading);

    if (users.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'registration__list-empty';
      empty.textContent = 'No users registered yet. Be the first!';
      this.userListContainer.appendChild(empty);
      return;
    }

    const list = document.createElement('ul');
    list.className = 'registration__user-list';
    list.setAttribute('aria-label', 'Registered users');

    users.forEach((user) => {
      const item = document.createElement('li');
      item.className = 'registration__user-item slide-in-up';

      const avatar = document.createElement('div');
      avatar.className = 'registration__user-avatar';
      avatar.setAttribute('aria-hidden', 'true');
      avatar.textContent = user.username.charAt(0).toUpperCase();

      const info = document.createElement('div');
      info.className = 'registration__user-info';

      const name = document.createElement('span');
      name.className = 'registration__user-name';
      name.textContent = user.username;

      const email = document.createElement('span');
      email.className = 'registration__user-email';
      email.textContent = user.email;

      const date = document.createElement('time');
      date.className = 'registration__user-date';
      date.setAttribute('datetime', user.createdAt);
      date.textContent = `Joined ${Utils.formatDate(user.createdAt, { year: 'numeric', month: 'short', day: 'numeric' })}`;

      info.appendChild(name);
      info.appendChild(email);
      info.appendChild(date);
      item.appendChild(avatar);
      item.appendChild(info);
      list.appendChild(item);
    });

    this.userListContainer.appendChild(list);
  }
}
