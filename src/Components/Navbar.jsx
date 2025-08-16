import { Link } from "react-router-dom";
import './NavBar.css';


function Navbar(){
    return(
       <nav className="nav">
    
            <div>
                <Link to="/auth/login">Login</Link>
            </div>
            <div>
                <Link to="/clients" className="link">Clients</Link>
            </div>
                
            <div>
                <Link to="/salons" className="link">Salons</Link>
            </div>
                <div>
                     <Link to="/masters" className="link">Masters</Link>
            </div>
            <div>
                <Link to="/admins" className="link">Admins</Link>
            </div>
          
            <div>
                <Link to="/massages" className="link">Massages</Link>
            </div>

            <div>
                <Link to="/cabinets" className="link">Cabinets</Link>
            </div>

            <div>
                <Link to="/appointments/paginated" className="link">Paginated</Link>
            </div>
   
       </nav>     
    );
}
export default Navbar;