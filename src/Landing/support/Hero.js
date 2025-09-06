import React from 'react';
import "../css/support.css"
function Hero() {
    return ( 
        <section className='container-fluid' id='supportHero'>
          <div className=' p-5  ' id='supportTitle' >
            <h3>Support Portal</h3>
            <a href=''>Track Tickets</a>
           </div>
        <div className='container'>
        <div className='row p-5 mb-5'>
               <div className='col-6   mb-5 '>
                <h4>Search for an answer or browse help <br></br> topics to create a ticket</h4>
                <input placeholder='Eg: how do i activate F&O, why is my order getting rejected..'/>
                <br></br>
                <a href='#'>Track account Opening</a>
                <a href='#'>Track segment activation</a>
                <a href='#'>Intraday margins</a>
                <a href='#'>Kite user manual</a>
               </div>
               <div className='col-6 ' id='featured'>
                <h1 className='fs-3 mb-4'>Featured</h1>
                <a href='#'>Current Takeovers and Delisting
                — January 2024</a>
                <a href='#'>. Letest Intraday leverage - MIS & CO </a>
               </div>
           </div>
        </div>
        </section>
     );
}

export default Hero ;