import { useState } from "react";

let StateExample1=()=>{
    // let x=100
   // let x = useState(0)
   // console.log(x);
    let [count, setCount] = usestate(0)
    return(
        <div>
            {/* <h1>State Example1 Component</h1> */}
            <h1>{count}</h1>
        
            <button onClick={()=>{setCount(count + 1)}}>Click</button>
        </div>
        
    )
}
export default StateExample1