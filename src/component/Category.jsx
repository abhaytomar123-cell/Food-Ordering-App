import React, { useContext } from 'react'
import { TiThSmall } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { TbSoup } from "react-icons/tb";
import { CiBowlNoodles } from "react-icons/ci";
import { GiFullPizza } from "react-icons/gi";
import { FaHamburger } from "react-icons/fa";
import { MdOutlineFoodBank } from "react-icons/md";
import { dataContext } from './UserContext';

const Category = ({filter}) => {
    const input = useContext(dataContext);

    const categories = [
        {
            id:1,
            name:"All",
            img:<TiThSmall className='text-green-500 w-[80px] h-[100px]'/>
        },
        {
            id:2,
            name:"Breakfast",
            img:<MdOutlineFreeBreakfast className='text-green-500 w-[80px] h-[100px]'/>
        },
        {
            id:3,
            name:"Soups",
            img:<TbSoup className='text-green-500 w-[80px] h-[100px]'/>
        },
        {
            id:4,
            name:"Pasta",
            img:<CiBowlNoodles className='text-green-500 w-[80px] h-[100px]'/>
        },
        {
            id:5,
            name:"Main_Course",
            img:<MdOutlineFoodBank className='text-green-500 w-[80px] h-[100px]'/>
        },
        {
            id:6,
            name:"Pizza",
            img:<GiFullPizza className='text-green-500 w-[80px] h-[100px]'/>
        },
        {
            id:7,
            name:"Burger",
            img:<FaHamburger className='text-green-500 w-[80px] h-[100px]'/>
        }
    ]

  return (
    <div className='w-full flex flex-wrap md:flex-nowrap gap-5 md:gap-10 justify-center items-center md:px-40 px-[7px]'>
        {categories.map((card)=>{
            return <div onClick={()=>filter(card.name)} key={card.id} className='w-[80px] h-[70px]  md:w-[200px] md:h-[130px] flex flex-col justify-between items-center bg-white rounded-md shadow-md cursor-pointer  hover:bg-green-100'>

                <div className='flex justify-center w-[30px] h-[30px] mt-[-15px] md:w-[100px] md:h-[100px] md:mt-0'>{card.img}</div>
                <span className='text-center text-xs md:text-xl md:mb-5'>{card.name}</span>
            </div>
        })}
    </div>
  )
}

export default Category