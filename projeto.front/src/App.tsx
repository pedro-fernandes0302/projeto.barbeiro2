import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import './App.css'
import Barbearia from './pages/barbearia';
import Login from './pages/login';
import Register from './pages/register';
import Painel from './pages/painel';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/painel" element={<Painel />} />
        <Route path="/:slug" element={<Barbearia />} />
      </Routes>
    </BrowserRouter>
  );
}