import { Link } from 'react-router-dom';

export default function NavBar() {
  return (
    <nav className="bg-gradient-to-r from-amber-900 to-yellow-800 text-white py-4 shadow-lg">
      <div className="flex justify-center gap-8">
        <Link
          to="/"
          className="px-4 py-2 rounded transition duration-300 ease-in-out hover:bg-yellow-100 hover:text-amber-900 hover:shadow-md"
        >
          דף הבית
        </Link>
        <Link
          to="/products"
          className="px-4 py-2 rounded transition duration-300 ease-in-out hover:bg-yellow-100 hover:text-amber-900 hover:shadow-md"
        >
          מוצרים
        </Link>
        <Link
          to="/employees"
          className="px-4 py-2 rounded transition duration-300 ease-in-out hover:bg-yellow-100 hover:text-amber-900 hover:shadow-md"
        >
          עובדים
        </Link>
        <Link
          to="/orders"
          className="px-4 py-2 rounded transition duration-300 ease-in-out hover:bg-yellow-100 hover:text-amber-900 hover:shadow-md"
        >
          הזמנות
        </Link>
      </div>
    </nav>
  );
}
