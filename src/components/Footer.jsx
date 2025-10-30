import React from 'react'
import { FaFacebook, FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa"
import { Link } from "react-router-dom"
const Footer = () => {
    return (
        <footer className='p-5   px-4 md:px-16 lg:px-24 py-8 text-white bg-gray-950 '>
            <div className='container grid grid-cols-1 md:grid-cols-3 gap-8'>
                <div className='text-center'>
                    <h3 className='text-3xl font-semibold '>Suhails-Cart</h3>
                    <p className='mt-6 text-justify px-10'>Your one stop for all your needs.shop with us and experience the best online
                        shopping center
                    </p>
                </div>
                <div className='flex items-center justify-center flex-col md:items-center  '>
                    <h3 className='text-lg font-semibold'>Quick Liinks</h3>
                    <ul>
                        <li ><Link className='text-gray-400 hover:text-white'>Home</Link></li>
                        <li><Link className='text-gray-400 hover:text-white'>shop</Link></li>
                        <li><Link className='text-gray-400 hover:text-white'>contact us</Link></li>
                        <li><Link className='text-gray-400 hover:text-white'>about us</Link></li>
                    </ul>
                </div>
                <div className=''>
                    <h4 className='text-1xl font-semibold mb-5'>Follow US</h4>
                    <div className='flex flex-row gap-7 mb-5 text-center'>

                        <a href=""> <FaFacebook /></a>
                        <a href=""> <FaTwitter /></a>
                        <a href=""> <FaGithub /></a>
                        <a href=""> <FaLinkedin /></a>
                    </div>
                    <form action="" className='relative'>
                        <input type="text" placeholder='enter your gmail' className='w-9/12 md:w-full border rounded-md p-3' />
                        <button className='absolute top-3 right-4'>Subscribe</button>
                    </form>
                </div>
            </div>
        </footer>
    )
}

export default Footer
