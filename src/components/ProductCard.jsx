import React from 'react'
import { FaStar } from 'react-icons/fa'
import { useDispatch } from "react-redux"
import { setCarts } from '../redux/cartone'
import { Link } from 'react-router-dom'
const ProductCard = ({ product }) => {


    const dispatch = useDispatch()
    const SetaddtoCart = (e, product) => {
        dispatch(setCarts(product))
        e.preventDefault()
        e.stopPropagation()
        alert("item added to cart")
    }

    return (
        <Link to={`/product/${product.id}`}>
            <div className='bg-white p-4 shadow rounded relative border transform transition-transform duration-75 hover:scale-105'>
                <img src={product.img} alt="" className='w-full h-48 mb-4 object-contain' />
                <h3 className='text-lg font-semibold'>{product.name}</h3>
                <p className='text-gray-400'>{product.price} Rs</p>
                <div className='flex items-center mt-2'>
                    <FaStar className='text-yellow-600' />
                    <FaStar className='text-yellow-600' />
                    <FaStar className='text-yellow-600' />
                    <FaStar className='text-yellow-600' />

                </div>
                <div className='absolute bottom-4 right-2 flex items-center justify-center w-8 h-8 bg-red-500
            group text-white text-sm rounded-full hover:w-32 hover:bg-red-600 transition-all' >
                    <span className='group-hover:hidden'>+</span>
                    <span className='hidden group-hover:block' onClick={(e) => SetaddtoCart(e, product)}>add to cart</span>
                </div>
            </div>
        </Link>
    )
}

export default ProductCard
