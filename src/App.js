
import React, { useState, useEffect } from 'react';
import axios from 'axios';

import {
  Link,
  Routes,
  Route,
  useLocation,
  useNavigate,
  Navigate
} from 'react-router-dom';

import Dashboard from './Dashboard';
import Categories from './Categories';
import Product from './Product';
import StockHistory from './StockHistory';

import Login from './pages/Login';
import Register from './pages/Register';

import './App.css';

// PROTECTED ROUTE
function ProtectedRoute({ children }) {

  const isLoggedIn = localStorage.getItem('isLoggedIn');

  return isLoggedIn === 'true'
    ? children
    : <Navigate to="/login" replace />;
}

function App() {

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {

    if (localStorage.getItem('isLoggedIn') !== 'true') {
      return;
    }

    const getData = async () => {
      try {

        const productResponse = await axios.get(
          'http://localhost:3500/products'
        );

        const categoryResponse = await axios.get(
          'http://localhost:3500/categories'
        );

        setProducts(productResponse.data);
        setCategories(categoryResponse.data);

      } catch (error) {
        console.log(error);
      }
    };

    getData();

  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    navigate('/login');
  };

  return (
    <div className="app-container">

      {location.pathname !== '/login' &&
       location.pathname !== '/register' && (
        <>
          <h1>STOCK MANAGEMENT SYSTEM</h1>

          <nav className="navbar">

            <Link to="/">DASHBOARD</Link>
            <Link to="/products">PRODUCTS</Link>
            <Link to="/categories">CATEGORIES</Link>
            <Link to="/stockHistory">STOCK HISTORY</Link>

            <button onClick={handleLogout}>
              LOGOUT
            </button>

          </nav>
        </>
      )}

      <Routes>

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard
                products={products}
                categories={categories}
              />
            </ProtectedRoute>
          }
        />

        <Route
          path="/products"
          element={
            <ProtectedRoute>
              <Product />
            </ProtectedRoute>
          }
        />

        <Route
          path="/categories"
          element={
            <ProtectedRoute>
              <Categories />
            </ProtectedRoute>
          }
        />

        <Route
          path="/stockHistory"
          element={
            <ProtectedRoute>
              <StockHistory />
            </ProtectedRoute>
          }
        />

      </Routes>

    </div>
  );
}

export default App;
