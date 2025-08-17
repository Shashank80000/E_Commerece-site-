import './App.css';
import Navbar from './Component/Navbar/Navbar';
import Card from './Component/Card/Card';
import Cartlist from './Component/Cart/Cartlist';//D:\gncipl- internship\GNCIPL-5thWeek\E-Commerce Product\src\Component\Cart\Cartlist.jsx
import { Route, Routes } from 'react-router-dom';

import { useState } from 'react';

function App() {
   const [cart, setCart] = useState([]);
  return (
    <>
       
         
        <Card />
      
        
    </>
  );
}

export default App;
