import React, { useState } from 'react'

const FuncCounter = () => {
  const [count, setCount]=useState(34)
  const plus=()=>{
    setCount(count+1)
  }
  const reset=()=>{
    setCount(0)
  }
  const minus=()=>{
    setCount(count-1)
  }
  return (
    <div>
      <h1>tenizbek counter</h1>
      <h3>{count}</h3>
      <button onClick={plus}>+</button>
      <button onClick={reset}>reset</button>
      <button onClick={minus}>-</button>
    </div>
  )
}

export default FuncCounter