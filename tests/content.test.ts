import { describe, it, expect } from 'vitest';
import {
  pages,
  projects,
  sectors,
  energyActions,
  site,
  partnershipSectors,
} from '../src/lib/content';
describe('approved copy regression', () => {
  it('retains the expanded sections on their parent routes', () => {
    for (const [path, anchor] of [
      ['/energy/fleets', 'assessment'],
      ['/energy/estates', 'assessment'],
      ['/aviation-concierge', 'questions'],
      ['/rice-mill', 'trade'],
      ['/businesses', 'sectors'],
    ]) {
      expect(
        pages
          .find((p) => p.path === path)
          ?.sections.some((s) => s.id === anchor),
      ).toBe(true);
    }
    expect(
      pages.find((p) => p.path === '/aviation-concierge')?.faqs,
    ).toHaveLength(4);
    expect(pages.find((p) => p.path === '/rice-mill')?.faqs).toHaveLength(3);
    expect(JSON.stringify(pages)).not.toMatch(
      /Draft for review|Private editorial checklist|Publication checks|privacy notice requires completion/i,
    );
  });
  it('allows every supplied partnership link sector', () => {
    for (const match of JSON.stringify(pages).matchAll(/sector=([a-z-]+)/g)) {
      expect(partnershipSectors).toContain(match[1]);
    }
  });
  it('retains all required pages and seven sectors', () => {
    expect(pages).toHaveLength(12);
    expect(sectors).toHaveLength(7);
    expect(new Set(pages.map((p) => p.path)).size).toBe(12);
  });
  it('leads with both energy projects and direct enquiry paths', () => {
    expect(projects.slice(0, 2).map((p) => p.type)).toEqual([
      'fleet',
      'estate',
    ]);
    expect(energyActions.map((a) => a.href)).toEqual([
      '/contact?type=fleet',
      '/contact?type=estate',
    ]);
  });
  it('does not regress to future-tense project labels', () => {
    expect(JSON.stringify({ pages, projects, sectors, site })).not.toMatch(
      /coming soon|we hope to|we plan to|we are exploring|we will offer|proposed service|service in development|waiting list|upcoming launch/i,
    );
  });
  it('does not invent contact channels', () =>
    expect(site.contact).toEqual({}));
});
