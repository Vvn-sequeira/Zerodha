import React from 'react';

function Leftimg({imgUrl , productName , productDescription , tryDemo , learnMore , googlePlay , appStore }) {
    return ( 
   
         <h1 className='container'>
            <div className='row mt-5 mb-5'>
                <div className='col-6 '>
                    <img src={imgUrl}></img>
                </div>
                <div className='col-6 mt-5'>
                    <h1 className='' style={{marginLeft: "12px "}}>{productName}</h1>
                    <p className='fs-5 ' style={{fontWeight:"400"}}>{productDescription}</p>
                   <div className='fs-5 mb-3'>
                       <a href={tryDemo} style={{marginLeft: "10px "}} className='text-decoration-none fs-6'>tryDemo</a>
                       <a href={learnMore} style={{marginLeft: "32px"}} className='text-decoration-none fs-6'>learnMore</a>
                   </div>
                   <div>
                       <a href={googlePlay}   >
                        <img src='images/googlePlayBadge.svg'></img>
                        </a>
                        <a href={appStore} style={{marginLeft: "22px "}}>
                         <img src='images/appstoreBadge.svg'></img>
                        </a>
                   </div>
                   
                </div>
            </div>
         </h1>
         
);
}

export default Leftimg;