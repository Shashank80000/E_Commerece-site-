import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import axios from 'axios';

function Card() {


  const [productsFromDB, setProducts] = useState([]);
  useEffect(() => {
    axios.get('/api/products')
      .then((res) => {
        console.log(res.data);
        setProducts(res.data);
      })
      .catch((err) => {
        console.log("error:", err);
      });
  }, []);
  


  return (
  <>
    <div className="container">
    <div className='product'>    
        <ProductCard products={productsFromDB} />
      </div>

    </div>
    
  </>

    
  )
}

export default Card
