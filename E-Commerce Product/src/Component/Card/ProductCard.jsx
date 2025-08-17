import { useState } from 'react';
import './ProductCard.css';
import Card from './Card';
import axios from 'axios';

function ProductCard({ products }) {
  const [formdata, setFormdata] = useState({
    name: "",
    price: "",
    description: "",
    image: ""
  });

  // Function to handle Add to Cart click
  const addToCart = (product) => {
    const cartData = {
      name: product.name,
      price: product.price,
      description: product.description,
      image: product.image
    };

    axios.post('/api/cart', cartData)
      .then(res => console.log("Saved to cart:", res.data))
      .catch(error => console.log("Error saving cart:", error));
  };

  if (!products) {
    return null;
  }

  return (
    <>
      {products.map((product, index) => (
        <div className='product-box' key={index}>
          <img src={product.image} alt="t-shirt" />
          <div className='Discription'>
            <h2>{product.name}</h2>
            <p className='price'>{product.price}</p>
            <p className='detail'>{product.description}</p>
            <div>
              <button>Buy Now</button>
              <button
                className='add-to-cart'
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}

export default ProductCard;
