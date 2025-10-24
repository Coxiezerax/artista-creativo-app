// estructura principal de la aplicacion

import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import Cart from './pages/Cart.jsx'

export default function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <nav className="navbar navbar-expand-lg bg-light border-bottom">
        <div className="container">
          <Link className="navbar-brand" to="/">Mi Tienda</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="nav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><Link className="nav-link" to="/">Inicio</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/productos">Productos</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/carrito">Carrito</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      <main id="main" className="container py-4 flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
        <Routes>
          <Route path="/productos" element={<Products />} />
        </Routes>
        <Routes>
          <Route path="/carrito" element={<Cart />} />
        </Routes>
      </main>

      <footer className="bg-light border-top py-4 mt-auto">
        <div className="container text-center">
          <small>2025 Mi Tienda</small>
        </div>
      </footer>
    </div>
  )
}