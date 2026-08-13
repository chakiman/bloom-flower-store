import { useState } from "react"
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom"

import "./App.css"

import Navbar from "./components/Navbar"
import Hero from "./components/HeroTemp"
import Categories from "./components/categories"
import Shop from "./components/shop"
import Cart from "./components/cart"
import CustomBouquet from "./components/customBouquet"
import Signup from "./components/signup"
import Login from "./components/login"
import Account from "./components/account"
import Addresses from "./components/addresses"
import Checkout from "./components/checkout"
import OrderSuccess from "./components/orderSuccess"
import AdminOrders from "./components/adminOrders"


function Home() {
  return (
    <>
      <Hero />
      <Categories />
    </>
  )
}


function App() {
  const [cart, setCart] = useState([])


  // ADD PRODUCT TO CART
  function addToCart(product) {
    setCart((currentCart) => {

      const existingProduct = currentCart.find(
        (item) => item.id === product.id
      )

      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1
              }
            : item
        )
      }

      return [
        ...currentCart,
        {
          ...product,
          quantity: 1
        }
      ]
    })
  }


  // INCREASE QUANTITY
  function increaseQuantity(productId) {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === productId
          ? {
              ...item,
              quantity: item.quantity + 1
            }
          : item
      )
    )
  }


  // DECREASE QUANTITY
  function decreaseQuantity(productId) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === productId
            ? {
                ...item,
                quantity: item.quantity - 1
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }


  // REMOVE PRODUCT FROM CART
  function removeFromCart(productId) {
    setCart((currentCart) =>
      currentCart.filter(
        (item) => item.id !== productId
      )
    )
  }


  // CLEAR CART AFTER SUCCESSFUL PAYMENT
  function clearCart() {
    setCart([])
  }


  // TOTAL CART ITEMS
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )


  return (
    <BrowserRouter>

      <Navbar cartCount={cartCount} />

      <Routes>

        {/* HOME */}

        <Route
          path="/"
          element={<Home />}
        />


        {/* SHOP */}

        <Route
          path="/shop"
          element={
            <Shop
              onAddToCart={addToCart}
            />
          }
        />


        {/* CUSTOM BOUQUET */}

        <Route
          path="/custom-bouquet"
          element={
            <CustomBouquet
              onAddToCart={addToCart}
            />
          }
        />


        {/* CART */}

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              onIncrease={increaseQuantity}
              onDecrease={decreaseQuantity}
              onRemove={removeFromCart}
            />
          }
        />


        {/* CHECKOUT */}

        <Route
          path="/checkout"
          element={
            <Checkout
              cart={cart}
              clearCart={clearCart}
            />
          }
        />


        {/* ORDER SUCCESS */}

        <Route
          path="/order-success/:orderId"
          element={<OrderSuccess />}
        />


        {/* SIGN UP */}

        <Route
          path="/signup"
          element={<Signup />}
        />


        {/* LOGIN */}

        <Route
          path="/login"
          element={<Login />}
        />


        {/* MY ACCOUNT */}

        <Route
          path="/account"
          element={<Account />}
        />


        {/* SAVED ADDRESSES */}

        <Route
          path="/addresses"
          element={<Addresses />}
        />


        {/* ADMIN ORDERS */}

        <Route
          path="/admin/orders"
          element={<AdminOrders />}
        />

      </Routes>

    </BrowserRouter>
  )
}


export default App