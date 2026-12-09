import {Link} from 'react-router-dom'

import logo from '../../assets/logo.png'
function Navbar(){
    return(
   <header className="bg-[#FAF8F2] border-b border-[#cb5b57]/10">
    <nav className="flex items-center justify-between max-w-7xl mx-auto px-6 py-6">
<Link to="/">
<img src={logo} className="w-35 h-15 object-contain" alt="FlavorMap" />
</Link>
<div className="flex items-center gap-6 text-[#252923] text-sm transition-colors hover:text-[#CB5B57] ">
    <Link to="/">Home</Link>
    <Link to="/discover">Discover</Link>
    <Link to="/categories">Categories</Link>
    <Link to="/meal-planner">Meal Planner</Link>
    <Link to="/favorites">Favorites</Link>
    <Link to="/Login" className="bg-[#CB5B57] text-white px-5 py-2 rounded-full hover:bg-[#b84e4a]">Sign in</Link>
</div>
    </nav>
   </header>
    )
}
export default Navbar