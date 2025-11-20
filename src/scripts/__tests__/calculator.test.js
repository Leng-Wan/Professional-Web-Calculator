import { describe, it, expect } from 'vitest';
import { Calculator } from '../calculator.js';

describe('Calculator', () => {
  it('should start with currentValue of 0', () => {
    const calc = new Calculator();
    expect(calc.currentValue).toBe('0');
  });

  it("Should input a single ditit correctly",()=>
    {
        const calc = new Calculator();
        calc.inputNumber('5')
        expect(calc.currentValue).toBe('5')
    });

    it("Should input multiple digits correctly",()=>
    {
        const calc = new Calculator();
        calc.inputNumber('1')
        calc.inputNumber('2')
        calc.inputNumber('3')
        expect(calc.currentValue).toBe('123')
    }
    )

    it("Should handle decimal point input correctly",() =>
    {
        const calc = new Calculator();
        calc.inputNumber('3')
        calc.inputNumber('.')
        calc.inputNumber('2')
        expect(calc.currentValue).toBe('3.2')
    })

    it("Should prevent multiple decimal points in one number",()=>
    {
        const calc = new Calculator();
        calc.inputNumber('4')
        calc.inputNumber('.')
        calc.inputNumber('5')
        calc.inputNumber('.')
        calc.inputNumber('6')
        expect(calc.currentValue).toBe('4.56')
    })

    it("Should add 0 before decimal point if it is the first input",()=>
    {
        const calc = new Calculator();
        calc.inputNumber('.')
        calc.inputNumber('7')
        expect(calc.currentValue).toBe('0.7')
    } )

    it("Should prevent leading zeros",()=>
    {
        const calc = new Calculator();
        calc.inputNumber('0')
        calc.inputNumber('0')
        calc.inputNumber('3')
        expect(calc.currentValue).toBe('3')
    })

    it('should add operator with spaces', () => 
    {
        const calc = new Calculator();
        calc.inputNumber('5');
        calc.inputOperator('+');
        expect(calc.currentValue).toBe('5 + ');
    });

    it('should allow negative sign at the start', () => 
    {
        const calc = new Calculator();
        calc.inputOperator('-');
        expect(calc.currentValue).toBe('-');
    });

    it('should handle operator when expression is empty', () => 
    {
        const calc = new Calculator();
        calc.inputOperator('+');
        expect(calc.currentValue).toBe('0 + ');
    });

    it('should add two numbers', () => 
    {
        const calc = new Calculator();
        calc.inputNumber('5');
        calc.inputOperator('+');
        calc.inputNumber('3');
        calc.calculate();
        expect(calc.currentValue).toBe('8');
    });

    it('should prevent consecutive same operators', () => 
    {
        const calc = new Calculator();
        calc.inputNumber('5');
        calc.inputOperator('+');
        calc.inputOperator('+');  // This should be ignored
        expect(calc.expression).toBe('5 + ');
    });
    
    it('should subtract two numbers', () => 
    {
        const calc = new Calculator();
        calc.inputNumber('10');
        calc.inputOperator('-');
        calc.inputNumber('4');
        calc.calculate();
        expect(calc.currentValue).toBe('6');
    });

    it('should allow negative number after operator', () => 
    {
        const calc = new Calculator();
        calc.inputNumber('5');
        calc.inputOperator('+');
        calc.inputOperator('-');
        calc.inputNumber('3');
        expect(calc.expression).toBe('5 + -3');
    });

    it('should multiply two numbers', () => 
    {
        const calc = new Calculator();
        calc.inputNumber('6');
        calc.inputOperator('*');
        calc.inputNumber('7');
        calc.calculate();
        expect(calc.currentValue).toBe('42');
    });

    it('should divide two numbers', () => 
    {
        const calc = new Calculator();
        calc.inputNumber('20');
        calc.inputOperator('/');
        calc.inputNumber('4');
        calc.calculate();
        expect(calc.currentValue).toBe('5');
    });

    it('should handle division by zero', () => 
    {
        const calc = new Calculator();
        calc.inputNumber('10');
        calc.inputOperator('/');
        calc.inputNumber('0');
        calc.calculate();
        expect(calc.currentValue).toBe('Error');
    });

    it('should handle modulo by zero', () => 
    {
        const calc = new Calculator();
        calc.inputNumber('10');
        calc.inputOperator('%');
        calc.inputNumber('0');
        calc.calculate();
        expect(calc.currentValue).toBe('Error');
    });

    it('should chain multiple operations', () => 
    {
        const calc = new Calculator();
        calc.inputNumber('5');
        calc.inputOperator('+');
        calc.inputNumber('3');
        calc.inputOperator('*');
        calc.inputNumber('2');
        calc.calculate();
        expect(calc.currentValue).toBe('16');
    });

    it('should calculate modulo of two numbers', () => 
    {
        const calc = new Calculator();
        calc.inputNumber('10');
        calc.inputOperator('%');
        calc.inputNumber('3');
        calc.calculate();
        expect(calc.currentValue).toBe('1');
    });

    it('should clear the calculator', () => 
    {
        const calc = new Calculator();
        calc.inputNumber('5');
        calc.inputOperator('+');
        calc.inputNumber('3');
        calc.clear();
        expect(calc.currentValue).toBe('0');
        expect(calc.expression).toBe('');
    });

    it('should delete last character', () => 
    {
        const calc = new Calculator();
        calc.inputNumber('5');
        calc.inputNumber('3');
        calc.delete();
        expect(calc.currentValue).toBe('5');
    });

    it('should delete operator with spaces', () => 
    {
        const calc = new Calculator();
        calc.inputNumber('5');
        calc.inputOperator('+');
        calc.delete();
        expect(calc.currentValue).toBe('5');
    });

    it('should handle delete on empty calculator', () => 
    {
        const calc = new Calculator();
        calc.delete();
        expect(calc.currentValue).toBe('0');
    });

    it('should start powered off', () => 
    {
        const calc = new Calculator();
        expect(calc.powered).toBe(false);
    });

    it('should turn on when toggled', () => 
    {
        const calc = new Calculator();
        calc.togglePower();
        expect(calc.powered).toBe(true);
        expect(calc.currentValue).toBe('0');
    });

    it('should turn off when toggled twice', () => 
    {
        const calc = new Calculator();
        calc.togglePower();
        calc.togglePower();
        expect(calc.powered).toBe(false);
        expect(calc.currentValue).toBe('');
    });

    it('should clear expression when turning off', () => 
    {
        const calc = new Calculator();
        calc.togglePower();
        calc.inputNumber('5');
        calc.inputOperator('+');
        calc.inputNumber('3');
        calc.togglePower(); // Turn off
        expect(calc.expression).toBe('');
    });
});

