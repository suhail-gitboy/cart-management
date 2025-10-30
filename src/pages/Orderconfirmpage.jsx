import React from 'react'
import { useNavigate } from 'react-router-dom'
const Orderconfirmpage = ({ shippingcard }) => {
    const navigate = useNavigate()
    return (
        <div className='px-5 md:px-16 lg:px-24 '>
            <div className='flex justify-center items-center flex-col my-20 '>
                <h1>thank you for your order</h1>
                <p>thanks you for your order for further details will come to user email</p>
                <div className='bg-gray-200 py-10 m-5 rounded-2xl w-full flex flex-col justify-center space-y-3 px-5' >
                    <h3 className='font-bold'>ORDER SUMMARY</h3>
                    <p>number:{shippingcard.ordernumber}</p>

                    <div>
                        <h3 className='font-bold'>Shipping informations</h3>
                        <p>{shippingcard.shippinginfo.address}</p>
                        <p>{shippingcard.shippinginfo.zipcode}</p>
                    </div>
                    <div>
                        <h3>Order Details</h3>
                        {
                            shippingcard.products.map((product) => (
                                <div>
                                    <p>{product.name}</p>
                                    <p>{product.pr}</p>
                                </div>
                            ))
                        }


                    </div>
                </div>
                <div className='p-10 flex space-x-3'>
                    <button className='px-6 py-3 bg-green-500 rounded-md'>Track order</button>
                    <button className='px-6 py-3 bg-red-500' onClick={() => navigate("/shop")}>Continue Shopping</button>
                </div>
            </div>

        </div>
    )
}

export default Orderconfirmpage
