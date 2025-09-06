import React from "react";

function Hero() {
  return (
    <div className="container ">
      <div className="row mb-5 border-bottom text-center ">
        <h1 className="fs-2 text-center mt-5 pt-5 ">Pricing</h1>
        <p className="mb-5">
          Free equity investment and flat 20rs traday and F&Q trades
        </p>
      </div>

      <div className="row  mt-5  fs-6 p-5" style={{ lineHeight: "1.9" }}>
        <div className="col-4 mt-4 text-center">
          <img src="/images/pricingEquity.svg"></img>
          <h3>Free equity delivery</h3>
          <p className="text-muted">
            All equity delivery investments (NSE, BSE), are absolutely free — ?
            O brokerage.
          </p>
        </div>
        <div className="col-4 mt-4  text-center">
          <img src="/images/intradayTrades.svg"></img>
          <h3>intraday and F&O trades</h3>
          <p className="text-muted">
            Flat Rs. 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades.
          </p>
        </div>
        <div className="col-4 mt-4  text-center">
          <img src="/images/pricingEquity.svg"></img>
          <h3>Free direct MF</h3>
          <p className="text-muted">All equity delivery investments (NSE, BSE), are absolutely free
          Ø brokerage.</p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
