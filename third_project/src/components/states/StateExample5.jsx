import { useState } from "react"

let StateExample5 = () =>{
   let [count, setCount] = useState(0)
   
    return(
        <div>
            <h1>State Example 5 Component</h1>
            <h1>Count : {count}</h1>
            <button onClick = { () =>{
                setCount(count + 10)
                setCount((pre) => {
                    return pre + 20
                })
                setCount ((pre) =>{
                    return pre + 30
                })

            }}>Update Value</button>
        </div>
    )
}

export default StateExample5