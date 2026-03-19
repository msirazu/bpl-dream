import { useContext } from "react";
import { NavLink } from "react-router-dom";
import AuthContext from "../../auth/context/AuthContext";

const Navbar = () => {
    const user = useContext(AuthContext);
    return (
        <nav className="flex gap-5 justify-center">
            <NavLink to='/'>Home</NavLink>
            <NavLink to='/about'>About</NavLink>
            <NavLink to='/contact'>Contact</NavLink>
            <NavLink to='/dashboard'>Dashboard</NavLink>
        </nav>
    );
};

export default Navbar;