import { describe, it, expect, beforeEach } from 'vitest';
import { Display } from '../display.js';

describe('Display', () => {
  beforeEach(() => {
    // Create fake HTML elements before each test
    document.body.innerHTML = `
      <div id="displayPrevious"></div>
      <div id="displayCurrent"></div>
    `;
  });

  it('should update current display', () => {
    const display = new Display();
    display.updateCurrent('123');
    expect(document.getElementById('displayCurrent').textContent).toBe('123');
  });

  it('should update previous display', () => {
    const display = new Display();
    display.updatePrevious('5 + 3');
    expect(document.getElementById('displayPrevious').textContent).toBe('5 + 3');
  });

  it('should clear both displays', () => {
    const display = new Display();
    display.updateCurrent('123');
    display.updatePrevious('5 + 3');
    display.clear();
    expect(document.getElementById('displayPrevious').textContent).toBe('');
    expect(document.getElementById('displayCurrent').textContent).toBe('0');
  });
});