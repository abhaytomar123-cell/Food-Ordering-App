import React, { useContext, useEffect } from 'react'
import { MdFastfood } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { RiShoppingBag4Fill } from "react-icons/ri";
import { useRef } from 'react';
import {dataContext} from './UserContext'
import { food_items } from '../food';
import { useSelector } from 'react-redux';

const Nav = () => {

    const items = useSelector(state=>state.cart)
    console.log(items)

    const inputRef = useRef(null);
    const {input,setInput,cate,setCate,setValid} = useContext(dataContext);

    useEffect(()=>{
        const newFood = food_items.filter((items)=>items.food_name.includes(input) || items.food_name.toLowerCase().includes(input));
        setCate(newFood);
    },[input])

    const handleClick = () => {
        inputRef.current.focus();
    };
  return (
    <div className='w-full h-[100px] flex justify-between items-center px-8'>

        <div className='w-[50px] h-[50px] md:w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl cursor-pointer hover:bg-green-100'>
            <MdFastfood className='w-[30px] h-[30px] text-green-500'/>
        </div>

        <form onClick={handleClick} onSubmit={(e)=>e.preventDefault()} className='w-[55%] md:w-[70%] h-[60%] bg-white rounded-md shadow-md flex  items-center px-5 gap-5 cursor-pointer'>
            <IoSearch className='text-green-500'/>
            <input onChange={(e)=>setInput(e.target.value)} value={input} ref={inputRef} className='w-full outline-0' type="text" placeholder='Search Items...'/>
        </form>

        <div className='w-[50px] h-[50px] md:w-[60px] h-[60px] bg-white flex justify-center rounded-md items-center shadow-2xl relative cursor-pointer hover:bg-green-100'>
            <span className='text-green-500 absolute top-0 right-1'>{items.length}</span>
            <RiShoppingBag4Fill  onClick={()=>setValid("true")} className='w-[30px] h-[30px] text-green-500'/>
        </div>
    </div>
  )
}

export default Nav