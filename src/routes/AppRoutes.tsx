import { Routes, Route } from 'react-router-dom'
import FavoritesPage from '../pages/FavoritesPage'
import MealPlannerPage from "../pages/MealPlannerPage"

import MainLayout from '../components/layout/MainLayout'
import CategoriesPage from "../pages/CategoriesPage"
import HomePage from '../pages/HomePage'
import DiscoverPage from '../pages/DiscoverPage'
import CategoryRecipesPage from "../pages/CategoryRecipesPage"
import RecipeDetailsPage from '../pages/RecipeDetailsPage'

function AppRoutes() {
    return (
        <Routes>

            <Route element={<MainLayout />}>
   
                <Route path="/" element={<HomePage />} />
<Route path="/categories" element={<CategoriesPage />} />
                <Route path="/discover" element={<DiscoverPage />} />
<Route
  path="/categories/:categoryName"
  element={<CategoryRecipesPage />}
/>
<Route path="/favorites" element={<FavoritesPage />} />
                <Route
                    path="/recipes/:id"
                    element={<RecipeDetailsPage />}
                />
<Route
    path="/meal-planner"
    element={<MealPlannerPage />}
/>
            </Route>

        </Routes>
    )
}

export default AppRoutes