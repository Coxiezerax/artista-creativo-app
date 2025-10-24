
import { describe, it, expect } from 'vitest'
import React from 'react'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import App from '../src/ui/App.jsx'


describe('App', () => {
  

  it('muestra la marca en el navbar', () => {
    render(<BrowserRouter><App /></BrowserRouter>)
    expect(screen.getByText('Mi Tienda')).toBeInTheDocument()
  })

  it('muestra el link productos', () => {
    render(<BrowserRouter><App /></BrowserRouter>)
    expect(screen.getByText('Productos')).toBeInTheDocument()
  })

 
  it('dice bienvenidos', () => {
    render(<BrowserRouter><App /></BrowserRouter>)
  
    const mensajeBienvenida = screen.getByText(/bienvenidos/i)
    expect(mensajeBienvenida).toBeInTheDocument()
  })

})
