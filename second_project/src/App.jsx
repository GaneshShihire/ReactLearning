import Home from "./components/Home"
import Profile from "./components/Profile"
import About from "./components/About";

let App=()=>{
    let x=100;
    return(
        <div>
            <h1>Hello React</h1>
            <Home></Home>
            <Profile></Profile>
            <h1>{x}</h1>
            <About></About>
        </div>
    )
}
export default App