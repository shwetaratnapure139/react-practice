import { useState } from 'react'
import CounterExample from './CounterExample'
import ToggleText from './ToggleText'
import AnotherExample from '../AnotherExample'
import SectionToggle from './SectionToggle'
import SwitchExample from './SwitchExample'
import ShapChange from './ShapChange'
import CounterDemo from '../CounterDemo'
import ColorBox from '../ColourBox'

function App() {
  const [count, setCount] = useState(0)
  const [rCounter, setRcounter] = useState(10)
  const [mCounter, setMcounter] = useState(2)

  return (
    <>
      <h1>Main Counter: {count}</h1>
      <h2>Reverse Counter: {rCounter}</h2>
      <h2>Multiply Counter: {mCounter}</h2>

      <button onClick={() => setCount(count + 1)}>Increase Counter</button>
      <button onClick={() => setRcounter(rCounter - 1)}>Decrease Counter</button>
      <button onClick={() => setMcounter(mCounter ** mCounter)}>Multiply Counter</button>
      <CounterExample/>
      <ToggleText/>
      <AnotherExample/>
      <SectionToggle/>
      <SwitchExample/>
      <ShapChange/>
      <CounterDemo/>
      <ColorBox/>
    </>
  )
}

export default App
