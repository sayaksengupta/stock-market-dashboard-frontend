import React from "react";
import ListGroup from "react-bootstrap/ListGroup";
import Badge from "react-bootstrap/Badge";
import { Trash } from "react-bootstrap-icons";

const StockList = ({ stocks, removeStock, selectStock }) => {
  return (
    <ListGroup className="mb-4 shadow-sm">
      {stocks.length === 0 ? (
        <ListGroup.Item className="text-center text-muted">
          No stocks added. Enter a symbol above to start.
        </ListGroup.Item>
      ) : (
        stocks.map((stock) => (
          <ListGroup.Item
            key={stock.symbol}
            className="d-flex justify-content-between align-items-center"
            onClick={() => selectStock(stock.symbol)}
            action
          >
            <span>
              {stock.symbol}: ${stock.price}{" "}
              <Badge bg={parseFloat(stock.change) >= 0 ? "success" : "danger"}>
                {stock.change} ({stock.percentChange}%)
              </Badge>
            </span>
            <span
              className="text-danger"
              style={{ cursor: "pointer", padding: "0.25rem 0.5rem" }}
              onClick={(e) => {
                e.stopPropagation();
                removeStock(stock.symbol);
              }}
              title="Remove stock"
            >
              <Trash />
            </span>
          </ListGroup.Item>
        ))
      )}
    </ListGroup>
  );
};

export default StockList;
