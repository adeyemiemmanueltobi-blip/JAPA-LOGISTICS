import { useState } from "react"
import style from "./Component1.module.css"
import Button from "./Button"

const Component1 = () => {
    const [num1, setNum1] = useState("")
    const [num2, setNum2] = useState("")
    const [sum, setSum] = useState(0)

    const calc = () => {
        setSum(Number(num1) + Number(num2))
        setNum1("")
        setNum2("")
        console.log(`Value 1: ${num1} - Value 2: ${num2}`)
        console.log("Calculating...", sum)
    }

    return (
        <div className={style.container}>
            <h1>Component 1</h1>
            <h1>result: {sum}</h1>

            <input
                onChange={(e) => setNum1(e.target.value)}
                value={num1}
                type="text"
                className="border"
                placeholder="input 1.."
            /><br /><br />

            <input
                onChange={(e) => setNum2(e.target.value)}
                value={num2}
                type="text"
                className="border"
                placeholder="input 2..."
            /><br />

            <input
                type="button"
                value="submit"
                onClick={calc}
                className="border"
            />

            <Button
                mystyle={{
                    backgroundColor: "#039238",
                    width: "210px",
                    height: "50px",
                    padding: "10px",
                    color: "#fff"
                }}
                label="Calculate"
                onClick={calc}
            />
        </div>
    )
}

export default Component1