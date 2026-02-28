import { FileUploadPage } from '../../src/pages/file-upload.page';

describe('File Upload', () => {
  const page = new FileUploadPage();

  it('uploads a local file and validates uploaded filename', () => {
    page.visit();
    page.upload('sample-upload.txt');

    cy.get('h3').should('have.text', 'File Uploaded!');
    cy.get('#uploaded-files').invoke('text').then((text) => {
      expect(text.trim()).to.eq('sample-upload.txt');
    });
  });
});
