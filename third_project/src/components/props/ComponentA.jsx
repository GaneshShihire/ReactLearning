import ComponentB from "./ComponentB"

let ComponentA = () =>{
    let d = 234
    return(
    <div>
        <h1>Component A</h1>
        <ComponentB data = {d}/>
    </div>
    )
}

export default ComponentA