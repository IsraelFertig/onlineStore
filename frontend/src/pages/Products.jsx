import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', price: 0, quantity: 0 });

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    const res = await axios.get('/api/products');
    setProducts(res.data);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await axios.post('/api/products', form);
    setForm({ name: '', price: 0, quantity: 0 });
    fetchProducts();
  }

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">מוצרים</h2>
      <form onSubmit={handleSubmit} className="mb-6 bg-white p-4 rounded shadow flex flex-wrap gap-4">
        <input
          type="text"
          placeholder="שם מוצר"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border p-2 rounded flex-1 min-w-[150px]"
        />
        <input
          type="number"
          placeholder="מחיר"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: +e.target.value })}
          className="border p-2 rounded w-32"
        />
        <input
          type="number"
          placeholder="כמות"
          value={form.quantity}
          onChange={(e) => setForm({ ...form, quantity: +e.target.value })}
          className="border p-2 rounded w-32"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          הוסף
        </button>
      </form>
      <div className="bg-white p-4 rounded shadow">
        <table className="min-w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-2 text-right">שם</th>
              <th className="border px-2 text-right">מחיר</th>
              <th className="border px-2 text-right">כמות</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id} className="odd:bg-gray-50">
                <td className="border px-2 text-right">{p.name}</td>
                <td className="border px-2 text-right">{p.price}</td>
                <td className="border px-2 text-right">{p.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
