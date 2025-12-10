import React, {useEffect, useState} from 'react';
import { request } from '../api';

export default function Admin(){
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({name:'', price:0, description:'', category:'', imageUrl:'', stock:10});
  useEffect(()=> fetchProducts(), []);
  async function fetchProducts(){
    const p = await request('/products');
    setProducts(p);
  }
  async function create(e){
    e.preventDefault();
    await request('/products',{method:'POST', body: JSON.stringify(form)});
    setForm({name:'', price:0, description:'', category:'', imageUrl:'', stock:10});
    fetchProducts();
  }
  async function remove(id){ await request('/products/'+id,{method:'DELETE'}); fetchProducts(); }
  return (
    <div style={{padding:20}}>
      <h3>Admin Products</h3>
      <form onSubmit={create} style={{marginBottom:12}}>
        <input placeholder="name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
        <input placeholder="price" value={form.price} onChange={e=>setForm({...form, price:Number(e.target.value)})} />
        <button>Create</button>
      </form>
      {products.map(p=>(
        <div key={p._id} style={{display:'flex',gap:12,alignItems:'center'}}>
          <div>{p.name} - ₹{p.price}</div>
          <button onClick={()=>remove(p._id)}>Delete</button>
        </div>
      ))}
    </div>
  )
}