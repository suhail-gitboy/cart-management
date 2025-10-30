import React from 'react'
import { FaHeadset, FaLock, FaMoneyBillWave, FaShippingFast, FaTag } from 'react-icons/fa'

const Infosection = () => {
    const Infodata = [{
        icon: <FaShippingFast className='text-3xl text-red-600' />,
        title: "free shipping",
        desc: "Get yuor orders deliver fas"

    }, {
        icon: <FaHeadset className='text-3xl text-red-600' />,
        title: "free shipping",
        desc: "Get yuor orders deliver fas"

    }, {
        icon: <FaMoneyBillWave className='text-3xl text-red-600' />,
        title: "free shipping",
        desc: "Get yuor orders deliver fas"

    }, {
        icon: <FaLock className='text-3xl text-red-600' />,
        title: "free shipping",
        desc: "Get yuor orders deliver fas"

    }, {
        icon: <FaTag className='text-3xl text-red-600' />,
        title: "free shipping",
        desc: "Get yuor orders deliver fas"

    }

    ]
    return (
        <div className='bg-white pb-8 pt-12'>
            <div className='container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4'>
                {Infodata.map((data, ind) => (
                    <div key={ind} className='flex flex-col items-center text-center p-4 border-red-300 rounded-md shadow-md transform transition-transform duration-300 hover:scale-105'>
                        {data.icon}
                        <h3 className='mt-4 text-xl font-semibold'>{data.title}</h3>
                        <p className='mt-2 text-gray-400 '>{data.desc}</p>
                    </div>
                ))}</div>
        </div>
    )
}

export default Infosection
