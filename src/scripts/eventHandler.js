export class EventHandler {
    constructor(calculator, display) {
        this.calculator = calculator;
        this.display = display;
        this.setUpEventHandlers();
    }
    setUpEventHandlers()
    {
      const number_btns = document.querySelectorAll("[data-number]")
      const operator_btns = document.querySelectorAll("[data-operator]")
      const action_btns = document.querySelectorAll("[data-action]")
      
      number_btns.forEach(btn =>
      {
        btn.addEventListener("click",()=>
        {
            if(!this.calculator.powered)return;
            let digits = btn.dataset.number;
            this.calculator.inputNumber(digits);
            this.display.updateCurrent(this.calculator.expression);})
      });
      
      operator_btns.forEach(btn => 
        {
            btn.addEventListener("click", () => 
            {
            if(!this.calculator.powered)return;
            let operator = btn.dataset.operator;
            this.calculator.inputOperator(operator);
            this.display.updatePrevious("")
            this.display.updateCurrent(this.calculator.expression);
            })
        });
    
        action_btns.forEach(btn =>
            {
                btn.addEventListener("click",()=>
                    {
                        let action = btn.dataset.action;
                        if(action === 'equals')
                            {
                                if(!this.calculator.powered) return;
                                const expression = this.calculator.expression;
                                this.calculator.calculate();
                                this.display.updatePrevious(expression);
                                this.display.updateCurrent(this.calculator.currentValue);
                                      
                            }
        
                        else if(action == 'clear')
                            {
                                if(!this.calculator.powered) return;
                                this.calculator.clear()
                                this.display.clear()
                            }
                        else if(action == 'delete')
                            {
                                if(!this.calculator.powered) return;
                                this.calculator.delete()
                                this.display.updatePrevious("")
                                this.display.updateCurrent(this.calculator.currentValue)
                            }
                        else if(action === 'power')
                        {
                            this.calculator.togglePower();
                            this.display.updateCurrent(this.calculator.currentValue);
                            if(!this.calculator.powered)
                            {
                                this.display.updatePrevious("");
                            }
                        }
            })
            })
        }
}
