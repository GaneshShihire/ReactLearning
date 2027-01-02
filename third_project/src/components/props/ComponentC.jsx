import ComponentD from "./ComponentD"

let ComponentC = ({data}) =>{
    return(
    <div>
        <h1>Component C</h1>
        <ComponentD data = {data}/>
    </div>
    )
}

export default ComponentC