import { BrokenImagesPage } from '../../src/pages/broken-images.page';

describe('Broken Images', () => {
  const page = new BrokenImagesPage();

  it('detects images with broken sources', () => {
    page.visit();
    page.getBrokenImageCount().then((count) => {
      expect(count).to.be.greaterThan(0);
    });
  });
});
