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
          let digits = btn.dataset.number;
          this.calculator.inputNumber(digits);
          this.display.updateCurrent(this.calculator.currentValue);
        })
      });
      
      operator_btns.forEach(btn => 
        {
            btn.addEventListener("click", () => 
            {
            let operator = btn.dataset.operator;
            this.calculator.inputOperator(operator);
            this.display.updatePrevious(`${this.calculator.previousValue} ${operator}`);
            this.display.updateCurrent(this.calculator.currentValue);
            })
        });
    
        action_btns.forEach(btn =>
            {
                btn.addEventListener("click",()=>
                    {
                        let action = btn.dataset.action;
                        if(action === 'equals')
                            {
                                this.calculator.calculate();
                                this.display.updateCurrent(this.calculator.currentValue);
                            }
        
                        else if(action == 'clear')
                            {
                                this.calculator.clear()
                                this.display.clear()
                            }
                        else if(action == 'delete')
                            {
                                this.calculator.delete()
                                this.display.updateCurrent(this.calculator.currentValue)
                            }
            })
            })
        }
}
