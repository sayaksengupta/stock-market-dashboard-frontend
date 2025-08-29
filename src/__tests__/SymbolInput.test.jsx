import { render, screen, fireEvent } from '@testing-library/react';
import { describe, test, vi, expect } from 'vitest';
import SymbolInput from '../components/SymbolInput';

describe('SymbolInput', () => {
  const addStock = vi.fn();
  const setUpdateInterval = vi.fn();

  test('renders form correctly', () => {
    render(<SymbolInput addStock={addStock} updateInterval={5000} setUpdateInterval={setUpdateInterval} />);
    expect(screen.getByPlaceholderText(/Enter stock symbol/)).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toHaveValue('5000');
  });

  test('adds stock on form submit', () => {
    render(<SymbolInput addStock={addStock} updateInterval={5000} setUpdateInterval={setUpdateInterval} />);
    const input = screen.getByPlaceholderText(/Enter stock symbol/);
    fireEvent.change(input, { target: { value: 'aapl' } });
    fireEvent.submit(input.closest('form'));
    expect(addStock).toHaveBeenCalledWith('AAPL');
    expect(input).toHaveValue('');
  });

  test('updates interval on select change', () => {
    render(<SymbolInput addStock={addStock} updateInterval={5000} setUpdateInterval={setUpdateInterval} />);
    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: '10000' } });
    expect(setUpdateInterval).toHaveBeenCalledWith(10000);
  });
});