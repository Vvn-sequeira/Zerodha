import React from 'react';
import  "../css/Education.css";
function Education() {
    return ( 
   <div className='conta'>
      <div className='container '>
        <div className='row'>
            <div className='col-6'>
                <img src='images/education.svg' style={{width: "80%"}}></img>
            </div>

            <div className='col-6'>
                <h2 className = 'mb-4'>Free and open market Education</h2>
                <p className='mb-3'>Varsity, the largest online stock market education book in the world
                covering everything from the basics to advanced trading.</p>
                <a className='mb-5'href=''>Versity </a>

                <p className='mb-3 mt-4'>TradingQ&A, the most active trading and investment community in
                India for all your market related queries.</p>
                <a className='mb-2' href=''>TradingQ&A  </a>
            </div>
        </div>
    </div> 
   </div>
 );
}

export default Education;