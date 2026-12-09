import React from 'react'
import image1 from '../assets/image1.avif'
import image2 from "../assets/image2.avif";
import image3 from "../assets/image3.avif";
import image4 from "../assets/image4.avif";
import image5 from "../assets/image5.avif";
import image6 from "../assets/image6.avif";
import image7 from "../assets/image7.avif";
import image8 from "../assets/image8.avif";
import image9 from "../assets/image9.avif";
import image10 from "../assets/image10.avif";
import image11 from "../assets/image11.avif";
import image12 from "../assets/image12.avif";
import image13 from "../assets/image13.avif";
import image14 from "../assets/image14.webp";
import image15 from "../assets/image15.avif";
import image16 from "../assets/image16.avif";
import image17 from "../assets/image17.avif";
import image18 from "../assets/image18.avif";
import image19 from "../assets/image19.avif";
import image20 from "../assets/image20.avif";
import image21 from "../assets/image21.avif";
import image22 from "../assets/image22.avif";
import image23 from "../assets/image23.avif";
import image24 from "../assets/image24.avif";
import image25 from "../assets/image25.avif";
import { PiLeafLight } from "react-icons/pi";
import { GiChickenOven } from "react-icons/gi";
import { useDispatch } from 'react-redux';
import { AddItem } from '../redux/CartSlice';
import { MdNoFood } from "react-icons/md";
import { toast } from 'react-toastify';

const FoodCard = ({cate}) => {

  const dispatch = useDispatch();

  return (
    <div className='w-full  mt-10  flex flex-wrap justify-center items-start gap-5 md:gap-10 md:gap-20'>
      {cate.length>1?
      cate.map((card,idx)=>{
        return <div key={idx} className='shrink-0 md:w-[250px] md:h-[370px] w-[166px] h-[305px] px-2 py-2  rounded-xl flex flex-col gap-3 shadow-lg bg-white hover:border-3 border-green-500 hover:scale-110 transition-all duration-150 z-10'>
        <div className='rounded-xl overflow-hidden'>
        <img src={card.food_image} alt="" className='md:w-[250px] md:h-[220px] w-[160px] h-[170px] rounded-xl object-cover'/>
        </div>
        <div>
          <span className='text-sm md:text-xl font-bold'>{card.food_name}</span>
        </div>
        <div className='w-full flex justify-between'>
          <span className='text-lg md:text-xl font-bold text-green-500'>{card.price}/-</span>
          <div className='flex items-center gap-2'>
          <span className='text-sm md:text-lg text-green-500'>{card.food_type}</span>
          {card.food_type==="veg"?<PiLeafLight  className='text-lg font-bold text-green-500'/>:<GiChickenOven className='text-lg font-bold text-green-500'/>}
          </div>
        </div>
        <button className='md:w-[235px] md:h-[40px] w-[150px] h-[30px] flex items-center justify-center bg-green-300 rounded-lg py-2 hover:text-gray-500 hover:bg-green-500 cursor-pointer transition-all duration-70' onClick={()=>{dispatch(AddItem({id:card.id,name:card.food_name,price:card.price,image:card.food_image,qty:1}));toast.success("item added")}}>Add to Dish</button>
      </div>
      }):<MdNoFood className='w-[500px] h-[150px] text-green-500'/>}
      
    </div>
  )
}

export default FoodCard