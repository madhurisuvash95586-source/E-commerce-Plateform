import React, {useState} from 'react';
import { request } from '../api';

export default function Cart(){
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart')||'[]'));

  const update = (i, qty) => {
    const c = [...cart]; c[i].quantity = qty; setCart(c); localStorage.setItem('cart', JSON.stringify(c));
  };
  const remove = (i) => { const c=[...cart]; c.splice(i,1); setCart(c); localStorage.setItem('cart', JSON.stringify(c)); };

  const checkout = async () => {
    try {
      const items = cart.map(i => ({ productId: i.productId, quantity: i.quantity }));
      const data = await request('/orders/checkout', { method: 'POST', body: JSON.stringify({ items }) });
      // Here you'd use Stripe.js on client to complete payment with clientSecret.
      alert('Order created. Client secret: ' + data.clientSecret + '\n(Order id: '+data.orderId+')\nComplete payment via Stripe SDK in real app.');
      localStorage.removeItem('cart'); setCart([]);
    } catch (err) { alert(err.message); }
  };

  return (
    <div style={{padding:20}}>
      <h3>Cart</h3>
      {cart.length===0 && <div>Cart empty</div>}
      {cart.map((it, idx) => (
        <div key={it.productId} style={{display:'flex', gap:12, alignItems:'center', marginBottom:8}}>
          <div style={{flex:1}}>{it.name}</div>
          <div>₹{it.price}</div>
          <input type="number" value={it.quantity} onChange={e=>update(idx, Number(e.target.value))} style={{width:60}}/>
          <button onClick={()=>remove(idx)}>Remove</button>
        </div>
      ))}
      {cart.length>0 && <div>
        <div>Total: ₹{cart.reduce((s,i)=>s+i.price*i.quantity,0)}</div>
        <button onClick={checkout}>Checkout (create PaymentIntent)</button>
      </div>}
    </div>
  );
}