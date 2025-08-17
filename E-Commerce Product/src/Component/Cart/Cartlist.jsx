import React, { useState, useEffect } from 'react';
import './cartcss.css';
import axios from 'axios';

function Cartlist() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    axios.get('/api/cart')
      .then((res) => {
        console.log(res.data);
        setCartItems(res.data);
        
      })
      .catch((err) => {
        console.log("error:", err);
      });
      
  }, []);
  
  if (cartItems.length === 0) {
    return <p>No items in cart</p>;
  }

  return (
    <>
      {cartItems.map((item, index) => (
        <div className='product-box' key={index}>
          <img src={item.image} alt={item.name} />
          <div className='Discription'>
            <h2>{item.name}</h2>
            <p className='price'>{item.price}</p>
            <p className='detail'>{item.description}</p>
            <div>
              <button>+1</button>
              <button className='add-to-cart'>Delete</button>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}

export default Cartlist;
