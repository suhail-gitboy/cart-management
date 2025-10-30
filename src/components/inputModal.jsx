import React, { useRef } from 'react'

const InputModal = ({ Setinput, shipping, Setshipping }) => {
    const inputRef = useRef()

    const HandleClick = (e) => {
        if (inputRef.current === e.target) {
            Setinput(false)
        }
    }
    const HandleChange = (e) => {
        Setshipping(e.target.value)
    }
    return (
        <div ref={inputRef} className='inset-0 fixed backdrop-blur-xs bg-white/10 flex items-center justify-center' onClick={(e) => HandleClick(e)}>

            <div className='w-[50%] h-[50%] bg-grey-400 flex items-center justify-center bg-white text-black flex-col space-y-3'>
                <h1>Edit Address</h1>
                <input placeholder="your address" className=' border-1 w-[60%] py-4 text-center' value={shipping} onChange={HandleChange} />
                <button onClick={() => Setinput(false)} className='px-6 py-2 bg-blue-400 text-white hover:bg-white hover:text-black transition-all rounded-md'>Save</button>
            </div>
        </div>
    )
}

export default InputModal