import { useState } from "react";
import { Outlet, useNavigate } from "react-router";
import SkillSortSelect from "../../../components/Common/SkillSortSelect";
import CategorySelect from "../../../components/Common/CategorySelect";
import SubcategorySelect from "../../../components/Common/SubcategorySelect";
import Button from "../../../UI/Button";
import ErrorMessage from "../../../UI/ErrorMessage";
import { apipaths } from "../../../util/http";

export default function LevelsPage(){

    const navigate = useNavigate()
    const [filter, setFilter]= useState({sort: "0", category: undefined, subcategory: undefined})
    const [error, setError] = useState()
    
    function setSort(event){
        setFilter(oldState =>{
            const newState = {...oldState, sort: event.target.value, category: '-1'}
            return newState
        })
    }

    function setCategory(event){
        let selection = event.target.value
        if(selection == -1) selection = undefined
        setFilter(oldState =>{
            const newState = {...oldState, category: selection}
            return newState
        })
    }

    function setSubcategory(event){
        let selection = event.target.value
        if(selection == -1) selection = undefined
        setFilter(oldState => {
            const newState = {...oldState, subcategory: selection}
            return newState
        })
    }

    function submitSearch(event){
        event.preventDefault()
        let routepath
        if(filter.subcategory) routepath = `?subcategory=${filter.subcategory}`
        else if(filter.category) routepath = `?category=${filter.category}`
        else if(filter.sort) routepath = `?sort=${filter.sort}`
        else return
        navigate('results' + routepath)
    }


    return (
        <div>
            <form onSubmit={submitSearch}>
                <span>Find levels for Skills with:</span>
                <SkillSortSelect onChange={setSort} label="Type:" defaultValue = "0" />
                <CategorySelect label="Category:" name="category" sort={filter.sort} standalone={true}
                setError={setError} onChange={setCategory}/>
                <SubcategorySelect label="Specification: " name="subcategory" selectedCategory={filter.category}
                standalone={true} setError={setError} onChange={setSubcategory}/>
                <Button buttonType="standard">Search</Button>
            </form>
            <Outlet/>
            {error && <ErrorMessage message={error}/>}
        </div>
    )
}