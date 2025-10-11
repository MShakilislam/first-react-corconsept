import { useState } from "react"

export default function Batsman() {

    const [runs, setRuns] = useState(0)
    const [sixes, setSixes] = useState(0)
    const handlerSingle = () => {
        const updateRuns = runs + 1;
        setRuns(updateRuns)
    }
    const handla = () => {
        const updater = runs + 4;
        setRuns(updater)
    }
    const sixhandler = () => {
        const updateScour = runs + 6;
        const updateSix = sixes + 1;
        setSixes(updateSix)
        setRuns(updateScour)
    }
    return (
        <div className="student">
            <h2>Player : Bangladesh</h2>
            <h3>Six : {sixes}</h3>
            {
                runs > 50 && <p>Your scour : 50</p>
            }
            <h1>Scour : {runs}</h1>
            <button onClick={handlerSingle}>Single</button>
            <button onClick={handla}>Four</button>
            <button onClick={sixhandler}>Six</button>
        </div>
    )
}