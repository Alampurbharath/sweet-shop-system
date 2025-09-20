import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Dashboard() {
  const [sweets, setSweets] = useState([]);
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  useEffect(() => {
    fetchSweets();
  }, []);

  const fetchSweets = async () => {
    try {
      const res = await axios.get('/api/sweets');
      setSweets(res.data);
    } catch (err) {
      alert('Failed to load');
    }
  };

  const purchase = async (id) => {
    const token = localStorage.getItem('token');
    if (!token) return alert('Login first');

    try {
      await axios.post(
        `/api/sweets/${id}/purchase`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Purchased');
      fetchSweets();
    } catch (err) {
      alert(err.response?.data?.message || 'Error');
    }
  };

  if (!user) {
    return <p style={{ textAlign: 'center', marginTop: '50px' }}>Please login to view sweets</p>;
  }

  return (
    <div style={{ maxWidth: 900, margin: '20px auto' }}>
      <h2>Available Sweets</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
        {sweets.map((s) => (
          <div key={s.id} className="sweet-card">
            <h3>{s.name}</h3>
            <p>Category: {s.category}</p>
            <p>Price: ₹{s.price}</p>
            <p>Quantity: {s.quantity}</p>
            <button onClick={() => purchase(s.id)} disabled={s.quantity <= 0}>
              Purchase
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
