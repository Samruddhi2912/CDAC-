import React, { useState } from 'react'

const Counter1 = () => {
    const [count , setCount] =useState(0);
    if(count===5){
        throw Error ("Count is 5");
    }
  return (
    
    <div>
        <h1>{count}</h1>
        <button onClick={()=>setCount(count+1)}> Click</button>
    </div>
  )
}

export default Counter1