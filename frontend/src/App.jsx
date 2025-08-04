import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Home from './pages/Home';
import Products from './pages/Products';
import Employees from './pages/Employees';
import Orders from './pages/Orders';

function App() {
  // רשימת כתובות לתמונות רקע רלוונטיות (Unsplash)
  const backgrounds = [
    'url(https://source.unsplash.com/1920x1080/?cargo-ship,sea)',
    'url(https://source.unsplash.com/1920x1080/?shipping,containers)',
    'url(https://source.unsplash.com/1920x1080/?factory,china)',
  ];
  const [index, setIndex] = useState(0);

  // מעדכן את התמונה כל 10 שניות
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % backgrounds.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    // האלמנט החיצוני מחליף רקע לפי האינדקס
    <div
      className="min-h-screen bg-cover bg-center transition-all duration-1000"
      style={{ backgroundImage: backgrounds[index] }}
    >
      {/* שכבת חצי־שקיפות לריכוך התמונה ושמירה על קריאות */}
      <div className="min-h-screen bg-black bg-opacity-50">
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
