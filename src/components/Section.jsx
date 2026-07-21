import React from 'react'

const Section = () => {
    const scro = (ele) => {
        if(ele>0){
            console.log("scrolling up")
        }else{
            console.log("scrolling down")
        }
    }
  return (
    <div className="main" onWheel={(ele) =>{
        scro()
    }} className='box'>
        <p>section1</p>
        <p>section2</p>
        <p>section3</p>
    </div>
  )
}

export default Section