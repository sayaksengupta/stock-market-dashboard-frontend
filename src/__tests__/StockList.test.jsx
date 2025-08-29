import { render, screen, fireEvent } from '@testing-library/react';
import { describe, test, vi, expect } from 'vitest';
import StockList from '../components/StockList';

describe('StockList', () => {
  const stocks = [
    { symbol: 'AAPL', price: '150.00', change: '5.00', percentChange: '3.45' },
    { symbol: 'MSFT', price: '300.00', change: '-2.00', percentChange: '-0.67' },
  ];
  const removeStock = vi.fn();
  const selectStock = vi.fn();

  test('renders stock list correctly', () => {
    render(<StockList stocks={stocks} removeStock={removeStock} selectStock={selectStock} />);
    expect(screen.getByText(/AAPL: \$150.00/)).toBeInTheDocument();
    expect(screen.getByText(/MSFT: \$300.00/)).toBeInTheDocument();
  });

  test('shows empty message when no stocks', () => {
    render(<StockList stocks={[]} removeStock={removeStock} selectStock={selectStock} />);
    expect(screen.getByText(/No stocks added/)).toBeInTheDocument();
  });

  test('calls selectStock on stock click', () => {
    render(<StockList stocks={stocks} removeStock={removeStock} selectStock={selectStock} />);
    fireEvent.click(screen.getByText(/AAPL: \$150.00/));
    expect(selectStock).toHaveBeenCalledWith('AAPL');
  });

  test('calls removeStock on button click', () => {
    render(<StockList stocks={stocks} removeStock={removeStock} selectStock={selectStock} />);
    fireEvent.click(screen.getAllByTitle('Remove stock')[0]);
    expect(removeStock).toHaveBeenCalledWith('AAPL');
  });
});