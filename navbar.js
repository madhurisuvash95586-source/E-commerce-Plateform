import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar(){
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const logout = () => { localStorage.removeItem('token'); localStorage.removeItem('user'); window.location = '/'; };
  return (
    <nav className="nav">
      <Link to="/">Home</Link>
      <div style={{marginLeft:'auto'}}>
        <Link to="/cart">Cart</Link>
        {user ? <>
          <span style={{marginLeft:12}}>Hi, {user.name}</span>
          <button onClick={logout} style={{marginLeft:8}}>Logout</button>
        </> : <>
          <Link to="/login" style={{marginLeft:8}}>Login</Link>
          <Link to="/register" style={{marginLeft:8}}>Register</Link>
        </>}
      </div>
    </nav>
  );
}