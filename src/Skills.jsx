import React, { useState } from 'react'

const Skills = () => {

    const [skills,setSkills] = useState([]);

    const handleEvent = (elem) =>{
        console.log(elem.target.value , elem.target.checked);

        if(elem.target.checked){
            setSkills([...skills,elem.target.value])
        }else{
            setSkills([...skills].filter((items)=>items != elem.target.value))
        }
    }
    
    return (
    <div>
        <input type="checkbox" onChange={handleEvent} id='php' value="php" />
        <label htmlFor="php">Php</label>
        <br /><br />
        <input type="checkbox" onChange={handleEvent} id='js' value="js" />
        <label htmlFor="js">Js</label>
        <br /><br />
        <input type="checkbox" onChange={handleEvent} id='node' value="node" />
        <label htmlFor="node">Node</label>
        <br /><br />
        <input type="checkbox" onChange={handleEvent} id='python' value="python" />
        <label htmlFor="python">Python</label>
        <br /><br />
        <h3>{skills.toString()}</h3>
    </div>
  )
}

export default Skills