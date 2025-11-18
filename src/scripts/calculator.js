export class Calculator
{
    constructor()
    {
        this.currentValue = "0";
        this.expression = "";
        this.powered = false;
        this.operators = ["+", "-", "*", "/", "%"];
        
    }
    inputNumber(number)
    {
        //limit input length
        if(this.expression.length >15) return;

        // Prevent multiple decimals in a single number
        if(number === ".")
        {
            const parts = this.expression.split(" ")
            const currentNumber = parts[parts.length -1];
            if(currentNumber.includes(".")) return;

            if(currentNumber === "" || isNaN(currentNumber))
            {
                number = "0."
            }
        }

        // Prevent leading zeros
        if(number === "0" && this.expression ==="0") return;

        // Append number
        if(this.expression === "0" && number !== "0") this.expression = number;

        // Append number normally
        else 
        {
            this.expression += number;     
        }

        // Update current value
        this.currentValue = this.expression || "0";
    }


    inputOperator(operator)
    {
        if(this.expression === "" || this.expression ==="0")
        {
            // Allow negative sign at the start
            if(operator === "-")
            {
                this.expression = "-";
                this.currentValue = this.expression;
                return;
            }

            // if not negative sign, but other operator, set expression to "0 operator"
            else 
            {
                this.expression = `0 ${operator} `;
                this.currentValue = this.expression;
                return;
            }
        }

        // Prevent consecutive operators
        const lastChar = this.expression.trim().slice(-1);

        // Allow negative sign after an operator
        if(this.operators.includes(lastChar)) 
        {
            if(operator === "-" && lastChar !== "-")
            {
                this.expression +=operator;
                this.currentValue = this.expression;
                return;
            }
            return;
        }
        // Append operator with spaces
        this.expression += ` ${operator} `
        this.currentValue = this.expression;
    }


    calculate()
    {
        // Basic validation
        if(!this.expression) return;

        // Prevent calculation if last token is an operator
        const lastToken = this.expression.trim().split(" ").pop();
        if(this.operators.includes(lastToken) || lastToken === "") return;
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
                    this.expression = "";
                    return;
                }
                result /= nextNum;
            }
            else if(op === "%")
            {
                if(nextNum === 0) 
                {
                    this.currentValue = "Error";
                    this.expression = "";
                    return;
                }
                result %= nextNum;
            }
        }
        result = parseFloat(result.toFixed(10));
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
            if(this.expression.endsWith(" "))  
                {
                    this.expression = this.expression.slice(0, -3);
                }  
            else 
            {
                this.expression = this.expression.slice(0, -1);
            }
        }
        this.currentValue = this.expression || "0";
    }
    togglePower()
    {
        this.powered = !this.powered
        if(this.powered)
        {
            this.currentValue = "0";
            this.expression =""
        }
        else
        {
            this.currentValue="";
            this.expression=""
        }
    }
}