import React, { useEffect } from 'react'
import Mainimage from "./../images/download.jpeg"
import Infosection from './Infosection'
import { Category, Mockdata } from './Mdata'
import SectionCategory from './SectionCategory'
import { useDispatch, useSelector } from "react-redux"
import { setProducts } from '../redux/product'
import ProductCard from './ProductCard'
import Shop from '../pages/Shop'
const Main = () => {

    const dispatch = useDispatch()
    const products = useSelector((state) => state.product)
    useEffect(() => {
        dispatch(setProducts(Mockdata))
    }, [])

    return (
        <div className='bg-white mt-2 px-4 md:px-13 lg:px-24'>
            <div className='container mx-auto py-4 flex flex-col md:flex-row space-x-2'>
                <div className='w-full md:w-6/12 '>
                    {/* main */}

                    <div className='bg-red-400 text-white text-xs font-bold px-2 py-2'>SHOP BY CATEGORIES</div>
                    <ul className='space-y-4 bg-gray-100 p-3 border '>
                        {Category.map((item, index) => (
                            <li key={index}>

                                {item}</li>
                        ))}
                    </ul>
                </div>

                <div className='w-full md:w-9/12 mt-8 md:mt-0 h-96 relative '>
                    <div className=' top-16 w-full left-8 flex justify-center items-center h-12/12'>
                        <img src={Mainimage} alt="" className='h-full w-full' />
                        <div className='absolute'><h1>Welcome To Shop</h1>
                            <p>Thousands +products</p>
                            <button>Shop Now</button></div>
                    </div>

                </div>
            </div>
            <Infosection />
            <SectionCategory />
            <div className='container mx-auto py-12'>
                <h2 className='text-2xl font-bold mb-6 text-center'>top products</h2>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4'>
                    {products.product.slice(0, 6).map((item, ind) => (
                        <ProductCard product={item
                        } />
                    ))}
                </div>
            </div>
            <Shop />
        </div>


    )
}

export default Main
