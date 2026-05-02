import Sidebar from './components/Sidebar'
import Header from './components/Header'
import LeftPanel from './components/LeftPanel'
import HeroBanner from './components/HeroBanner'
import LatestMatches from './components/LatestMatches'
import './App.css'

function App() {
  return (
    <div className="app">
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="content-area">
          <LeftPanel />
          <div className="right-content">
            <HeroBanner />
            <LatestMatches />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
