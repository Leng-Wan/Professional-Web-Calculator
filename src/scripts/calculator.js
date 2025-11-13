export class Calculator
{
    constructor()
    {
        this.currentValue = "0";
        this.previousValue = null;
        this.operator = null;
        this.shouldResetDisplay = false;
    }
    inputNumber(number)
    {
        if(number === "0" && this.currentValue ==="0") return;
        if(this.shouldResetDisplay)
        {
            this.currentValue = number;
            this.shouldResetDisplay = false;
        }
        else if(this.currentValue === "0" && number !== "0")
        {
            this.currentValue = number;
        }
        else
        {
            this.currentValue += number;
        }
    }
    inputOperator(operator)
    {
        if(this.operator) this.calculate();

        this.previousValue = this.currentValue;
        this.operator = operator;
        this.shouldResetDisplay = true;
    }
    calculate()
    {
        if(!this.operator) return;
        if(this.currentValue === "0" && this.operator === "/")
        {
            this.currentValue = "Division by zero error";
            return;
        }
        else 
        {
            const prev = Number(this.previousValue);
            const cur = Number(this.currentValue);
            switch(this.operator)
            {
                case "+": this.currentValue = String(prev + cur); break;
                case "-": this.currentValue = String(prev - cur); break;
                case "*": this.currentValue = String(prev * cur); break;
                case "/": this.currentValue = String(prev / cur); break;
                case '%': this.currentValue = String(prev % cur); break;
            }
            this.operator = null;
            this.previousValue = null;       
         }
    }
    clear()
    {
        this.currentValue = "0";
        this.previousValue = null;
        this.operator = null;
        this.shouldResetDisplay = false;
    }
    delete()
    {
        if(this.currentValue.length > 1)
        {
            this.currentValue = this.currentValue.slice(0,-1);
        }
        else if(this.currentValue.length === 1)
        {
            this.currentValue = "0";
        }
    }
}