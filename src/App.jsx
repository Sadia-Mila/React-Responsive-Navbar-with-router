import { Route, Routes } from 'react-router'
import './App.css'
import Home from './component/pages/Home'
import Rootlayout from './component/layouts/Rootlayout'
import Shop from './component/pages/Shop'
import About from './component/pages/About'

function App() {
  

  return (
  <>
  <Routes>
    <Route path={"/"} element={<Rootlayout/>}>
      <Route path={"/"} element={<Home/>} />
      <Route path={"/shop"} element={<Shop/>} />
      <Route path={"/about"} element={<About/>} />
    </Route>
  

  

  
</Routes>

  </>
  )
}

export default App
