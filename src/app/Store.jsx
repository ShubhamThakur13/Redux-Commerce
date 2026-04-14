const { configureStore } = require("@reduxjs/toolkit");
import CartProduct from '../feature/CartSlicer'

export let store = configureStore({
    reducer:{
        CartItem: CartProduct,
    }
})