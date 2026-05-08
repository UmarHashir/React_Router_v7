//import React from 'react'
import  {BrowserRouter as Router, Route, Routes} from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
//import Navbar from './Components/Navbar'
import User from './Pages/User'
import Dynamic_Routing from './Pages/Dynamic_Routing'
import Nav from './Components/Nav'
const App = () => {
  return (
    <>
    <Router>
      {/* <Navbar /> */}
      <Nav />
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/about' element={<About />}/>
        <Route path='/contact' element={<Contact />}/>
        <Route path='/user' element={<User />}/>
        <Route path='/user' element={<User />}/>
        <Route path='/user/:slug' element={<Dynamic_Routing />}/>
      </Routes>
    </Router>
    </>
  )
}

export default App;