import { expectColumnHeaders } from '../../src/helpers/assertions';
import { DragAndDropPage } from '../../src/pages/drag-and-drop.page';

describe('Drag and Drop', () => {
  const page = new DragAndDropPage();

  it('drags column A onto column B', () => {
    page.visit();
    expectColumnHeaders(page.getColumnHeaders(), ['A', 'B']);
    page.dragAtoB();
    expectColumnHeaders(page.getColumnHeaders(), ['B', 'A']);
  });
});
