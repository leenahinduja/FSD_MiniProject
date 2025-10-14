import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function App(){
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const socketRef = React.useRef();

  useEffect(() => {
    axios.get(API + '/products').then(r => setMenu(r.data)).catch(()=>{});
    socketRef.current = io('http://localhost:5000');
    socketRef.current.on('orderUpdated', (data) => {
      setOrders(prev => prev.map(o => o._id===data._id?data:o));
    });
    return ()=> socketRef.current.disconnect();
  }, []);

  const addToCart = (p) => setCart(c => [...c, {...p, qty:1}]);
  const placeOrder = async () => {
    const total = cart.reduce((s,i)=> s + (i.price||0), 0);
    try {
      const res = await axios.post(API + '/orders', { items: cart, total });
      setOrders(prev => [res.data, ...prev]);
      setCart([]);
    } catch (e) { alert('Login required or server error'); }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="max-w-5xl mx-auto mb-6">
        <h1 className="text-4xl font-bold">☕ Coffee Craze</h1>
      </header>

      <main className="max-w-5xl mx-auto grid grid-cols-3 gap-6">
        <section className="col-span-2">
          <h2 className="text-2xl mb-4">Menu</h2>
          <div className="grid grid-cols-2 gap-4">
            {menu.map(m => (
              <div key={m._id} className="bg-white p-4 rounded shadow">
                <h3 className="font-semibold">{m.name}</h3>
                <p>₹{m.price}</p>
                <button className="mt-2 px-3 py-1 bg-yellow-500 rounded" onClick={()=>addToCart(m)}>Add</button>
              </div>
            ))}
          </div>
        </section>

        <aside>
          <div className="bg-white p-4 rounded shadow mb-4">
            <h3 className="font-semibold">Cart</h3>
            {cart.map((c,i)=> <div key={i}>{c.name} - ₹{c.price}</div>)}
            <button className="mt-2 px-3 py-1 bg-green-600 text-white rounded" onClick={placeOrder} disabled={!cart.length}>Place Order</button>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">Orders</h3>
            {orders.map(o => <div key={o._id}>{o._id} - {o.status}</div>)}
          </div>
        </aside>
      </main>
    </div>
  );
}
