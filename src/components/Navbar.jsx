import React, { useState } from 'react'
import { FaSearch, FaShoppingCart, FaUser } from "react-icons/fa"
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { SetSearchterm } from '../redux/product'

const Navbar = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const cartProducts = useSelector((state) => state.cart.cart)
    const filtereddata = useSelector((state) => state.product.FilterSearch)
    const [input, Setinput] = useState("")
    const Handlesubmit = (e) => {
        e.preventDefault()
        dispatch(SetSearchterm(input))
        navigate("/filteritems")
        console.log(filtereddata)
    }

    return (
        <nav className='bg-white shadow-md'>
            <div className='container mx-auto px-4 md:px-16 1g:px-24 py-4 flex justify-between items-center'>
                <div className='text-lg font-bold'>
                    <Link to="/">Suhail-Shop</Link>
                </div>
                <div className='flex-1 relative mx-4'>
                    <form action="" onSubmit={Handlesubmit}>
                        <input type="text" placeholder='search product' className='w-full border py-2 px-4' value={input} onChange={(e) => Setinput(e.target.value)} />
                        <FaSearch className='absolute right-3 top-3 text-red-400 hover:text-red-600 transition-colors' onClick={Handlesubmit} />
                    </form>
                </div>
                <div className='flex items-center space-x-4'>
                    <Link to="/cart" className='relative'><FaShoppingCart onClick={() => console.log(cartProducts.cart.img)} className='text-xl' />
                        {cartProducts.length > 0 && (
                            <span className='absolute top-0 right-0 text-xs w-3 bg-red-300 rounded-full flex justify-center items-center'>{cartProducts.length}</span>
                        )}</Link>
                    <button className='hidden md:block'>Login | Register</button>
                    <button><FaUser className='block md:hidden' /></button>
                </div>
            </div>
            <div className='flex items-center justify-center space-x-6 p-4 border-t-1'>
                <Link to="/" className='hover:underline'>Home</Link>
                <Link to="/shop" className='hover:underline'>Shop</Link>
                <Link to="/Contact" className='hover:underline'>Contact</Link>
                <Link to="/About" className='hover:underline'>About</Link>
            </div>
        </nav>
    )
}

export default Navbar
