import { useState } from 'react'
import './App.css'
import {Home} from './pages/Index.js'
import Body from './components/Body.jsx'
import {Toaster} from 'react-hot-toast'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <Body />
        <Toaster />
      </div>
    </>
  )
}

export default App
