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
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">הזמנות</h2>
      <div className="bg-white p-4 rounded shadow">
        <table className="min-w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-2 text-right">לקוח</th>
              <th className="border px-2 text-right">סכום כולל</th>
              <th className="border px-2 text-right">סטטוס</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id} className="odd:bg-gray-50">
                <td className="border px-2 text-right">{order.customerName}</td>
                <td className="border px-2 text-right">{order.total}</td>
                <td className="border px-2 text-right">{order.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
