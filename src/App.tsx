import Greeting from './components/Greeting'
import Counter from './components/Counter'
import './App.css'

function App() {
  return (
    <div className="app">
      <p className="app-title">React + TypeScript Demo</p>
      <div className="card">
        <Greeting name="World" />
      </div>
      <div className="card">
        <Counter />
      </div>
    </div>
  )
}

export default App
