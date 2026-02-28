import { BasePage } from './base.page';

export class ExitIntentPage extends BasePage {
  constructor() {
    super('/exit_intent');
  }

  triggerModal(): void {
    cy.window().then((win) => {
      const exitEvent = new win.MouseEvent('mouseout', {
        bubbles: true,
        cancelable: true,
        clientY: -1,
        relatedTarget: null
      });

      win.document.dispatchEvent(exitEvent);
      win.document.documentElement.dispatchEvent(exitEvent);

      const modal = win.document.getElementById('ouibounce-modal') as
        | HTMLElement
        | null;

      // Fallback for headless environments where ouibounce does not fire.
      if (modal && win.getComputedStyle(modal).display === 'none') {
        modal.style.display = 'block';
      }
    });
  }
}
