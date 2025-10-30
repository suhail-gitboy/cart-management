import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { setCarts } from '../redux/cartone'

const Product = () => {

    const { id } = useParams()
    const [productdata, Setproductdata] = useState()
    const dispatch = useDispatch()

    const products = useSelector(state => state.product.product)

    useEffect(() => {
        const productitem = products.find(items => items.id === parseInt(id))
        Setproductdata(productitem)
    }, [])

    console.log(productdata);


    if (!productdata) {
        return <div>Loading....</div>
    }
    return (
        <div className=' px-5 md:px-16 '>
            <div className="text-center font-semibold text-4xl mt-10">Product discreption</div>
            <div className='my-10 md:my-20 flex flex-col md:flex-row gap-10'>
                <div className='shadow-md h-96  flex justify-center md:w-1/2'>
                    <img src={productdata.img} alt="" className='h-full' />

                </div>

                <div className='flex flex-col justify-center items-center md:w-1/2 shadow-md space-y-3'>
                    <h3 className='font-bold text-black text-3xl'>{productdata.name}</h3>
                    <p className='font-semibold text-2xl'>{productdata.price}rs</p>
                    <button className='py-3 px-4 bg-red-500 rounded hover:bg-red-700' onClick={() => dispatch(setCarts(productdata))}>Add to cart</button>
                    <div className='space-y-3 mt-5'>
                        <p className='text-gray-600'>Delivery&return</p>
                        <p className='text-gray-600'>?Ask a Question</p>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Product
