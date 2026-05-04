import LandingPage from './pages/landingPage'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/login';
import Register from './pages/register';
import Dashboard from './pages/dashboard';
import Product from './pages/dashboard/product';
import Users from './pages/dashboard/users';
import Shops from "./pages/dashboard/shops";

import Notifications from './pages/dashboard/notifications';
import Settings from './pages/dashboard/settings';
import Orders from './pages/dashboard/orders';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
             <Route path="/dashboard" element={<Dashboard />} />
        <Route index element={<Navigate to="/users" />} />
        <Route path="orders" element={<Orders />} />
        <Route path='product' element={<Product/>}/>
        <Route path='users' element={<Users/>}/>
        <Route path='shops' element={<Shops/>}/>
        <Route path='notifications' element={<Notifications/>}/>
        <Route path='settings' element={<Settings/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;