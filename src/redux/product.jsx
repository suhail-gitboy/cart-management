import { createSlice } from "@reduxjs/toolkit";

const INItialalSate = {
    product: [],
    SearchTerm: (""),
    FilterSearch: []
}

const productSlice = createSlice({
    name: "product",
    initialState: INItialalSate,
    reducers: {
        setProducts: (state, action) => {
            state.product = action.payload
        }
        ,
        SetSearchterm: (state, action) => {
            state.SearchTerm = action.payload
            state.FilterSearch = state.product.filter(products =>
                products.name.toLowerCase().includes(state.SearchTerm.toLowerCase())
            )

        }
    }

})

export const { setProducts, SetSearchterm } = productSlice.actions
export default productSlice.reducer