import React from 'react'
import { useSelector } from 'react-redux'
import ProductCard from '../components/ProductCard'
const Filteritemdisplay = () => {
    const filteredata = useSelector(state => state.product.FilterSearch)
    return (


        <div className='container bg-grey-400 mx-auto py-12  px-4 md:px-16 lg:px-24'>
            <h2 className='text-2xl font-bold mb-6 text-center'>Products</h2>
            {filteredata.length > 0 ? (<div className=' grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4'>
                {filteredata.map((item, ind) => (
                    <ProductCard product={item} />
                ))}
            </div>) : <div className='flex justify-center items-center'>
                <img src="https://cdni.iconscout.com/illustration/premium/thumb/product-is-empty-illustration-svg-download-png-6430770.png" alt="" /></div>}

        </div>
    )
}

export default Filteritemdisplay
