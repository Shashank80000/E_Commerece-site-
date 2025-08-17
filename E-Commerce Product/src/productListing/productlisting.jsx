import React, { useEffect, useState } from 'react';
import axios from 'axios';

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>All Products</h2>
      {products.map(product => (
        <div key={product.id}>
          <h3>{product.name} - ₹{product.price}</h3>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
