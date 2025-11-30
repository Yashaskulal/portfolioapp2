import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
const [w,setW]=useState(""), [h,setH]=useState(""), [b,setB]=useState("");
return(
  <div>
    <h1> BMI CALCULATOR</h1>
    <input
    placeholder="kg"
    value={w}
    onChange={e=>setW(e.target.value)}/>
    <br/>
    <input
    placeholder="cm"
    value={h}
    onChange={e=>setH(e.target.value)}/>
    <br/>
    <button onClick={()=>setB((w/(h/100*h/100)).toFixed(2))}>CALCULATE</button>
    {b && <div> BMI is : {b}</div>}


  </div>
)
}

export default App;
