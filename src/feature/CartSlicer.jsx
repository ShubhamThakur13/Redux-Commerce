import { createSlice } from "@reduxjs/toolkit";

let CartSlicer =  createSlice({
    name: "CartProduct",
    initialState: {
        Cart:[null]
    },
    reducers:{
        AddCart: () => {
            console.log(Hello);
            
        }
    }
})

let {AddCart} = CartSlicer.actions;

export default CartSlicer.reducer;
