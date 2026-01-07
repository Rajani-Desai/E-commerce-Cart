import React, { useEffect, useState } from 'react';
import '../styles/ProductGrid.css'
import { useNavigate } from 'react-router-dom';

function ProductGrid(props) {

   
      const [products, setProducts] = useState([]);
      const [loading, setLoading] = useState(true);
      const navigate = useNavigate({});
    
      useEffect(() => {
        // Simulate 5 seconds delay on page reload
        setTimeout(() => {
          fetch("https://fakestoreapi.com/products")
            .then((res) => res.json())
            .then((data) => {
              setProducts(data);
              setLoading(false);
            })
            .catch(() => setLoading(false));
        }, 5000);
      }, []);
    
      if (loading) {
        return (
          <div className="loader-container">
            <div className="loader"></div>
            <p>Loading products...</p>
          </div>
        );
      }
    
    return (
          <div className="grid-container">
      {products.map((product) => (
        <div className="card" key={product.id}>
          <img src={product.image} alt={product.title} />
          <h4>{product.title}</h4>
          <p className="price">₹ {product.price}</p>
          <p className="category">{product.category}</p>
          <button id='add-item'>Add to cart</button>
          <button className='buy-button'onClick={()=>navigate('/cart')}>Buy </button>
        </div>
      ))}
    </div>
    );
}

export default ProductGrid;