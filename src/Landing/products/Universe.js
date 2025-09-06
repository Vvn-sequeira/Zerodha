import React from 'react';
import { Link } from 'react-router-dom';

function Universe() {
    return (
         <div className='container pt-5 '>
            <div className='text-center pt-5'>
            <h1>The Zerodha Universe</h1>
            <p>Extend your trading and investment experience even further with our partner platforms</p>
            </div>
          <div className='row text-center pt-5'>
            <div className='col-4'>
                <img src='images/smallcaseLogo.png'></img>
                <p className= "text-muted " style={{fontSize: "12px"}}>Thematic investment platform </p>
            </div>
            <div className='col-4'>
            <img src='images/streakLogo.png' style={{width: "150px "}}></img>
            <p className= "text-muted " style={{fontSize: "12px"}}>Algo & strategy platform</p>
            </div>
            <div className='col-4'>
            <img src='images/sensibullLogo.svg'  style={{width: "180px "}}></img>
            <p className= "text-muted " style={{fontSize: "12px"}}>Options trading platform </p>
            </div>
          </div>

          <div className='row text-center pt-5'>
            <div className='col-4'>
                <img src='images/zerodhaFundhouse.png'  style={{width: "180px "}}></img>
                <p className= "text-muted " style={{fontSize: "12px"}}>Asset management </p>
            </div>
            <div className='col-4'>
            <img src='images/goldenpiLogo.png' style={{width: "160px "}}></img>
            <p className= "text-muted " style={{fontSize: "12px"}}>Bonds trading platform</p>
            </div>
            <div className='col-4'>
            <img src='images/dittoLogo.png'  style={{width: "130px "}}></img>
            <p className= "text-muted " style={{fontSize: "12px"}}>Thematic investment platform </p>
            </div>
          </div>
        <div className=' pt-4 pb-5 text-center'>
            <Link to={"/signup"} className='btn btn-primary'  style={{width: "150px "}} > Sign up Now</Link>
        </div>

         </div>
         );
}

export default Universe;