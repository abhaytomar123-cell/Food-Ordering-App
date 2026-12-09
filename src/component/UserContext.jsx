import React, { createContext, useState } from 'react'
import { food_items } from '../food';
export const dataContext = createContext();

const UserContext = ({children}) => {
    const [input,setInput] = useState("");
    const [cate,setCate] = useState(food_items);
    const [valid,setValid] = useState("false");
    const data = {
        input,setInput,cate,setCate,valid,setValid
    }
  return (
    <div>
        <dataContext.Provider value={data}>
            {children}
        </dataContext.Provider>
    </div>
  )
}

export default UserContext