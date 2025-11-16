export class Calculator
{
    constructor()
    {
        this.currentValue = "0";
        this.expression = "";
    }
    inputNumber(number)
    {
        if(number === "0" && this.expression ==="0") return;
        if(this.expression === "0" && number !== "0") this.expression = number;
        else 
        {
            this.expression += number;     
        }
        this.currentValue = this.expression || "0";
    }
    inputOperator(operator)
    {
        const operators = ["+", "-", "*", "/", "%"];
        const lastChar = this.expression.trim().slice(-1);
        if(operators.includes(lastChar)) return;
        this.expression += ` ${operator} `
        this.currentValue = this.expression;
    }
    calculate()
    {
        if(!this.expression) return;
        const token = this.expression.split(" ")
        let result = Number(token[0])
        for(let i =1; i <token.length; i +=2)
        {
            const op = token[i];
            const nextNum = Number(token[i+1]);
            if(op === "+")
            {
                result += nextNum;
            }
            else if(op === "-")
            {
                result -= nextNum;
            }
            else if(op === "*")
            {
                result *= nextNum;
            }
            else if(op === "/")
            {
                if(nextNum === 0)
                {
                    this.currentValue = "Error";
                    return;
                }
                result /= nextNum;
            }
            else if(op === "%")
            {
                if(nextNum === 0) 
                {
                    this.currentValue = "Error";
                    return;
                }
                result %= nextNum;
            }
        }
        this.currentValue = result.toString();
        this.expression = result.toString();
    }
    clear()
    {
        this.currentValue = "0";
        this.expression = "";
    }
    delete()
    {
        if(this.expression.length >0)
        {
            this.expression = this.expression.slice(0, -1).trim();    
        }
        this.currentValue = this.expression || "0";
    }
}