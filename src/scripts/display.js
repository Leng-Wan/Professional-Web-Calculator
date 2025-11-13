export class Display {
    constructor() {
        this.prev = document.getElementById("displayPrevious");
        this.cur = document.getElementById("displayCurrent");
    }
    
    updateCurrent(value) {
        this.cur.textContent = value;
    }
    
    updatePrevious(value) {
        this.prev.textContent = value;
    }
    
    clear() {
        this.prev.textContent = "";
        this.cur.textContent = "0";
    }
}