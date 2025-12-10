import React, { useEffect, useState } from 'react';
import { request } from '../api';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [q, setQ] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    // FIXED QUERY STRING
    const query = q ? `?q=${encodeURIComponent(q)}` : '';
    const p = await request(`/products${query}`);
    setProducts(p);
  }

  const handleAdd = (product) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const idx = cart.findIndex(i => i.productId === product._id);

    if (idx > -1) {
      cart[idx].quantity++;
    } else {
      cart.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity: 1
      });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added');
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Products</h2>

      <div style={{ marginBottom: 12 }}>
        <input
          placeholder="search"
          value={q}
          onChange={e => setQ(e.target.value)}
        />
        <button onClick={fetchProducts}>Search</button>
      </div>

      <div className="grid">
        {products.map(p => (
          <ProductCard key={p._id} p={p} onAdd={handleAdd} />
        ))}
      </div>
    </div>
  );
}
