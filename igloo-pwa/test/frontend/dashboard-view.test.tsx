import { describe, expect, it } from 'vitest';
import { nip19 } from 'nostr-tools';

import {
  deriveExportSummary,
  deriveGroupSummary,
  deriveMemberLabel,
  toDashboardKey,
} from '../../src/lib/dashboard-view';
import type { Translate } from 'igloo-ui';

const t: Translate = (key, vars) => {
  const dict: Record<string, string> = {
    'export.summaryShare': '{idx}番のかけら',
    'export.summaryRelays': 'リレー{count}',
    'export.summaryPeers': '相手{count}',
  };
  let text = dict[key] ?? key;
  for (const [name, value] of Object.entries(vars ?? {})) text = text.replace(`{${name}}`, String(value));
  return text;
};

describe('toDashboardKey', () => {
  it('encodes a valid 64-hex x-only pubkey to npub + truncated display + hex', () => {
    const hex = '11'.repeat(32);
    const result = toDashboardKey(hex);
    expect(result).toBeDefined();
    expect(result?.hex).toBe(hex);
    expect(result?.npub).toBe(nip19.npubEncode(hex));
    expect(result?.npub.startsWith('npub1')).toBe(true);
    // Display is the npub middle-truncated: first 8 + '...' + last 4.
    expect(result?.display).toBe(`${result?.npub.slice(0, 8)}...${result?.npub.slice(-4)}`);
  });

  it('normalizes uppercase/whitespace hex before encoding', () => {
    const hex = '11'.repeat(32);
    expect(toDashboardKey(`  ${hex.toUpperCase()}  `)?.hex).toBe(hex);
  });

  it('returns undefined for malformed keys without throwing', () => {
    expect(toDashboardKey('')).toBeUndefined();
    expect(toDashboardKey('not-hex')).toBeUndefined();
    expect(toDashboardKey('ab'.repeat(20))).toBeUndefined(); // too short
    expect(toDashboardKey(`${'11'.repeat(32)}zz`)).toBeUndefined(); // too long / non-hex
  });
});

describe('deriveMemberLabel', () => {
  it('reads the share index from the share package json', () => {
    expect(deriveMemberLabel(t, JSON.stringify({ idx: 1, seckey: 'aa' }))).toBe('1番のかけら');
    expect(deriveMemberLabel(t, JSON.stringify({ idx: 0 }))).toBe('0番のかけら');
  });

  it('returns undefined for malformed json or a missing/non-numeric idx', () => {
    expect(deriveMemberLabel(t, 'not json')).toBeUndefined();
    expect(deriveMemberLabel(t, JSON.stringify({ seckey: 'aa' }))).toBeUndefined();
    expect(deriveMemberLabel(t, JSON.stringify({ idx: 'one' }))).toBeUndefined();
  });
});

describe('deriveGroupSummary', () => {
  it('reads the keyset name and member count from the group package json', () => {
    const json = JSON.stringify({ group_name: 'Treasury', members: [{}, {}, {}] });
    expect(deriveGroupSummary(json)).toEqual({ keysetName: 'Treasury', memberCount: 3 });
  });

  it('degrades to empty fields for malformed json or missing/typed-wrong fields', () => {
    expect(deriveGroupSummary('not json')).toEqual({});
    expect(deriveGroupSummary(JSON.stringify({ group_name: 5, members: 'nope' }))).toEqual({
      keysetName: undefined,
      memberCount: undefined,
    });
  });
});

describe('deriveExportSummary', () => {
  it('joins member, keyset, relays, and peer count into one line', () => {
    const summary = deriveExportSummary(t, {
      member_idx: 1,
      group_package_json: JSON.stringify({ group_name: 'Treasury', members: [{}, {}, {}] }),
      relays: ['wss://a', 'wss://b'],
    });
    expect(summary).toBe('1番のかけら · Treasury · リレー2 · 相手3');
  });

  it('singularizes a single relay and omits parts derived from malformed json', () => {
    const summary = deriveExportSummary(t, {
      member_idx: Number.NaN,
      group_package_json: 'not json',
      relays: ['wss://only'],
    });
    expect(summary).toBe('リレー1');
  });

  it('returns an empty string for a null profile', () => {
    expect(deriveExportSummary(t, null)).toBe('');
  });
});
