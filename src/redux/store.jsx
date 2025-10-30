import { configureStore } from "@reduxjs/toolkit"
import cartSlice from "./cartone.jsx"
import productSlice from "./product.jsx"
const store = configureStore({
    reducer: {
        cart: cartSlice,
        product: productSlice
    }

})


export default store;