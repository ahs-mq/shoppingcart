import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './App.css'
import Home from './com/Home'
import Shop from './com/Shop'
import Cart from './com/Cart'

function App() {

  //fetch data from an API
  const [data, setData] = useState([])

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => setData(data.slice(0, 5)))
  }, [])
  console.log(data)

  //Store items in cart

  const [itemsCart, setItemsCart] = useState({})

  //check if Item already exists in cart. If yes increase q. by one - else, add new item
  const addItem = (id, product) => {
    setItemsCart(prev => {
      const existingItem = prev[id]

      const updatedItem = existingItem
        ? {
          product: product,
          quantity: existingItem.quantity + 1
        }
        : {
          product: product,
          quantity: 1
        }

      return {
        ...prev,
        [id]: updatedItem
      }
    })
  }

  //Remove item from Cart

  const removeItem = (id) => {
    setItemsCart(prev => {
      const existingItem = prev[id]

      // If item doesn't exist, return cart unchanged
      if (!existingItem) {
        return prev
      }

      // If quantity is greater than 1, decrement it
      if (existingItem.quantity > 1) {
        return {
          ...prev,
          [id]: {
            product: existingItem.product,
            quantity: existingItem.quantity - 1
          }
        }
      }

      // If quantity is 1, remove the item entirely
      const updatedCart = { ...prev }
      delete updatedCart[id]
      return updatedCart
    })
  }

const totalItems = Object.values(itemsCart).reduce((sum, item) => sum + item.quantity, 0);

const totalCost = Object.values(itemsCart).reduce((total, item) => {
  return total + item.product.price * item.quantity;
}, 0);

  useEffect(() => {
    console.log('Updated cart:', itemsCart)
  }, [itemsCart])

  return (
    <BrowserRouter>
      <nav>
        <Link to='/'>Home</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/cart">Cart { totalItems > 0 && `(${totalItems})`}</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop data={data} itemAdd={addItem} itemRemove={removeItem} />} />
        <Route path="/cart" element={<Cart data={itemsCart} itemAdd={addItem} itemRemove={removeItem} price={totalCost} />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
