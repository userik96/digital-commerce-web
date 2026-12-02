import { describe, expect, it } from 'vitest';
import { EMPTY_SELECTION, formatBrief, normaliseCapabilities, parseSelection, selectionFromQuery, selectionToQuery, toggleCapability, type BuilderSelection } from '@/features/builder/selection';

describe('builder selection (spec §10)', () => {
  it('starts empty', () => {
    expect(EMPTY_SELECTION).toEqual({ version: 1, businessType: null, capabilities: [] });
  });

  it('deduplicates, drops unknown ids and keeps catalog order', () => {
    expect(normaliseCapabilities(['erp', 'ecommerce', 'erp', '<script>', 42, 'automation'])).toEqual(['ecommerce', 'erp', 'automation']);
  });

  it('parses stored state safely (wrong shapes, old versions)', () => {
    expect(parseSelection(null)).toBeNull();
    expect(parseSelection({ version: 2, capabilities: ['erp'] })).toBeNull();
    expect(parseSelection({ version: 1, businessType: 'bank', capabilities: 'erp' })).toEqual({ version: 1, businessType: null, capabilities: [] });
    expect(parseSelection({ version: 1, businessType: 'retail', capabilities: ['erp', 'nope'] })).toEqual({ version: 1, businessType: 'retail', capabilities: ['erp'] });
  });

  it('reads only allowlisted query params; empty/invalid queries do not override', () => {
    expect(selectionFromQuery('?business=retail&cap=erp,ecommerce,evil')).toEqual({ version: 1, businessType: 'retail', capabilities: ['ecommerce', 'erp'] });
    expect(selectionFromQuery('?business=<b>&cap=<img>')).toBeNull();
    expect(selectionFromQuery('')).toBeNull();
    expect(selectionFromQuery(`?cap=${'erp,'.repeat(300)}`)).toBeNull(); // over-long query ignored
  });

  it('round-trips through the query string', () => {
    const s: BuilderSelection = { version: 1, businessType: 'b2b', capabilities: ['ecommerce', 'b2b'] };
    expect(selectionToQuery(s)).toBe('?business=b2b&cap=ecommerce,b2b');
    expect(selectionFromQuery(selectionToQuery(s))).toEqual(s);
    expect(selectionToQuery(EMPTY_SELECTION)).toBe('');
  });

  it('toggles without silent extra selections', () => {
    const a = toggleCapability(EMPTY_SELECTION, 'erp');
    expect(a.capabilities).toEqual(['erp']);
    expect(toggleCapability(a, 'erp', true)).toBe(a);
    expect(toggleCapability(a, 'erp').capabilities).toEqual([]);
  });

  it('formats the brief exactly per the spec template', () => {
    expect(formatBrief({ version: 1, businessType: null, capabilities: ['ecommerce', 'erp'] })).toBe(
      [
        'Digital Commerce — Project requirements',
        'Business type: Not specified',
        'Requested capabilities:',
        '- Shopify ecommerce',
        '- ERP & inventory',
        '',
        'This is a preliminary requirements brief, not a quotation or',
        'confirmation of platform, integration or provider availability.',
        '',
      ].join('\n'),
    );
  });
});
