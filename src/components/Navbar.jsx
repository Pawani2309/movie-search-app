import { Link } from "react-router-dom";
function Navbar(){
    return (
        <nav className="navbar">
            <h2 className="logo">Movie Search App</h2>
        <div className="nav-links"> 
            <Link to="/">Home</Link>
            <Link to="/favorites">Favorites</Link>
            <Link to="/movie">MovieDetails</Link>
        </div>
        </nav>
    );
}
export default Navbar;