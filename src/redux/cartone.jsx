import { createSlice } from "@reduxjs/toolkit";

const INItialalSate = {
    cart: [],
    totalPrice: 0,
    totalQauntity: 0
}

const cartSlice = createSlice({
    name: "cart",
    initialState: INItialalSate,
    reducers: {
        setCarts: (state, action) => {
            const newItem = action.payload;
            const itemIndex = state.cart.find((data) => data.id === newItem.id)
            if (itemIndex) {
                itemIndex.quantity++;
                itemIndex.totalPrice += newItem.price

            } else {
                state.cart.push({
                    id: newItem.id,
                    name: newItem.name,
                    price: newItem.price,
                    quantity: 1,
                    totalPrice: newItem.price,
                    image: newItem.img
                })
            }
            state.totalPrice += newItem.price
            state.totalQauntity++
        },
        RemoveCart: (state, action) => {
            const item = action.payload
            const Checkexistene = state.cart.find((data) => data.id === item.id)
            if (Checkexistene) {
                state.totalPrice -= Checkexistene.totalPrice,
                    state.totalQauntity -= Checkexistene.quantity
                state.cart = state.cart.filter((items) => items.id !== item.id)

            }

        },
        Increment: (state, action) => {

            const Items = action.payload
            const Cartitemfind = state.cart.find((data) => data.id === Items.id)
            if (Cartitemfind) {
                Cartitemfind.quantity++;
                Cartitemfind.totalPrice += Items.price
            }
            state.totalPrice += Cartitemfind.price
            state.totalQauntity++
        },
        Decrement: (state, action) => {
            const ITemdecr = action.payload
            const Checkitem = state.cart.find((items) => items.id === ITemdecr.id)
            if (Checkitem) {
                Checkitem.quantity--;
                Checkitem.totalPrice -= ITemdecr.price
            }
            state.totalQauntity--;
            state.totalPrice -= Checkitem.price
        }
    }

})

export const { setCarts, RemoveCart, Increment, Decrement } = cartSlice.actions
export default cartSlice.reducer