import { useEffect, useState } from "react"
function Background() {
    const [bgColor, setBgColor] = useState("white")


    useEffect(() => {
        document.body.style.backgroundColor = bgColor
    }, [bgColor])

    return (
        <>
            <h1>Background {bgColor}</h1>
            <button onClick={() => setBgColor("red")}>Red</button>
            <button onClick={() => setBgColor("green")}>Green</button>
            <button onClick={() => setBgColor("blue")}>Blue</button>
            <button onClick={() => setBgColor("olive")}>olive</button>
            <button onClick={() => setBgColor("pink")}>Pink</button>
            <button onClick={() => setBgColor("azure")}>azure</button>
        </>
    )
}

export default Background