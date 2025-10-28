import { useState } from "react";
import { Outlet, useLoaderData, useNavigate, useSearchParams } from "react-router";
import { apipaths, get } from "../../../util/http";
import SkillSortSelect from "../../../components/Common/SkillSortSelect";
import Button from "../../../UI/Button";

export default function CategoriesPage(){
    
    const navigate = useNavigate()
    
    


    

    function submitSearchCategories(event){
        event.preventDefault();
        const formData = new FormData(event.target)
        const sort = formData.get("sort")
        if(sort){
            navigate(`results?sort=${sort}`)
        }
    }


    return (
        <div>
            <form onSubmit={submitSearchCategories}>
                <SkillSortSelect label="Type of skill" name="sort"/>
                <Button buttonType="standard">Search categories</Button>
            </form>
            <Outlet/>
        </div>
    )
}


