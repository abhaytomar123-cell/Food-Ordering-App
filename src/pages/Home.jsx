import React, { useContext } from 'react'
import Nav from '../component/Nav'
import Category from '../component/Category'
import FoodCard from '../component/FoodCard'
import { food_items } from '../food';
import { useState } from 'react'
import { dataContext } from '../component/UserContext';
import Cart from '../component/Cart';

const Home = () => {

  const {input,cate,setCate,valid} = useContext(dataContext);

  function filter(category){
    if(category==="All"){
      setCate(food_items);
    }else{
      const newFood = food_items.filter((item)=>(item.food_category===category))
      setCate(newFood)
    }
  }
  return (
    <div className='bg-slate-200 w-full h-screen overflow-y-scroll relative'>
       <Nav/>
       {!input?<Category filter={filter}/>:null}
       <FoodCard cate={cate}/>
       {valid==="true"?<Cart/>:''}
    </div>
  )
}

export default Home