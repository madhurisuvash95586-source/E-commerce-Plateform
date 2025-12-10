import React from 'react';

export default function ProductCard({p, onAdd}) {
  return (
    <div className="card">
      <img src={p.imageUrl || 'https://via.placeholder.com/150'} alt={p.name} />
      <h4>{p.name}</h4>
      <p>{p.description}</p>
      <div>₹{p.price}</div>
      <button onClick={() => onAdd(p)}>Add to cart</button>
    </div>
  );
}