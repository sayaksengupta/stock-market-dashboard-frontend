import React, { useState } from 'react';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { PlusCircle } from 'react-bootstrap-icons';

const SymbolInput = ({ addStock, updateInterval, setUpdateInterval }) => {
  const [symbol, setSymbol] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (symbol.trim()) {
      addStock(symbol);
      setSymbol('');
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="mb-4">
      <Row className="align-items-end g-3">
        <Col xs={12} md={6}>
          <Form.Control
            type="text"
            placeholder="Enter stock symbol (e.g., AAPL)"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value.toUpperCase())}
            required
          />
        </Col>
        <Col xs={12} md={3}>
          <Form.Select
            value={updateInterval}
            onChange={(e) => setUpdateInterval(Number(e.target.value))}
          >
            <option value={5000}>5 seconds</option>
            <option value={10000}>10 seconds</option>
            <option value={30000}>30 seconds</option>
          </Form.Select>
        </Col>
        <Col xs={12} md={3}>
          <Button variant="primary" type="submit" className="w-100">
            <PlusCircle className="me-2" /> Add Stock
          </Button>
        </Col>
      </Row>
    </Form>
  );
};

export default SymbolInput;