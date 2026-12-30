import { Component } from "react";

class StateExample2 extends Component{
    state = {
        count : 0
    }
    render(){
        console.log(this.state)
        return(
            <div>
                <h1>Class Component with State</h1>
                <h1>{this.state.count}</h1>
                <button onClick={() => {
                    this.setState({count : this.state.count + 1})
                }}>+</button>

                <button onClick={() => {
                    this.setState({count : this.state.count - 1})
                }}>-</button>

            </div>
        )
    }
}

export default StateExample2