import React from 'react';
import { lazy , Suspense } from 'react';
import "bootstrap/dist/css/bootstrap.min.css"
import Loader from "./components/Loader/Loader"
import './App.css';
import NavBar from './components/Navbar/Navbar';
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Slider from 'react-slick';
import Home from './pages/Home';
import Shop from './pages/Shop'
import Footer from './components/Footer/Footer';
import Cart from './pages/Cart';
import { Navigate } from 'react-router-dom';
function App() {
  return (
    <Suspense fallback={<Loader/>}>
        <BrowserRouter basename='/React-shopping-online'>
          <NavBar/>
           <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='*' element = {<Navigate to={"/"}/>}/>
            <Route path='/shop' element={<Shop />} />
            <Route path='/cart' element={<Cart/>}/>
          </Routes> 
          <Footer />
        </BrowserRouter>
    </Suspense>
  );
}

export default App;
