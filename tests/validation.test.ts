import { describe, it, expect } from 'vitest';
import { categories } from '../src/lib/content';
import { fields } from '../src/lib/fields';
import { enquirySchema } from '../src/lib/validation';
import { payload } from './helpers';
describe('all nine strict enquiry schemas', () => {
  it('supports the expanded optional estate details without accepting negative occupancy', () => {
    expect(
      enquirySchema.safeParse({
        ...payload('estate'),
        details: { occupiedHomes: 0, estateUnits: 24 },
      }).success,
    ).toBe(true);
    expect(
      enquirySchema.safeParse({
        ...payload('estate'),
        details: { occupiedHomes: -1 },
      }).success,
    ).toBe(false);
  });
  it.each(['minerals', 'trade', 'ventures', 'agriculture', 'aviation'])(
    'accepts the supplied partnership sector %s',
    (sector) => {
      expect(
        enquirySchema.safeParse({
          ...payload('partnership'),
          details: { sector },
        }).success,
      ).toBe(true);
    },
  );
  for (const category of categories) {
    it(`accepts short first contact for ${category}`, () =>
      expect(enquirySchema.parse(payload(category)).name).toBe('Adé Test'));
    it(`accepts category fields for ${category}`, () => {
      const details = Object.fromEntries(
        fields[category].map((f) => [
          f.key,
          f.kind === 'checkbox'
            ? false
            : f.kind === 'number'
              ? 12
              : f.kind === 'select'
                ? f.options![0]
                : 'Synthetic detail',
        ]),
      );
      expect(
        enquirySchema.safeParse({ ...payload(category), details }).success,
      ).toBe(true);
    });
    it(`rejects cross-category leakage for ${category}`, () =>
      expect(
        enquirySchema.safeParse({
          ...payload(category),
          details: { unknownPrivateField: 'no' },
        }).success,
      ).toBe(false));
  }
  it.each([
    { privacyAcknowledged: false },
    { email: 'invalid' },
    { message: 'short' },
    { category: 'admin' },
    { status: 'qualified' },
    { sourcePath: 'https://evil.test' },
    { name: 'x' },
    { website: 'bot' },
    { submissionId: 'sequential' },
  ])('rejects invalid request %j', (change) =>
    expect(enquirySchema.safeParse({ ...payload(), ...change }).success).toBe(
      false,
    ),
  );
  it('defaults aviation to private', () =>
    expect(enquirySchema.parse(payload('aviation')).details.sharingOptIn).toBe(
      false,
    ));
  it.each([-1, 0, Infinity, 10000001, 1.5])(
    'rejects invalid fleet size %s',
    (fleetSize) =>
      expect(
        enquirySchema.safeParse({ ...payload(), details: { fleetSize } })
          .success,
      ).toBe(false),
  );
  it('requires consumption units when consumption is supplied', () =>
    expect(
      enquirySchema.safeParse({ ...payload(), details: { consumption: 100 } })
        .success,
    ).toBe(false));
  it('supports optional blank measurements', () =>
    expect(
      enquirySchema.parse({ ...payload('estate'), details: { monthlyKwh: '' } })
        .details.monthlyKwh,
    ).toBeUndefined());
});
