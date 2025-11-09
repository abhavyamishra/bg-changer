import { useState } from 'react'
import './App.css' 

function App() {
  let [bg, setBg] = useState("White")
 
  const changeColor = (color) => {
    setBg(color)
    document.body.style.backgroundColor = color
  }
  return (
    <>
  <div style= {{backgroundColor: "White", display: "flex", flexDirection: "row", gap: "10px", justifyContent: "centre", position: "fixed", bottom: 45, left: "50%", transform: "translate(-50%, -50%)", padding: "10px", borderRadius: "8px", border: "4px solid Black" }}>
    <button onClick={() => changeColor("Red")} >Red</button>
    <button onClick={() => changeColor("Green")} style={{backgroundColor: "Green"}} >Green</button>
    <button onClick={() => changeColor("Blue")} style={{backgroundColor: "Blue"}}>Blue</button>
    <button onClick={() => changeColor("Yellow")} style={{backgroundColor: "Yellow", color: "Black"}}>Yellow</button>
  </div>   
    </>
  )
}

export default App
