import { describe, expect, test } from 'vitest';

import { normalizeSignerSettings } from './signer-settings';

describe('normalizeSignerSettings require_sign_approval', () => {
  test('defaults to requiring manual approval', () => {
    expect(normalizeSignerSettings().require_sign_approval).toBe(true);
    expect(normalizeSignerSettings({}).require_sign_approval).toBe(true);
    expect(normalizeSignerSettings(null).require_sign_approval).toBe(true);
  });

  test('only an explicit false disables the approval gate', () => {
    expect(
      normalizeSignerSettings({ require_sign_approval: false })
        .require_sign_approval
    ).toBe(false);
    expect(
      normalizeSignerSettings({ require_sign_approval: true })
        .require_sign_approval
    ).toBe(true);
  });
});
