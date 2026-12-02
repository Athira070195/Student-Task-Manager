import React from 'react'
import { useState} from 'react'
import Navbar from './Navbar'
import MyContext from './MyContext'
import Adddetails from './Adddetails'
function App() {
  const[color,setColor]=useState("#F5F3FF")
  return (
    <div>
      <MyContext.Provider value={{color,setColor}}>
              <div style={{backgroundColor:color,height:"100vh"}} className="color">

      <Navbar/>
      <Adddetails/>
      </div>
      </MyContext.Provider>
    </div>

  
  )
}

export default App