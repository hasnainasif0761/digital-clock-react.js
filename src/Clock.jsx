import React, { useEffect, useState } from 'react'

const Clock = () => {
  
    const [time, setTime] = useState(0);
    const [color, setColor] = useState('white');



    useEffect(()=>{
        setInterval(()=>{
            setTime(new Date().toLocaleTimeString())
        },1000)
    },[])


    return (
    <div>
        <h2>Digital Clock time</h2>
              <select onChange={(elem)=>setColor(elem.target.value)}>
                <option value="red">Red</option>
                <option value="blue">Blue</option>
                <option value="green">Green</option>
                <option value="yellow">Yellow</option>
                <option value="orange">Orange</option>
              </select>
        <h3 style={{color:color,backgroundColor:'black',width:'150px',textAlign:'center',borderRadius:'5px',margin:'auto'}}>
            {time}
            </h3>
    </div>
  )
}

export default Clock