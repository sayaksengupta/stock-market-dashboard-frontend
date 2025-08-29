import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import Container from 'react-bootstrap/Container';
import Alert from 'react-bootstrap/Alert';
import StockList from './components/StockList';
import StockChart from './components/StockChart';
import SymbolInput from './components/SymbolInput';
import './App.css';

const socket = io(import.meta.env.VITE_BACKEND_URL, { reconnectionAttempts: 5 });

const App = () => {
  const [stocks, setStocks] = useState([]);
  const [selectedSymbol, setSelectedSymbol] = useState(null);
  const [updateInterval, setUpdateInterval] = useState(5000);
  const [error, setError] = useState(null);

  useEffect(() => {
    socket.on('stockUpdate', (data) => {
      setStocks((prev) =>
        prev.map((stock) =>
          stock.symbol === data.symbol ? { ...stock, ...data } : stock
        )
      );
    });

    socket.on('connect_error', () => setError('Failed to connect to backend. Please check server.'));

    return () => {
      socket.off('stockUpdate');
      socket.off('connect_error');
    };
  }, []);

  const addStock = (symbol) => {
    symbol = symbol.toUpperCase();
    if (!stocks.find((stock) => stock.symbol === symbol)) {
      socket.emit('subscribe', [symbol]);
      setStocks([...stocks, { symbol, price: 'Loading...', change: 0, percentChange: '0.00' }]);
      setError(null);
    } else {
      setError('Symbol already added.');
    }
  };

  const removeStock = (symbol) => {
    socket.emit('unsubscribe', [symbol]);
    setStocks(stocks.filter((stock) => stock.symbol !== symbol));
    if (selectedSymbol === symbol) setSelectedSymbol(null);
  };

  return (
    <Container className="my-4">
      <h1 className="text-center mb-4">Real-Time Stock Dashboard</h1>
      {error && <Alert variant="danger" onClose={() => setError(null)} dismissible>{error}</Alert>}
      <SymbolInput addStock={addStock} updateInterval={updateInterval} setUpdateInterval={setUpdateInterval} />
      <StockList stocks={stocks} removeStock={removeStock} selectStock={setSelectedSymbol} />
      {selectedSymbol && <StockChart symbol={selectedSymbol} updateInterval={updateInterval} />}
    </Container>
  );
};

export default App;