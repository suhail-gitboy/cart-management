import React, { use, useState } from 'react'
import { FaAngleDown, FaAngleUp } from 'react-icons/fa'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const Checkout = ({ Setshippingcard }) => {
    const [biiling, Setbilling] = useState(true)
    const [address, Setadress] = useState(true)
    const [payment, Setpayment] = useState(true)
    const [paymentmthd, Setpaymentmthd] = useState("cod")
    const navigate = useNavigate()
    const [shippinginfo, SetshippingInfo] = useState({
        address: "",
        zipcode: "",
        city: ""
    })





    const Cartproduct = useSelector(state => state.cart)
    const Handleshipping = () => {
        const Orderinfo = {
            products: Cartproduct.cart,
            ordernumber: "12345342",
            shippinginfo: shippinginfo,
            totalPrice: Cartproduct.totalPrice

        }

        Setshippingcard(Orderinfo)
        navigate("/order-confirm")
    }

    return (

        <div className='mx-auto container py-8 px-4 md:px-16 lg:px-16 min-h-96'>

            <h3 className='text-2xl font-semibold mb-4'>Checkout</h3>
            <div className='flex flex-col md:flex-row justify-between space-x-20 space-y-6 mt-8'>
                <div className='w-full md:2/3 mb-10 '>
                    <div className='  rounded-sm border-1 p-5 mb-5'>
                        <div className='flex justify-between items-center border-1 p-3 rounded-b-sm' onClick={() => Setbilling(!biiling)}>
                            <h3>Billing</h3>
                            {biiling ? <FaAngleDown /> : <FaAngleUp />}
                        </div>
                        <div className={`space-y-1 mt-3 ${biiling ? "" : "hidden"}`}>
                            <div className='flex flex-col'>
                                <label htmlFor="">name</label>
                                <input type="text" className='p-3 border-1 ' />
                            </div>
                        </div>
                        <div className={`space-y-1 ${biiling ? "" : "hidden"}`}>
                            <div className='flex flex-col'>
                                <label htmlFor="">email</label>
                                <input type="text" className='p-3 border-1 ' />
                            </div>
                        </div>

                    </div>
                    <div className='  rounded-sm border-1 p-5 mb-5'>
                        <div className='border-1 flex justify-between items-center mb-5 p-3' onClick={() => Setadress(!address)}>
                            <h3>ADDRESS</h3>
                            {Setadress ? <FaAngleDown /> : <FaAngleUp />}

                        </div>
                        <div className={`space-y-1 ${address ? "" : "hidden"}`}>
                            <div className='flex flex-col'>
                                <label htmlFor="">address</label>
                                <input type="text" className='p-3 border-1' name='address' placeholder='adress' value={shippinginfo.address} onChange={(e) => SetshippingInfo({ ...shippinginfo, address: e.target.value })} />
                            </div>
                        </div>
                        <div className={`space-y-1 ${address ? "" : "hidden"}`}>
                            <div className='flex flex-col'>
                                <label htmlFor="">city</label>
                                <input type="text" className='p-3 border-1' name='city' placeholder='city' value={shippinginfo.city} onChange={(e) => SetshippingInfo({ ...shippinginfo, city: e.target.value })} />
                            </div>
                        </div><div className={`space-y-1 ${address ? "" : "hidden"}`}>
                            <div className='flex flex-col'>
                                <label htmlFor="">zipcode</label>
                                <input type="text" className='p-3 border-1' placeholder='zipcode' onChange={(e) => SetshippingInfo({ ...shippinginfo, zipcode: e.target.value })} />
                            </div>
                        </div>
                    </div>
                    <div className='p-4 rounded-sm border-1'>
                        <div className='flex justify-between p-3 mb-5 border-1' onClick={() => Setpayment(!payment)}>
                            <h3>Payment</h3>
                            {payment ? <FaAngleDown /> : <FaAngleUp />}
                        </div>
                        <div className={`${payment ? "" : "hidden"}`}>
                            <div >
                                <label htmlFor="" >COD</label>
                                <input type="radio" className='p-3 border-1 ml-3' checked={paymentmthd === "cod"} onChange={() => Setpaymentmthd("cod")} />
                            </div>
                        </div>
                        <div className={`${payment ? "" : "hidden"}`}>
                            <div>
                                <label htmlFor="">CREDIT</label>
                                <input type="radio" className='ml-3' checked={paymentmthd === "credit"} onChange={() => Setpaymentmthd("credit")} />
                            </div>
                            {
                                paymentmthd === "credit" &&
                                <div className='bg-gray-200 p-4 rounded-md space-y-3'>
                                    <div className='flex flex-col space-y-1 '>
                                        <label htmlFor="">DEbit card</label>
                                        <input type="text" className='p-3 border-1' />
                                    </div>
                                    <div className='flex flex-col space-y-1'>
                                        <label htmlFor="">6 digit code</label>
                                        <input type="text" className='p-3 border-1' />
                                    </div> <div className='flex flex-col space-y-1'>
                                        <label htmlFor="">account number</label>
                                        <input type="text" className='p-3 border-1' />
                                    </div>

                                </div>
                            }
                        </div>

                    </div>


                </div>


                <div className=' shadow p-4  md:w-1/3'>
                    <div className='p-3 border-1 space-y-3 shadow-xl'>
                        <h3 className='font-bold '>ORDER SUMMARY</h3>
                        <div className='py-3'>
                            {
                                Cartproduct.cart.map((product, index) => (
                                    <div className='flex  items-center py-2'>
                                        <div>
                                            <img src={product.image} alt="" className='w-24 h-24' />
                                        </div>
                                        <div className='flex flex-row justify-between p-2 w-full'>
                                            <div className=''>
                                                <h5>{product.name}</h5>
                                                <p>rs.{product.price}X{product.quantity}</p>
                                            </div>
                                            <div>
                                                <p>total:rs{product.price * product.quantity}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            }

                        </div>
                        <div className='border-t p-1'>
                            <div className=' flex justify-between py-3 '>
                                <span>totalprice:</span>
                                <span>{Cartproduct.totalPrice}</span>
                            </div>
                            <button className='p-3  flex justify-center items-center w-full py-3 bg-red-700 hover:bg-red-500 transition-colors' onClick={Handleshipping}>Place Order</button>
                        </div>


                    </div>

                </div>
            </div>

        </div>
    )
}

export default Checkout
