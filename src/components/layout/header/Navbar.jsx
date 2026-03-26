import { Link } from 'react-router-dom';
import logoImg from '../../../assets/icons/logo.png';
import dollarLogo from '../../../assets/icons/dollar-1.png';

const Navbar = () => {
    return (
        <nav className="flex flex-col md:flex-row justify-between py-5 gap-5">
  <div className="flex justify-center">
    <Link to='/'><img className='w-15' src={logoImg}/></Link>
  </div>
  <div className='flex items-center gap-5 flex-wrap justify-center'>
    <Link>Home</Link>
    <Link>Fixture</Link>
    <Link>Teams</Link>
    <Link>Schedules</Link>
    <button className="btn flex items-center justify-center">
    <span>0</span> Coins <img src={dollarLogo}/>
    </button>
  </div>
</nav>
    );
};

export default Navbar;