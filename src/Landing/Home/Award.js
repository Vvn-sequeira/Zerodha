import React from 'react';
import "../css/Award.css";
function Awards() {
    return (
        <div className='box'>
             <div className='container mt-5'>
            <div className='row '>
                <div className='col-6'>
                    <img src='images/largestBroker.svg' className='image'></img>
                </div>
                <div className='col-6'>
               <h1 className='mb-5'>Largest stock broker in India</h1>
               <p className=''>2+ millions Zerodha clients contribute to over 15% of lal retail order volumes in India daily by trading and investing in : </p>
                <div className='row'>
                    <div className='col mt-3 '>
                        <ul className=''>
                            <li>Futures and Options</li>
                            <li>Commodity derivatives</li>
                            <li>Currency derivatives</li>
                        </ul>
                    </div>
                    <div className='col mt-3 '>
                    <ul>
                            <li> Stock & IPOs </li>
                            <li>Direct mutual funds</li>
                            <li>Bonds and Governament</li>
                    </ul>
                    </div>
                </div>
                <img className='mt-5' src='images/pressLogos.png' style={{width : "80%"}}></img>

                </div>
              
            </div>
         </div> 
        </div>
         );
}

export default Awards;