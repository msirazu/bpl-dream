import { NavLink } from "react-router-dom";

const Navbar = () => {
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