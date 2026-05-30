# Poll Dashboard - Chart.js Integration with useEffect

A dynamic voting dashboard that integrates the raw Chart.js
library into a React lifecycle using useEffect. Demonstrates
how to bridge React with non-React vanilla JavaScript libraries.

## Author
- Eric Cashman
- AD312

## Built With
- React
- Vite
- JavaScript (ES6+)
- Chart.js

## How to Run

1. Clone the repository:
   git clone https://github.com/Eric-Cashman/poll-dashboard-app.git

2. Navigate into the project folder:
   cd poll-dashboard-app

3. Install dependencies:
   npm install

4. Start the development server:
   npm run dev

5. Open your browser and go to:
   http://localhost:5173

## 🎯 Features

- **Live bar chart**: Chart.js bar chart updates in real time
  as users vote
- **Vote buttons**: Click any framework button to cast a vote
- **Leader banner**: Shows current leading framework
- **Vote counter**: Each button shows its current vote count
- **Reset**: Clear all votes back to zero
- **Cleanup**: Chart destroyed on unmount preventing memory leaks

## Test Cases

### Normal Cases
1. **Vote for React**: Click React, bar chart updates to show 1 vote
2. **Multiple frameworks**: Vote for several frameworks, all bars update
3. **Multiple votes**: Click React 3 times, bar grows taller each click

### Edge Cases
4. **Reset votes**: Click Reset, all bars return to zero
5. **Leader banner**: Vote more for one framework, banner shows winner
6. **Tie**: Give two frameworks same votes, banner shows first winner

## Concepts Demonstrated

- useRef for storing Chart.js instance between renders
- Imperative instantiation inside useEffect
- State synchronization by mutating chart data and calling update()
- Cleanup function calling destroy() on unmount
- Bridging React virtual DOM with vanilla JavaScript libraries