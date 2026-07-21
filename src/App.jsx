import React, { Component, useState } from 'react'
import Comp from './components/comp'
import Section from './components/Section'

const App = () => {
  
  const [num, setnum] = useState(0)

  function incre(){
    setnum(num+1)
  }
  function decre(){
    setnum(num-1)
  }
  function incre5(){
    setnum(num+5)
  }
  function claer(){
    setnum(0)
  }
  return (
    <div className='box'>
      <div className="h11"><h1>{num}</h1></div>
      <button onClick={incre}>Increase</button>
      <button onClick={decre}>Decrease</button>
      <button onClick={incre5}>Incre 5 </button>
      <button onClick={claer}>Clear</button>
    </div>
  )
}

export default App