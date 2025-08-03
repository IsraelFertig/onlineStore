import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Home from './pages/Home';
import Products from './pages/Products';
import Employees from './pages/Employees';
import Orders from './pages/Orders';

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/orders" element={<Orders />} />
      </Routes>
    </>
  );
}

export default App;