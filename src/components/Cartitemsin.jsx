import React from 'react'
import { FaTrashAlt } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { useState } from 'react'
import InputModal from './inputModal'
import { Decrement, Increment, RemoveCart } from '../redux/cartone'
import { useNavigate } from 'react-router-dom'

const Cartitemsin = ({ Setinput, shipping, Setshipping }) => {
    const cartProducts = useSelector(state => state.cart)
    const dispatch = useDispatch()
    const Navigate = useNavigate()

    return (


        <div>
            <h3 className='text-2xl font-semibold mb-4'>ADD TO CART</h3>
            <div className='flex flex-col md:flex-row justify-between space-x-20 space-y-6 mt-8'>
                <div className='w-full md:3/3'>
                    <div className='flex justify-between border-b items-center mb-4 text-xs font-bold'>
                        <p>products</p>
                        <div className='flex space-x-3 '>
                            <p>price </p>
                            <p>quantity</p>
                            <p>sub total</p>
                            <p>remove</p>
                        </div>
                    </div>



                    <div>
                        {cartProducts.cart.map((item) => (
                            <div className='flex items-center justify-between p-3 border-b'>
                                <div className='md:flex items-center space-x-4'>
                                    <img src={item.image} alt="" className='w-16 h-16 object-contain rounded' />
                                    <div className='flex-1 ml-4'>
                                        <h3 className='text-xs md:text-lg font-semibold md:p-2'>{item.name}</h3>
                                    </div>
                                </div>
                                <div className='flex space-x-12 items-center'>
                                    <p className=' md:ml-5'>{item.price}rs</p>
                                    <div className='flex justify-center items-center border'>
                                        <button className='text-xl font-bold px-1.5 border-r' onClick={() => dispatch(Decrement(item))}>-</button>
                                        <p className='text-xl px-1 border-1'>{item.quantity}</p>
                                        <button className='text-xl font-bold px-1.5 border-r' onClick={() => dispatch(Increment(item))}> +</button>
                                    </div>
                                    <p>{(item.quantity * item.price).toFixed(2)}rs</p>
                                    <button className='text-red-500 hover:text-red-00' onClick={() => dispatch(RemoveCart(item))}><FaTrashAlt /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className=' shadow p-4'>
                    <h3 className='text-lg font-semibold'> Cart Total</h3>
                    <div className='flex justify-between mt-3 border-b-1'>
                        <span className='text-gray-400'>Total items:</span>
                        <span>{cartProducts.totalQauntity}</span>
                    </div>
                    <div className='border-b-1 mt-5'>
                        <p>shipping:</p>
                        <p>shipping to:</p>
                        <span className='font-semibold'>{shipping}</span>
                        <button className='text-blue-500' onClick={() => { Setinput(true); Setshipping("") }}>,changle address</button>
                    </div>
                    <div className='flex justify-between mt-5'>
                        <span>Totalprice:</span>
                        <span className='font-semibold'>{cartProducts.totalPrice}</span>

                    </div>
                    <div className='mt-5'>
                        <button className='flex justify-center items-center w-full py-3 bg-red-700 hover:bg-red-500 transition-colors' onClick={(e) => { Navigate("/checkout"); e.preventDefault() }}>Proceed to Checkout</button>
                    </div>
                </div>
            </div>
        </div>


    )
}

export default Cartitemsin
