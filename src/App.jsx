import { useState } from 'react'
import './App.css'
import Home from './Components/Home'
function App() {
  const[count,setCount]= useState(0)
  function change(){
    setCount(count+1)
  }

  return (
    <>
     <h1>WELCOME TO {name}</h1> 
     <button onClick={change}> Like {count}</button>
     <Home/>
    </>
  )
}

export default App