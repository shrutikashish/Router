
import {Link, Route,Routes} from "react-router"
import Home from "./Home"
import About from "./About"
import Login from "./Login"
function App() {
  
  return (
    <>
    <Link to= "/"> <h2>Home</h2></Link>
    <Link to= "/about"><h2>About</h2></Link>
    <Link to= "/login"><h2>Login</h2></Link>
    
    <Routes>
    <Route  path = "/" element={<Home />}></Route>
    <Route  path = "/about" element={<About />}></Route>
    <Route path = "/login" element= {<Login />}></Route>
    </Routes>
      
    </>
  )
}

export default App
