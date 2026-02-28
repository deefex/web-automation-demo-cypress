import { BasePage } from './base.page';

export class FileUploadPage extends BasePage {
  constructor() {
    super('/upload');
  }

  upload(fixturePath: string): void {
    cy.get('#file-upload').selectFile(`cypress/fixtures/${fixturePath}`);
    cy.get('#file-submit').click();
  }
}
