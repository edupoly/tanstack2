import React, { useState } from 'react'

function Counter() {
    const [count,setCount]:[number,Function]=useState(0);
  return (
    <div>
        <h1>Counterrrrr:{count}</h1>
        <button className='border px-2 m-2' onClick={()=>{setCount(count+1)}}>Inc</button>
        <button className='border px-2 m-2' onClick={()=>{setCount(count-1)}}>Dec</button>
    </div>
  )
}

export default Counter