import Cart from "./Cart"

let Home = () => {
    let x = 100

    let skills = [10, 20,332]
    return(
        <div>
            <h1>
                Home Component
            </h1>
            <Cart data ={{x,skills}}/>
        </div>
    )
}

export default Home