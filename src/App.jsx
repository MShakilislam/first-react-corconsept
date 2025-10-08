
import Counter from './count'
import Batsman from './batsman'
import './App.css'

function App() {

  function handler() {
    alert("I am clicke")
  }

  const handaleClick3 = () => { 
    alert("clicke me 3")
  }

  return (
    <>

      <h3>Vite + React</h3>
      <Batsman></Batsman>
    <Counter></Counter>

      <button onClick={handler}>Clicke me</button>
      <button onClick={function rander() {
        alert("clicke me 2")
      }}>Clicke me-2</button>
      
      <button onClick={handaleClick3}>Clicke me 3</button>

    </>
  )
}

export default App
