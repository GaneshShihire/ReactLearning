import { useState } from "react"

let StateExample3 = () =>{
    let [skills, setSkils] = useState(["HTML", "CSS", "JS", "React"])
    console.log(skills);
    let [products, setProducts] = useState(["P1", "p2", "p3"])
    console.log(products)
   
    return (
       
        <div>
            <h1>StateExample 3 State App</h1>
            {
                skills.map((ele, idx) => {
                    return(
                        <div key = {idx}>{ele}</div>
                        // <li key = {idx}>{ele}</li>
                    )
                })
            }

            {
                products.map((ele, idx) => {
                    return(
                    <div key = {idx}>{ele}</div>
                    )
                    
                })
            }
        </div>
    )

}
export default StateExample3