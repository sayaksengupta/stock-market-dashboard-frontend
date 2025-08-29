# Stock Dashboard Frontend

Real-time stock market dashboard built with React and Vite.

## Setup
1. Clone repo: `git clone <repo-url>`
2. Install dependencies: `npm install`
3. Start backend (`stock-dashboard-backend`): `cd ../stock-dashboard-backend && npm run dev`
4. Start frontend: `npm run dev` (runs on http://localhost:5173)
5. Run tests: `npm test`

## Architecture
- **Framework**: React (Vite) with hooks for state management.
- **Components**:
  - `App`: Manages WebSocket connection, state, and layout.
  - `StockList`: Displays real-time stock data with color-coded changes.
  - `StockChart`: Renders interactive historical price charts (Chart.js).
  - `SymbolInput`: Form for adding symbols and setting refresh intervals.
- **Real-Time**: Socket.io-client for WebSocket updates from backend.
- **Charts**: Chart.js (via react-chartjs-2) with tooltips.
- **Styling**: Bootstrap 5 for responsive design, custom CSS for polish.
- **Testing**: Vitest with React Testing Library.

## Features
- Add/remove stock symbols via intuitive form (auto-uppercase, duplicate prevention).
- Real-time price updates via WebSockets (backend polls every 5s).
- Color-coded price changes (green for positive, red for negative).
- Interactive line charts with tooltips showing date and price.
- Responsive design (mobile, tablet, desktop).
- Error handling (duplicate symbols, API failures, connection issues) with alerts.
- Loading states with spinners.

## Testing
- Run `npm test` for unit tests (StockList, SymbolInput, StockChart).
- Tests cover rendering, user interactions (add/remove stocks, select interval), and error states.
- Coverage: `npm test -- --coverage` (reports in `coverage/`).

## Considerations
- **Backend Dependency**: Requires backend at `http://localhost:5000`.
- **Update Interval**: Controls historical data refresh (backend polling fixed at 5s).
- **API Limits**: Backend caching mitigates Alpha Vantage rate limits.
- **Security**: No auth per task scope; backend README suggests JWT/API key for production.
- **Performance**: Vite for fast dev/build; WebSockets for efficient updates.

## Challenges/Solutions
- **Intuitive UI**: Bootstrap cards, badges, and icons (Trash, PlusCircle) for clarity. Error alerts are dismissible.
- **Responsive Design**: Grid system stacks form and list on mobile; charts resize dynamically.
- **Error Handling**: Alerts for duplicates, connection issues; spinners for loading.
- **Chart Interactivity**: Tooltips show date and price; smooth line curves for readability.

## Running Locally
1. Ensure backend is running (`npm run dev` in backend folder).
2. Run `npm run dev` and open `http://localhost:5173`.
3. Add symbols (e.g., AAPL), view real-time updates, click for charts.
4. Test responsiveness: Use browser dev tools (mobile view).
5. Run tests: `npm test`.

## Troubleshooting
- **Connection Issues**: Ensure backend runs at `http://localhost:5000`. Check console for errors.
- **API Errors**: Verify backend `.env` has valid Alpha Vantage key. Tests use mocks.
- **Vite Errors**: Ensure Node.js ≥ 18. Re-run `npm install` if issues occur.