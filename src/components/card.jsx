import { useState } from "react"

function Count() {

    let [count, setCount] = useState(1)

    const Addvalur = () => {
        setCount(count + 1)
    }

    const Subvalur = () => {
        setCount(count - 1)
    }

    return (
        <>
            <h2>Count {count >= 0 ? count : null} </h2>
            <button onClick={Addvalur}>Increase</button>
            < button onClick={Subvalur}>Decrease</button >
        </>

    )
}

export default Count