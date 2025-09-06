import React from 'react';

function Brokerage() {
    return (
        <div className="container border-top ">

        <div className="row  mt-5  fs-6 p-5 " >
          <div className="col-8 mt-4 mb-5 ">
             <a href='#' className='text-decoration-none'> <h3 className='fs-5  text-center mb-5'>Brokerage calculator</h3></a>   
             <ul>
                <li> Call & Trade and RMS auto-squareoff: Additional charges of 250 + GST per order.</li>
                <li> Digital contract notes will be sent via e-mail.</li>
                <li> Physical copies of contract notes, if required, shall be charged 220 per contract note. Couner charges apply.</li>
                <li> For NRI account (non-PIS). 0.5% or 2100 per executed order for equity (whichever is lower).</li>
                <li> For NRI account (PIS), 0.5% or ? 200 per executed order for equity (whichever is lower).</li>
                <li> If the account is in debit balance, any order placed will be charged per executed order instead of per executed order</li>
             </ul>


          </div>
          <div className="col-4 mt-4 ">
        <a href='#' className='text-decoration-none'> <h3  className='fs-5   text-center mb-5'>List of charges</h3></a> 
          </div>
        
      </div>
      </div>
    );
}

export default Brokerage;