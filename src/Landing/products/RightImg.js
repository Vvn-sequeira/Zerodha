import React from 'react';

function RightImg({imgUrl , productName , productDescription  , learnMore }) {
    return (
        <div className='container'>
        <div className='row mt-5 mb-5'>
         
            <div className='col-6 mt-5'>
                <h1 className='' style={{marginLeft: "12px "}}>{productName}</h1>
                <p className='fs-5 ' style={{fontWeight:"400"}}>{productDescription}</p>
               <div className='fs-5 mb-3'>
                   <a href={learnMore} style={{marginLeft: "12px"}} className='text-decoration-none fs-6'>Learn More</a>
               </div>
            
               
            </div>
            <div className='col-6 '>
                <img src={imgUrl}></img>
            </div>
        </div>
     </div>
    );
}

export default RightImg;