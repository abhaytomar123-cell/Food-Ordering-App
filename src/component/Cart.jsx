import React, { useContext } from 'react'
import { RxCross2 } from "react-icons/rx";
import { RiDeleteBin5Line } from "react-icons/ri";
import { useDispatch, useSelector } from 'react-redux';
import { RemoveItem ,IncreamentQty,DecreamentQty } from '../redux/CartSlice';
import { dataContext } from './UserContext';
import { toast } from 'react-toastify';

const Cart = () => {
    const items = useSelector(state=>state.cart);
    const dispatch = useDispatch();
    const {setValid} = useContext(dataContext);

    let Subtotal = items.reduce((total,item)=>total+(item.qty*item.price),0);
    let Deliveryfee = 20;
    let Taxes = Subtotal*0/5/100;
    let Total = Subtotal+Deliveryfee+Taxes;

  return (
    <div className=' w-full md:w-[40vw] h-full bg-white absolute right-0 top-0 z-20 px-6 py-5 overflow-y-auto fixed'>
        
            <div className='flex justify-between'>
               <span className='text-green-500 text-lg font-medium'>Order items</span>
               <RxCross2 onClick={()=>setValid("false")} className='text-green-500 text-3xl font-extrabold cursor-pointer'/>
            </div>


        {items.length>0?<div>
        <div className='max-h-[480px] overflow-scroll px-6 py-5 scrollbar-none border-b-2'>
        {items.map((item)=>{
            return <div key={item.id} className='w-full h-[110px] md:h-[130px] mt-5 flex justify-between items-center shadow-xl px-2 rounded-2xl py-2'>
                      <div className='w-[70%] md:w-[60%] flex justify-between items-center'>
                         <div className='w-[200px] h-[100px] overflow-hidden rounded-2xl md:mt-0 mt-12 mr-2'>
                           <img className='object-cover rounded-2xl' src={item.image} alt="" />
                         </div>
                      <div className='flex flex-col gap-2 w-[200px] flex flex-col items-center'>
                          <span className='text-md font-semibold'>{item.name}</span>

                      <div className='w[60px] h-[30px] flex justify-center items-center shadow-xl rounded-xl '>
                        <button className='w-[30%] h-full border-2 px-2 rounded-l-2xl border-green-500 cursor-pointer hover:bg-green-100' onClick={()=>dispatch(DecreamentQty(item.id))}>-</button>
                        <span className='w-[40%] h-full bg-gray-200 px-4 py-1'>{item.qty}</span>
                        <button className='w-[30%] h-full border-2 border-green-500 rounded-r-2xl px-2 cursor-pointer hover:bg-green-100' onClick={()=>dispatch(IncreamentQty(item.id))}>+</button>
                     </div>
                  </div>
                </div>

            <div className='flex flex-col gap-3 items-end'>
                <span className='text-green-500 text-lg font-medium'>Rs {item.price}/-</span>
                <RiDeleteBin5Line className='cursor-pointer text-2xl text-red-700' onClick={()=>dispatch(RemoveItem(item.id))}/>
            </div>
        </div>
        })}
        </div>

        <div className='w-full mt-3 flex flex-col gap-2'>
            <div className='flex justify-between'>
                <span className='text-lg'>Subtotal</span>
                <span className='text-lg font-semibold text-green-500'>Rs {Subtotal}/-</span>
            </div>
            <div className='flex justify-between'>
                <span className='text-lg'>Taxes</span>
                <span className='text-lg font-semibold text-green-500'>Rs {Taxes}/-</span>
            </div>
            <div className='flex justify-between border-b-2'>
                <span className='text-lg'>Delivery fee</span>
                <span className='text-lg font-semibold text-green-500'>Rs {Deliveryfee}/-</span>
            </div>
            <div className='flex justify-between'>
                <span className='text-xl'>Total</span>
                <span className='text-xl font-bold text-green-500'>Rs {Total}/-</span>
            </div>
        </div>

        <button className='w-full bg-green-500 text-lg rounded-xl hover:bg-green-400 hover:text-gray-300 transition-all cursor-pointer mt-1 ' onClick={()=>toast.success("Order placed")}>Order Place</button>
        </div>:<div className='w-[100%] h-[100%] flex justify-center items-center text-2xl font-bold text-green-500'>empty!</div>}

        
    </div>
  )
}

export default Cart