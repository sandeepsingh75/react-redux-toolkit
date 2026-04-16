import React from 'react'
import { useDispatch, useSelector } from 'react-redux';

const Home = () => {
    const dispatch  = useDispatch()

    const value = useSelector((state)=>state.custom.c)
console.log(value)

    const addBtn = ()=>{
        console.log("add home comp")
        dispatch({
            type: "increment"
        })
    }

    const addBtn10 = () =>{
        dispatch({
            type: "incrementByValue",
            payload: 10
        })
    }

    const subBtn = () =>{
        dispatch({
            type:"decrement"
        })
    }

  return (
    <div>
      <h2> {value} </h2>
      <button onClick={addBtn}> increment </button>
      <button onClick={subBtn}> decrement </button>
      <button onClick={addBtn10}> decrement by 10 </button>
    </div>
  )
}

export default Home
