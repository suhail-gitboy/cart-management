
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Main from './components/Main'
import Footer from './components/Footer'
import Layout from './layout/Layout'
import Homepage from './pages/Homepage'
import Shop from './pages/Shop'
import Cart from './pages/Cart'
import Filteritemdisplay from './pages/Filteritemdisplay'
import Checkout from './pages/Checkout'
import { useState } from 'react'
import Orderconfirmpage from './pages/Orderconfirmpage'
import Product from './pages/Product'




function App() {
  const [shippingcard, Setshippingcard] = useState({})




  const router = createBrowserRouter([


    {
      path: "/", element: <Layout />,
      children: [
        { path: "/", element: <Homepage /> },
        { path: "/shop", element: <Shop /> },
        { path: "/cart", element: <Cart /> },
        { path: "/filteritems", element: <Filteritemdisplay /> },
        { path: "/checkout", element: <Checkout Setshippingcard={Setshippingcard} /> },
        { path: "/order-confirm", element: <Orderconfirmpage shippingcard={shippingcard} /> },
        { path: "/product/:id", element: <Product /> }
      ]
    },


  ])

  return (<RouterProvider router={router} />)


}

export default App
