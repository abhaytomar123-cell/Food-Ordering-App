import {configureStore} from '@reduxjs/toolkit'
import cartSlice from './CartSlice'

export const store = configureStore({
    reducer:{
        cart:cartSlice
    }
})

store.subscribe(() => {
    const cartItems = store.getState().cart;

    localStorage.setItem("cart", JSON.stringify(cartItems));
});