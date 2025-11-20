# Calculator Web Application

A fully functional calculator web application built with vanilla JavaScript, featuring a clean UI and comprehensive test coverage.

## Features

- Basic arithmetic operations (addition, subtraction, multiplication, division, modulo)
- Operation chaining support
- Decimal number support
- Error handling (division by zero)
- Power on/off functionality
- Delete and clear operations
- Keyboard support
- Responsive design
- Accessible UI with semantic HTML

##  Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Styling with modern features
- **JavaScript (ES6+)** - Vanilla JS with modular architecture
- **Vite** - Build tool and development server
- **Vitest** - Testing framework
- **jsdom** - DOM testing environment

## 📦 Project Structure
```
calculator-project/
├── __tests__/           # Test files
│   ├── calculator.test.js
│   ├── display.test.js
│   └── eventHandler.test.js
├── calculator.js        # Calculator logic
├── display.js          # Display management
├── eventHandler.js     # Event handling
├── main.js            # Application entry point
├── index.html         # HTML structure
├── style.css          # Styling
└── vitest.config.js   # Test configuration
```

## 🧪 Testing

This project includes comprehensive automated testing:

- **38 test cases** covering all functionality
- **100% function coverage**
- **100% line coverage**
- **94.77% statement coverage**

### Run Tests
```bash
# Run tests
npm test

# Run tests with coverage report
npm test -- --coverage
```

## 🚦 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm

### Installation

1. Clone the repository
```bash
git clone [your-repo-url]
cd calculator-project
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

### Build for Production
```bash
npm run build
```

## 💡 How to Use

1. Click the **Power** button to turn on the calculator
2. Enter numbers and operators
3. Press **=** to calculate
4. Use **C** to clear or **DEL** to delete last input
5. Click **Power** again to turn off

##  Learning Objectives

This project demonstrates:

- Modular JavaScript architecture with ES6 classes
- Separation of concerns (Calculator logic, Display, Event handling)
- Test-Driven Development practices
- DOM manipulation
- Event handling
- Git workflow with meaningful commits

## 📝 License

This project is open source and available for educational purposes.

## 👤 Author

**Wan**
- Portfolio: [your-portfolio-url]
- GitHub: [@your-github]
