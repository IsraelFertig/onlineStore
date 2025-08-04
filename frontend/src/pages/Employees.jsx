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
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">עובדים</h2>
      <form onSubmit={handleSubmit} className="mb-6 bg-white p-4 rounded shadow flex flex-wrap gap-4">
        <input
          type="text"
          placeholder="שם"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border p-2 rounded flex-1 min-w-[150px]"
        />
        <input
          type="email"
          placeholder="אימייל"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="border p-2 rounded flex-1 min-w-[150px]"
        />
        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          className="border p-2 rounded w-40"
        >
          <option value="staff">צוות</option>
          <option value="manager">מנהל</option>
          <option value="admin">מנהל מערכת</option>
        </select>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          הוסף
        </button>
      </form>
      <div className="bg-white p-4 rounded shadow">
        <table className="min-w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-2 text-right">שם</th>
              <th className="border px-2 text-right">אימייל</th>
              <th className="border px-2 text-right">תפקיד</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp._id} className="odd:bg-gray-50">
                <td className="border px-2 text-right">{emp.name}</td>
                <td className="border px-2 text-right">{emp.email}</td>
                <td className="border px-2 text-right">
                  {emp.role === 'staff'
                    ? 'צוות'
                    : emp.role === 'manager'
                    ? 'מנהל'
                    : 'מנהל מערכת'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
