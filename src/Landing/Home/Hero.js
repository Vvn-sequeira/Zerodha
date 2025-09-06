import React from 'react';
import "../css/HomeHero.css"
import { Link } from 'react-router-dom';
function Hero() {
    return ( 
    <div className='container p-1  '>
        <div className='row text-center'>
            <img src='images/homeHero.png' alt='Hero Image' className='mb-5 image' ></img>

            <h1 className='mt-5 '>Invest in everything</h1>
            <p>
            Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.
            </p>
            <button className='p-2 btn btn-primary fs-5 mb-5'  style={{width : "30%" , margin: "auto" }}>Sign up for free</button>
        </div>
    </div>
  );
}

export default Hero;