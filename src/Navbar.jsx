import React from 'react'
import { useContext } from 'react'
import MyContext from './MyContext'
import "./Style.css"

function Navbar() {
  const{color,setColor}=useContext(MyContext)

  const colorChange=()=>{
    if(color=="#F5F3FF")
    {
      setColor("#cfc5ff")
    }
    else{ 
      setColor("#F5F3FF")
    }
    
  }
  return (
    <div>

      <div className='heading_content'><h2 className="student_task">Student Task Manager </h2></div>
      {/* <button onClick={colorChange}>colorChange</button> */}
      </div>

      
    
    
  )
}

export default Navbar