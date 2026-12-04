import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import Tabs from './pages/Tabs'
import TabDetail from './pages/TabDetail'
import News from './pages/News'
import Pro from './pages/Pro'
import About from './pages/About'
import NotFound from './pages/NotFound'

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tabs" element={<Tabs />} />
        <Route path="/tabs/:tabId" element={<TabDetail />} />
        <Route path="/news" element={<News />} />
        <Route path="/pro" element={<Pro />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App