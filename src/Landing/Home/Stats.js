import React from 'react';
import "../css/Stats.css" ;
function Stats() {
    return ( 
    <div className='cont p-5'>
       <div className='row content'>
          <div className='col-6'>
         <h1 className='mb-5'>Trust with confidence</h1>
         
         <h2>Customer-first always</h2>
         <p className='text-muted' >That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments and contribute to 15% of daily retail exchange volumes in India.</p>

         <h2>No spam or gimmicks</h2>
         <p className='text-muted'>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like.</p>

         <h2>The Zerodha universe</h2>
         <p className='text-muted'>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>

         <h2>Do better with money</h2>
         <p className='text-muted'>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
          </div>
          <div className='col-6  image'>
            <img src='images/ecosystem.png' style={{width: "75%"}}></img>
            <div className='p-4 text-center '>
               <a href='' className='mx-5 text-decoration-none' >Explore our products </a>
               <a href='' className='mx-4 text-decoration-none'> Try Kite </a>
            </div>
          </div>
       </div>
    </div>  
);
}

export default Stats;