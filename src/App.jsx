
import { useState } from 'react'
import './App.css'
// import Card from './component/card'

function App() {
 const [color,setColor]=useState("olive")
 return (
    <>
    <div className='w-full h-screen  duration-100'
    style={{backgroundColor:color}}
    >
      <div className=' fixed flex  flex-wrap justify-center bottom-12 inset-x-0 px-2'> 
        <div className='fixed flex flex-wrap justify-center gap-3 shadow-lg  bg-white px-3 py-2 rounded-3xl '>
          <button
          onClick={() => setColor("red")}
          
          className='outline-none px-4 rounded-full text-white  shadow-3xl'
          style={{background:"red"}}>red</button>
          <button
          onClick={() => setColor("green")}
          className='outline-none px-4 rounded-full text-white  shadow-3xl'
          style={{background:"green"}}>green</button>
          <button 
          onClick={() => setColor("blue")}
          className='outline-none px-4 rounded-full text-white  shadow-3xl'
          style={{background:"blue"}}>blue</button>
          <button
          onClick={() => setColor("orange")}
           className=' opacity-25 outline-none px-4 rounded-full text-white  shadow-3xl'
          style={{background:"orange"}}>orange</button>
          <button
          onClick={() => setColor("pink")}
           className='opacity-50 outline-none px-4 rounded-full text-white  shadow-3xl'
          style={{background:"pink"}}>pink</button>
           <button
          onClick={() => setColor("lavender")}
           className='opacity-100 outline-none px-4 rounded-full text-white  shadow-3xl'
          style={{background:"lavender"}}>lavender</button>
          </div> 
        </div>
    </div>
    
    </>
    
  )

  }

  

export default App
