import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const source = path => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('eye control is keyboard accessible, labels its action, and never submits a form', async () => {
  const toggle = await source('components/PasswordVisibilityToggle.js');
  assert.match(toggle, /type="button"/);
  assert.match(toggle, /aria-controls=\{controls\}/);
  assert.match(toggle, /aria-label=\{label\}/);
  assert.match(toggle, /visible \? hideLabel : showLabel/);
  assert.match(toggle, /onClick=\{onToggle\}/);
  assert.match(toggle, /<svg aria-hidden="true"/);
  assert.match(toggle, /<circle /);
});

test('sign-in and account creation start masked and use the shared eye toggle', async () => {
  for (const [path, id] of [
    ['components/AccountModalProvider.js', 'account-password'],
    ['components/OwnerSignInPanel.js', 'owner-sign-in-password']
  ]) {
    const form = await source(path);
    assert.match(form, /\[showPassword, setShowPassword\] = useState\(false\)/);
    assert.match(form, /type=\{showPassword \? 'text' : 'password'\}/);
    assert.match(form, new RegExp(`<PasswordVisibilityToggle visible=\\{showPassword\\} controls="${id}"`));
  }
});

test('both recovery forms have separately masked new and confirmation password fields', async () => {
  for (const [path, first, second] of [
    ['app/customer/auth/password/page.js', 'recovery-password', 'recovery-password-confirmation'],
    ['app/admin/auth/password/page.js', 'owner-recovery-password', 'owner-recovery-confirmation']
  ]) {
    const form = await source(path);
    assert.match(form, /\[showConfirmation, setShowConfirmation\] = useState\(false\)/);
    assert.match(form, /type=\{showConfirmation \? 'text' : 'password'\}/);
    assert.match(form, new RegExp(`<PasswordVisibilityToggle visible=\\{showPassword\\} controls="${first}"`));
    assert.match(form, new RegExp(`<PasswordVisibilityToggle visible=\\{showConfirmation\\} controls="${second}"`));
    assert.match(form, /setShowPassword\(false\);\n\s+setShowConfirmation\(false\);/);
  }
});
