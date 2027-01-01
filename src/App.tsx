import { Route, Routes } from 'react-router-dom';
import HomePage from './HomePage';
import Partners from './Partners';
import Bios from './Bios';
import Shop from './Shop';
import Admin from './Admin';
import AboutPage from './AboutPage';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/bios" element={<Bios />} />
      </Routes>
    </>
  );
}

export default App;
