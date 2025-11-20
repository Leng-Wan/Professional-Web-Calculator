import { describe, it, expect, beforeEach } from 'vitest';
import { EventHandler } from '../eventHandler.js';
import { Calculator } from '../calculator.js';
import { Display } from '../display.js';

describe('EventHandler', () => {
  let calculator;
  let display;
  let eventHandler;

  beforeEach(() => {
    // Create the HTML structure
    document.body.innerHTML = `
      <div id="displayPrevious"></div>
      <div id="displayCurrent"></div>
      <button data-number="5">5</button>
      <button data-number="3">3</button>
      <button data-operator="+">+</button>
      <button data-action="equals">=</button>
      <button data-action="clear">C</button>
      <button data-action="delete">DEL</button>
      <button data-action="power">ON/OFF</button>
    `;

    // Create instances
    calculator = new Calculator();
    display = new Display();
    eventHandler = new EventHandler(calculator, display);
  });

  it('should handle number button click', () => {
    calculator.togglePower(); // Turn on calculator
    const button = document.querySelector('[data-number="5"]');
    button.click();
    expect(calculator.currentValue).toBe('5');
  });

  it('should handle operator button click', () => {
    calculator.togglePower();
    const numberBtn = document.querySelector('[data-number="5"]');
    const operatorBtn = document.querySelector('[data-operator="+"]');

    numberBtn.click();
    operatorBtn.click();

    expect(calculator.currentValue).toBe('5 + ');
  });

  it('should handle equals button click', () => {
    calculator.togglePower();

    // Simulate: 5 + 3 =
    document.querySelector('[data-number="5"]').click();
    document.querySelector('[data-operator="+"]').click();
    document.querySelector('[data-number="3"]').click();
    document.querySelector('[data-action="equals"]').click();

    expect(calculator.currentValue).toBe('8');
  });

  it('should handle clear button click', () => {
    calculator.togglePower();
    document.querySelector('[data-number="5"]').click();
    document.querySelector('[data-action="clear"]').click();

    expect(calculator.currentValue).toBe('0');
  });

  it('Should handle delete button click', () => {
    calculator.togglePower();
    document.querySelector('[data-number="5"]').click();
    document.querySelector('[data-action="delete"]').click();
    expect(calculator.currentValue).toBe('0');
  })

  it('should handle power button click', () => {
    expect(calculator.powered).toBe(false);  // Check property, don't call method
    document.querySelector('[data-action="power"]').click();
    expect(calculator.powered).toBe(true);
    document.querySelector('[data-action="power"]').click();
    expect(calculator.powered).toBe(false);
  });

  it('should not respond to clicks when powered off', () => {
    document.querySelector('[data-number="5"]').click();  // Fixed: data-number not data-action
    expect(calculator.currentValue).toBe('0');
  });
});