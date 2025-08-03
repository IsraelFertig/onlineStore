import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    const res = await axios.get('/api/orders');
    setOrders(res.data);
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Orders</h2>
      <table className="min-w-full border">
        <thead>
          <tr>
            <th className="border px-2">Customer</th>
            <th className="border px-2">Total</th>
            <th className="border px-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order._id}>
              <td className="border px-2">{order.customerName}</td>
              <td className="border px-2">{order.total}</td>
              <td className="border px-2">{order.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}