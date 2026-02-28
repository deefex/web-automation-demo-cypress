import { BasePage } from './base.page';

export class BrokenImagesPage extends BasePage {
  constructor() {
    super('/broken_images');
  }

  getBrokenImageCount(): Cypress.Chainable<number> {
    return cy.get('.example img').then(($images) => {
      const broken = $images.toArray().filter((img) => {
        const image = img as HTMLImageElement;
        return image.naturalWidth === 0;
      });
      return broken.length;
    });
  }
}
