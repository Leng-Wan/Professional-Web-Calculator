import {EventHandler} from './eventHandler.js';
import {Calculator} from './calculator.js';
import {Display} from './display.js';

const calculator = new Calculator();
const display = new Display();
new EventHandler(calculator, display);