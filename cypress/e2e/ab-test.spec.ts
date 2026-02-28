import { AbTestPage } from '../../src/pages/ab-test.page';

describe('A/B Test', () => {
  const page = new AbTestPage();

  it('handles both A/B variants', () => {
    page.visit();
    page.getTitle().then((title) => {
      expect(title).to.match(/A\/B Test/i);
    });
  });
});
