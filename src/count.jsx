import { useState } from "react"

export default function Counter() {
    
    const [count, setCount]= useState(0)
    const handler=()=>{
        const newCount = count +1;
        setCount(newCount)
    }
    return(
        <div className="student">
            <h3>Count : {count}</h3>
            <button onClick={handler}>Add</button>
        </div>
    )
}