// pagina productos
import React, { useState } from 'react'
import { addToCart } from '../../lib/cart.js'

// Helper para formatear CLP
const fmt = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 })

const initialProducts = [
  { id: 1, name: 'Obra 1', price: 9990,  image: '/public/obra1.jpg' },
  { id: 2, name: 'Obra 2', price: 12990, image: '/public/obra4.jpg' },
  { id: 3, name: 'Obra 3', price: 15990, image: '/public/obra3.jpg' }
]



export default function Products() {
  const [cart, setCart] = useState([])

  function handleAdd(p) {
    const next = addToCart(cart, p)
    setCart(next)
  }

  return (
    <section className="main-offset">
      <h1 className="h3 mb-3">Productos</h1>

      <div className="row g-4">
        {initialProducts.map(p => (
          <div key={p.id} className="col-12 col-sm-6 col-md-4">
            <div className="card h-100 shadow-sm">
              {/* Imagen arriba de la card */}
              <img
                src={p.image}
                alt={p.name}
                className="card-img-top"
                style={{ height: 200, objectFit: 'cover' }}
                
              />

              <div className="card-body">
                <h2 className="h5 card-title">{p.name}</h2>
                <p className="card-text">{fmt.format(p.price)}</p>
                <button className="btn btn-primary" onClick={() => handleAdd(p)}>
                  Agregar al carrito
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4">
        <h3 className="h5">Carrito</h3>
        <ul className="mb-0">
          {cart.map(item => (
            <li key={item.id}>{item.name} x {item.qty}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
