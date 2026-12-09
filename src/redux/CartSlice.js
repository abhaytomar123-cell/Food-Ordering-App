import { createSlice } from "@reduxjs/toolkit";

const initialState = JSON.parse(localStorage.getItem("cart")) || [];
console.log(initialState);
const cartSlice = createSlice({
    name:"cart",
    initialState:initialState,
    reducers:{
        AddItem:(state,action)=>{
            let Exist = state.find((item)=>item.id===action.payload.id);

            if(Exist){
                return state.map((item)=>(item.id===action.payload.id?{...item,qty:item.qty+1}:item))
            }else{
                state.push(action.payload);
            }
        },
        RemoveItem:(state,action)=>{
            return state.filter((item)=>{
                return item.id!==action.payload
            })
        },
        IncreamentQty:(state,action)=>{
            return state.map((item)=>(item.id===action.payload?{...item,qty:item.qty+1}:item))
        },
        DecreamentQty:(state,action)=>{
            return state.map((item)=>item.id===action.payload && item.qty>1?{...item,qty:item.qty-1}:item)
        }
    }
})

export const {AddItem,RemoveItem,IncreamentQty,DecreamentQty} = cartSlice.actions;
export default cartSlice.reducer