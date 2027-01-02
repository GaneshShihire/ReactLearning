import ComponentC from "./ComponentC"

let ComponentB = ({data}) =>{
    return(
    <div>
        <h1>Component B</h1>
        <ComponentC data = {data}/>
    </div>
    )
}

export default ComponentB