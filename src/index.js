import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import HomePage from './Landing/Home/HomePage';
import {BrowserRouter , Routes , Route } from "react-router-dom";

import About from "./Landing/about/AboutPage";
import Product from "./Landing/products/ProductsPage";
import Pricing from "./Landing/pricing/PricingPage";
import Support from "./Landing/support/SupportPage";
import Navbar from './Landing/Navbar';
import Footer from './Landing/Footer';
import Pagenotfound from "./Landing/pagenotfound";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
 <BrowserRouter>
 <Navbar/>
 <Routes>
  <Route path='/' element={<HomePage></HomePage>}> </Route>
  <Route path='/about' element={<About></About>}> </Route>
  <Route path='/product' element={<Product></Product>}> </Route>
  <Route path='/pricing' element={<Pricing></Pricing>}> </Route>
  <Route path='/support' element={<Support></Support>}> </Route>
  <Route path='*' element={<Pagenotfound></Pagenotfound>}> </Route>
 </Routes>
 <Footer/>
 </BrowserRouter>
);


