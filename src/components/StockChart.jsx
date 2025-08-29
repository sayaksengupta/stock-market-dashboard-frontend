import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend, Filler } from 'chart.js';
import Spinner from 'react-bootstrap/Spinner';
import Alert from 'react-bootstrap/Alert';
import Card from 'react-bootstrap/Card';

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend, Filler);

const StockChart = ({ symbol, updateInterval }) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/stocks/history/${symbol}`);
        setHistory(response.data);
      } catch (err) {
        setError('Failed to load historical data. Try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
    const intervalId = setInterval(fetchHistory, updateInterval);

    return () => clearInterval(intervalId);
  }, [symbol, updateInterval]);

  if (loading) return <Spinner animation="border" role="status" className="d-block mx-auto mt-4" />;
  if (error) return <Alert variant="danger" className="mt-4">{error}</Alert>;

  const data = {
    labels: history.map((d) => d.date),
    datasets: [
      {
        label: `${symbol} Price`,
        data: history.map((d) => parseFloat(d.price)),
        borderColor: '#0d6efd',
        backgroundColor: 'rgba(13, 110, 253, 0.2)',
        fill: true,
        tension: 0.3,
        pointRadius: 3,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      tooltip: {
        mode: 'index',
        intersect: false,
        callbacks: {
          label: (context) => `Price: $${context.parsed.y.toFixed(2)} on ${context.label}`,
        },
      },
    },
    scales: {
      x: { title: { display: true, text: 'Date' } },
      y: { title: { display: true, text: 'Price ($)' } },
    },
  };

  return (
    <Card className="mt-4 shadow-sm">
      <Card.Header>{symbol} Historical Prices</Card.Header>
      <Card.Body>
        <Line data={data} options={options} />
      </Card.Body>
    </Card>
  );
};

export default StockChart;