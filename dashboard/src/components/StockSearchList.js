import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import {
  Box,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";

const StockSearchList = ({
  endpoint = "http://localhost:8080/stocks",
  onSelectStock,
  handleIsBuyActive
}) => {
  const [stocks, setStocks] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    axios.get(endpoint).then((res) => {
      setStocks(res.data);
    });
  }, [endpoint]);

  const filteredStocks = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return stocks;

    return stocks.filter(
      (stock) =>
        stock.symbol?.toLowerCase().includes(q) ||
        stock.name?.toLowerCase().includes(q) ||
        stock.exchange?.toLowerCase().includes(q),
    );
  }, [stocks, query]);

  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <h3 className="title" style={{ margin: 0 }}>
          Stocks ({filteredStocks.length})
        </h3>

        <TextField
          size="small"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search symbol or company..."
          sx={{ width: 280, maxWidth: "100%" }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
              endAdornment: query ? (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    aria-label="Clear search"
                    onClick={() => setQuery("")}
                  >
                    <ClearIcon fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ) : null,
            },
          }}
        />
      </Box>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Company</th>
              <th>Exch.</th>
              <th>LTP</th>
              <th>Chg.</th>
              <th>Chg. %</th>
              <th>Volume</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStocks.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  style={{ textAlign: "center", padding: "16px" }}
                >
                  <Typography variant="body2" color="text.secondary">
                    No matching stocks found
                  </Typography>
                </td>
              </tr>
            ) : (
              filteredStocks.map((stock, index) => {
                const isProfit = (stock.change ?? 0) >= 0;
                const chgClass = isProfit ? "profit" : "loss";

                return (
                  <tr
                    key={stock._id || stock.symbol || index}
                    onClick={() => onSelectStock?.(stock)}
                    style={{ cursor: onSelectStock ? "pointer" : "default" }}
                  >
                    <td>{stock.symbol}</td>
                    <td>{stock.name}</td>
                    <td>{stock.exchange}</td>
                    <td>{stock.price?.toFixed(2)}</td>
                    <td className={chgClass}>
                      {isProfit
                        ? `+${stock.change?.toFixed(2)}`
                        : stock.change?.toFixed(2)}
                    </td>
                    <td className={chgClass}>
                      {isProfit
                        ? `+${stock.changePercent?.toFixed(2)}%`
                        : `${stock.changePercent?.toFixed(2)}%`}
                    </td>
                    <td>{stock.volume?.toLocaleString("en-IN")}</td>
                    <td onClick={handleIsBuyActive}><button className="buy" >Buy</button></td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default StockSearchList;
