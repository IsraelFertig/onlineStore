import { Link } from 'react-router-dom';

export default function NavBar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex gap-6 shadow-md">
      <Link to="/" className="hover:bg-blue-700 px-4 py-2 rounded">דף הבית</Link>
      <Link to="/products" className="hover:bg-blue-700 px-4 py-2 rounded">מוצרים</Link>
      <Link to="/employees" className="hover:bg-blue-700 px-4 py-2 rounded">עובדים</Link>
      <Link to="/orders" className="hover:bg-blue-700 px-4 py-2 rounded">הזמנות</Link>
    </nav>
  );
}
