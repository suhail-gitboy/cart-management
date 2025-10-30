import React from 'react'
import new2 from "./../images/new2.jpeg"
import new1 from "./../images/new1.jpeg"
import new3 from "./../images/new3.jpeg"
const SectionCategory = () => {

    const SectionCategory = [
        {
            title: "men",
            img: new2
        }, {
            title: "woman",
            img: new1
        }, {
            title: "kids",
            img: new3
        }
    ]

    return (
        <div className='container grid grid-cols-1  md:grid-cols-3 mt-8 mb-8 gap-7 '>
            {SectionCategory.map((item, ind) => (
                <div key={ind} className='mx-20 md:mx-0  relative rounded-md shadow-md flex justify-center items-center h-64 transform transition-transform duration-200 hover:scale-105'>
                    <img src={item.img} alt="" className='w-full h-full object-cover rounded-lg shadow-md' />
                    <h3 className='text-2xl absolute font-semibold text-fuchsia-50'>{item.title}</h3>
                </div>
            ))}
        </div>
    )
}

export default SectionCategory
