import React from 'react'
import { useSelector } from 'react-redux'
import cartEmpty from "./../images/empty-removebg-preview.png"
import { useState } from 'react'
import Cartitemsin from '../components/Cartitemsin'
import InputModal from '../components/inputModal'
const Cart = () => {
    const cartProducts = useSelector(state => state.cart)
    const [displayinput, Setinput] = useState(false)
    const [shipping, Setshipping] = useState("koorikuzhi,thrissur,Kerala")
    return (
        <div className='mx-auto container py-8 px-4 md:px-16 lg:px-24 min-h-96'>
            {displayinput && <InputModal Setinput={Setinput} shipping={shipping} Setshipping={Setshipping} />}
            {cartProducts.cart.length > 0 ? <Cartitemsin Setinput={Setinput} shipping={shipping} Setshipping={Setshipping} /> : <div className='flex justify-center my-30'><img src={cartEmpty} className='h-96' alt="" /></div>}
        </div>
    )
}

export default Cart
