import React from 'react';

function Ticket() {
    return ( 
        <div className="container ">
        <div className="row mb-1">
          <h1 className="fs-4  mt-5">
            To create a ticket , select a relevant topic
          </h1>
          <div className='col-4 p-5 mb-1 '>
            <h4 className='fs-4 text-center' style={{marginLeft: "-100px"}}><i class="fa-solid fa-arrow-up-from-bracket mx-3"></i>Account Opening</h4>
            <ul className="mt-5 text-start" style={{textAlign: "left"}}>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Online Account Opening</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Offline Account Opening</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Company, Partnership and HUF Account
                Opening</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>NRI Account Opening</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Charges at Zerodha</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Zerodha IDFC FIRST Bank 3-in-l Account</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Getting Started</li></a>
                
            </ul>
          </div>
          <div className='col-4 p-5 mb-1'>
            <h4 className='fs-4 text-center' style={{marginLeft: "-50px"}}><i class="fa-solid fa-arrow-up-from-bracket mx-3"></i>Your Zerodha Account</h4>
            <ul className="mt-5 text-start" style={{textAlign: "left"}}>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Login Credentials</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Account Modification and Segment Addition</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li> DP ID and bank details</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Your Profile</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Transfer and conversion of shares</li></a>
            </ul>
          </div>
          <div className='col-4 p-5 mb-1'>
            <h4 className='fs-4 text-center' style={{marginLeft: "-112px"}}><i class="fa-solid fa-arrow-up-from-bracket mx-3"></i>Account Opening</h4>
            <ul className="mt-5 text-start" style={{textAlign: "left"}}>
                <a href='#'  className='text-decoration-none list-unstyled '> <li> Margin/leverage, Product and Order types</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Kite Web and Mobile</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Trading FAQs</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Corporate Actions</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Sentinel</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Kite API</li></a>
                
            </ul>
          </div>
        </div>


        <div className="row mb-5 " >
          <div className='col-4 p-5 mb-4 '>
            <h4 className='fs-4 text-center' style={{marginLeft: "-222px"}}><i class="fa-solid fa-money-bill mx-3"></i>Funds</h4>
            <ul className="mt-5 text-start" style={{textAlign: "left"}}>
                <a  href='#'  className='text-decoration-none list-unstyled '> <li>Adding Funds</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Fund Withdrawal</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>eMandates</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Adding Bank Accounts</li></a>
            </ul>
          </div>
          <div className='col-4 p-5 mb-4'>
            <h4 className='fs-4 text-center'  style={{marginLeft: "-220px"}}><i class="fa-solid fa-terminal mx-3"></i>Console</h4>
            <ul className="mt-5 text-start" style={{textAlign: "left"}}>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Reports</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Ledger</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li> Portfolio</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>60 Day Challenge</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>IPO</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Referral Program</li></a>
            </ul>
          </div>
          <div className='col-4 p-5 mb-4'>
            <h4 className='fs-4 text-center '  style={{marginLeft: "-222px"}}><i class="fa-solid fa-coins mx-3"></i>Coin</h4>
            <ul className="mt-5 text-start" style={{textAlign: "left"}}>
                <a href='#'  className='text-decoration-none list-unstyled '> <li> Understanding Mutual Funds</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>About Coin</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Buying and Selling through Coin</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Starting an SIP</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Managing your Portfolio</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Coin App</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Moving to Coin</li></a>
                <a href='#'  className='text-decoration-none list-unstyled '> <li>Government Securities</li></a>
                
            </ul>
          </div>
        </div>
        </div>
     );
}

export default Ticket;