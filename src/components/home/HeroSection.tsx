import heroFood from '../../assets/food.png'
import { Search } from 'lucide-react'
function HeroSection(){
    return(
        <section>
<div className="max-w-7xl mx-auto px-6 py-16">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
<div>
 <p className="text-sm font-semibold tracking-widest text-[#CB5B57] uppercase mb-4">
  YOUR NEXT FAVORITE MEAL STARTS HERE
</p>
<h1 className="text-4xl md:text-6xl font-bold text-[#252923] leading-tight mb-6">
  Discover recipes.
  <span className="text-[#CB5B57]"> Find your flavor.</span>
</h1>
<p className="text-lg text-[#252923]/70 leading-relaxed mb-8 max-w-lg">
  Explore delicious recipes from around the world, discover new
  flavors, and find inspiration for your next meal.
</p>
<form>
        <Search size={20} className=""/>
        <div className="flex items-center gap-3">
            
            <input type="text" placeholder="search receipes, ingredients...."/>
            <button type="submit">Search</button>
        </div>
    </form>
</div>

<img src={heroFood} className=" w-200 h-90 object-cover  -translate-y-6"/>
    </div>
    
</div>
        </section>
    )
}
export default HeroSection