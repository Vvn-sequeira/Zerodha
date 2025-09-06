import React from 'react';

function Team() {
    return ( 
        <div className="container border-top ">
      <div className="row mb-5">
        <h1 className=" text-center  pt-5">
         People
        </h1>
      </div>

      <div className="row  mt-5 text-muted  fs-6 p-5" style={{lineHeight: "1.9"}}>
        <div className="col-6 mt-4 text-center  ">
          <img src='images/nithinkamath.jpg' style={{borderRadius: "100%", width: "40%", marginBottom: "36px "}}></img>
          <h4>Nithin kamath</h4>
          <h5>Founder , CEO </h5>
        </div>

        <div className="col-6 mt-4">
      
        <p>Nithin bootstrapped and founded Zerodha in 201Ø to overcome the
hurdles he faced during his decade tong stint as a trader. Today,
Zerodha has changed the landscape of the Indian broking industry. </p>  <p> He
is a member of the SEBI Secondary Market Advisory Committee (SMAC) and
the Market Data Advisory Committee (MDAC).</p>  <p>Playing basketball is his
zen. <br></br>Connect on <a href='#' className='text-decoration-none'> Homepage / TradingQnA / Twitter</a> </p>

        </div>

      </div>
    </div>
    );
}

export default Team;