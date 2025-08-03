import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', role: 'staff' });

  useEffect(() => {
    fetchEmployees();
  }, []);

  async function fetchEmployees() {
    const res = await axios.get('/api/employees');
    setEmployees(res.data);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await axios.post('/api/employees', form);
    setForm({ name: '', email: '', role: 'staff' });
    fetchEmployees();
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Employees</h2>
      <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border p-1"
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="border p-1"
        />
        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          className="border p-1"
        >
          <option value="staff">Staff</option>
          <option value="manager">Manager</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit" className="bg-blue-500 text-white px-3">
          Add
        </button>
      </form>
      <table className="min-w-full border">
        <thead>
          <tr>
            <th className="border px-2">Name</th>
            <th className="border px-2">Email</th>
            <th className="border px-2">Role</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id}>
              <td className="border px-2">{emp.name}</td>
              <td className="border px-2">{emp.email}</td>
              <td className="border px-2">{emp.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}