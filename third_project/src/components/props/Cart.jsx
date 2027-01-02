let Cart = (props) => {
    console.log(props.data)
    return(
        <div>
            <h1>Cart Component</h1>
            <h1>X : {props.data.x}</h1>
            <h1>Skills</h1>
           {
            
            props.data.skills.map((ele, idx) => {
                return(
                    <li key = {idx}>{ele}</li>
                )
            })
           }
        </div>
    )
}

export default Cart