import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [exchangeRate, setExchangeRate] = useState(0);
  const [result, setResult] = useState(0);

  // Fetch exchange rate
  useEffect(() => {
    const fetchRate = async () => {
      try {
        const res = await axios.get(
          `https://open.er-api.com/v6/latest/${fromCurrency}`
        );

        if (res.data && res.data.rates) {
          setExchangeRate(res.data.rates[toCurrency]);
        }
      } catch (error) {
        console.error("API Error:", error);
      }
    };

    fetchRate();
  }, [fromCurrency, toCurrency]);

  // Convert ONLY on button click
  const handleConvert = () => {
    if (exchangeRate) {
      setResult((amount * exchangeRate).toFixed(2));
    }
  };

  //  Swap currencies
  const handleSwap = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
  };

  return (
    <div className="App">
      <h1 className="heading">Currency Converter</h1>

      <div className="container">
        {/* Amount */}
        <div>
          <p>Amount</p>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
          />
        </div>

        {/* From */}
        <div className="middle">
          <p>From</p>
          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
          >
            <option value="USD">USD</option>
            <option value="INR">INR</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
            <option value="JPY">JPY</option>
          </select>
        </div>

        {/* Swap */}
        <div className="switch" onClick={handleSwap}>
          ⇄
        </div>

        {/* To */}
        <div className="right">
          <p>To</p>
          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
          >
            <option value="INR">INR</option>
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
            <option value="JPY">JPY</option>
          </select>
        </div>
      </div>

      {/* Convert Button */}
      <button onClick={handleConvert}>Convert</button>

      {/* Result */}
      <div className="result">
        <h3>Converted Amount:</h3>
        <p>
          {amount} {fromCurrency} = {result} {toCurrency}
        </p>
      </div>
    </div>
  );
}

export default App;