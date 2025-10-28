import { NavLink, Outlet } from "react-router";

export default function ParametersPage(){
    return(
        <div className = "flex flex-row">
            <div className="bg-violet-900 text-stone-200 h-screen w-40">
                <ul>
                    <li><NavLink className="m-3 block border-stone-200 w-full" to="categories">Categories</NavLink></li>
                    <li><NavLink className="m-3 block border-stone-200 w-full" to="subcategories">Subcategories</NavLink></li>
                    <li><NavLink className="m-3 block border-stone-200 w-full" to="levels">Levels</NavLink></li>
                    <li><NavLink className="m-3 block border-stone-200 w-full" to="regions">Regions</NavLink></li>
                    <li><NavLink className="m-3 block border-stone-200 w-full" to="subscription-types">Subscription Types</NavLink></li>
                </ul>
            </div>
            <Outlet/>
        </div>
    )
}