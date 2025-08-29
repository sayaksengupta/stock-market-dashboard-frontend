import { render, screen, waitFor } from "@testing-library/react";
import { describe, test, vi, expect } from "vitest";
import StockChart from "../components/StockChart";
import axios from "axios";

vi.mock("axios");

describe("StockChart", () => {
  test("shows loading spinner initially", () => {
    render(<StockChart symbol="AAPL" updateInterval={5000} />);
    expect(screen.getByRole("status", { hidden: true })).toBeInTheDocument();
  });

  test("shows error on fetch failure", async () => {
    axios.get.mockRejectedValueOnce(new Error("Fetch error"));
    render(<StockChart symbol="AAPL" updateInterval={5000} />);
    expect(
      await screen.findByText(/Failed to load historical data/)
    ).toBeInTheDocument();
  });

  test("renders chart on successful fetch", async () => {
    axios.get.mockResolvedValueOnce({
      data: [{ date: "2025-08-30", price: "150.00" }],
    });
    render(<StockChart symbol="AAPL" updateInterval={5000} />);
    await waitFor(
      () =>
        expect(screen.getByText("AAPL Historical Prices")).toBeInTheDocument(),
      { timeout: 2000 }
    );
  });
});
