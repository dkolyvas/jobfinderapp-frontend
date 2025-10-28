import { Outlet, useNavigate } from "react-router"
import SkillSortSelect from "../../../components/Common/SkillSortSelect";
import CategorySelect from "../../../components/Common/CategorySelect"
import { useState } from "react";
import Button from "../../../UI/Button";
import ErrorMessage from "../../../UI/ErrorMessage";

export default function SubcategoriesPage(){
    const navigate = useNavigate();
    const [error, setError]= useState()
    const [sort, setSort] = useState()

    function sortChanged(event){
        setSort(event.target.value)
    }

    function searchUnchecked(){
        navigate("results?unchecked=true")
    }

    function submitSearch(event){
        event.preventDefault()
        const fd = new FormData(event.target)
        const category = fd.get("category")
        if(category) navigate(`results?category=${category}`)
    }
    
    return(
        <div>
            <form onSubmit={submitSearch}>
                <SkillSortSelect label="Type of skill" name="skill" onChange={sortChanged}/>
                {sort && <CategorySelect sort={sort} standalone={true} label="Category" name="category" setError={setError}/>}
                <Button buttonType="standard">Search</Button> 
                <Button buttonType="standard" type="button" onClick={searchUnchecked}>Show Uncheceked</Button>
                
            </form>
            <Outlet/>
            {error && <ErrorMessage message={error}/>}
        </div>
    )
}