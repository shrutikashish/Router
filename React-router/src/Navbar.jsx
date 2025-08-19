import { Link } from "react-router"
export default function NavBar(){
  return<div>
      <Link to= "/"> <h2>Home</h2></Link>
    <Link to= "/about"><h2>About</h2></Link>
    <Link to= "/login"><h2>Login</h2></Link>
  </div>
    
}