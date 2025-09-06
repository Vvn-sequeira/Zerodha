import React from "react";
import Hero from "./Hero";
import Leftimg from "./LeftImage";
import RightImg from "./RightImg";
import Universe from "./Universe";

function ProductsPage() {
  return (
    <>
      <Hero />
      <Leftimg
        imgUrl="images/kite.png"
        productName="Kite"
        productDescription="Our ultra-fast flagship trading platform with streaming market data,
advanced charts, an elegant Ul, and more. Enjoy the Kite experience
yeamlessly on your Android and iOS devices,"
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore=""
      />
       <RightImg  imgUrl="images/kiteconnect.png"
        productName="Console"
        productDescription="11
An easy to grasp. collection of stock market lessons with in-depth
coverage and illustrations. Content is broken down into bite-size cards
help you learn on the go,"
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore="" />

      <Leftimg
        imgUrl="images/coin.png"
        productName="Coin"
        productDescription="Buy direct mutual funds online, commission-free, delivered directly to
your Demat account. Enjoy the investment experience on your Android
and iOS devices,"
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore=""
      />
      <RightImg  imgUrl="images/kiteconnect.png"
        productName="Kite Connect API"
        productDescription="Build powerful trading platforms and experiences with
our super simple HTTP/JSON APIs. If you are a startupc
build your investment app and showcase it to our
clientbase,"
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore="" />
      <Leftimg
        imgUrl="images/varsity.png"
        productName="Varsity mobile"
        productDescription="11
An easy to grasp. collection of stock market lessons with in-depth
coverage and illustrations. Content is broken down into bite-size cards
help you learn on the go,"
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore=""
      />
    
     

      
      <Universe />
    </>
  );
}

export default ProductsPage;
