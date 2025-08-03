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
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Products</h2>
      <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border p-1"
        />
        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: +e.target.value })}
          className="border p-1"
        />
        <input
          type="number"
          placeholder="Quantity"
          value={form.quantity}
          onChange={(e) => setForm({ ...form, quantity: +e.target.value })}
          className="border p-1"
        />
        <button type="submit" className="bg-blue-500 text-white px-3">
          Add
        </button>
      </form>
      <table className="min-w-full border">
        <thead>
          <tr>
            <th className="border px-2">Name</th>
            <th className="border px-2">Price</th>
            <th className="border px-2">Quantity</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p._id}>
              <td className="border px-2">{p.name}</td>
              <td className="border px-2">{p.price}</td>
              <td className="border px-2">{p.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}