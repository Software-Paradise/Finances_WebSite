import { BrowserRouter as Router } from 'react-router-dom'
import AppRoutes from '../src/App.Routes'
import '../src/styles/index.scss'

function App() {
  return (
    <div className="App">
      <Router>
        <AppRoutes />
      </Router>
    </div>
  )
}

export default App
