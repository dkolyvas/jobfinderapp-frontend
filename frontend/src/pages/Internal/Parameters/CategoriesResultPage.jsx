import { useState, useEffect } from "react";
import { useLoaderData, useNavigate, useSearchParams } from "react-router";
import { apipaths, get } from "../../../util/http";
import Button from "../../../UI/Button";
import CategoryEditForm from "../../../components/Parameters/CategoryEditForm";
import CategoryRemoveForm from "../../../components/Parameters/CategoryRemoveForm";
import ErrorMessage from "../../../UI/ErrorMessage";

export default function CategoriesResultPage(){
    const loaderData = useLoaderData();
    const [searchParams, setSearchParams] =useSearchParams()
    const [categories, setCategories] = useState([])
    const [editParams, setEditParams]= useState({id: undefined, mode : "none"})
    const sort = searchParams.get("sort")
    useEffect(()=>{
        if(loaderData.categories) setCategories(loaderData.categories)
    },[loaderData])
    



    function addCategory(category){
        setCategories(oldState =>{
            const newState = [...oldState]
            newState.push(category)
            return newState
        })
        stopEdit()
    }

    function removeCategory(id){
        setCategories(oldState =>{
            const newState = [...oldState]
            const index = newState.findIndex(c => c.id === id)
            newState.splice(index, 1)
            return newState

        })
        stopEdit()
    }

    function updateCategory(category){
        setCategories(oldState =>{
            const newState = [...oldState]
            const index = newState.findIndex(c => c.id === category.id)
            newState.splice(index, 1, category)
            return newState

        })
        stopEdit()
    }

    function startEdit(id, mode){
        setEditParams({id, mode})
    }

    function stopEdit(){
        setEditParams({id:undefined, mode: "none"})
    }

    return (
        <div>
            <div>
                <Button buttonType="standard" type="button" onClick={()=>startEdit(-1, "add")}>Add New</Button>
                {editParams.mode === "add" && <CategoryEditForm sort={sort} notifyAdd={addCategory} cancelEdit={stopEdit}/>}
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Category Name</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                {categories.map(category =>(
                    <>
                    <tr>
                        <td className="text-start">{category.name}</td>
                        <td>
                            <Button buttonType="min" type="button" onClick={()=>startEdit(category.id, "update")}>Update</Button>
                            <Button buttonType="min-cancel" type="button" onClick={()=>startEdit(category.id, "delete")}>Replace</Button>
                        </td>
                    </tr>
                    {(editParams.id == category.id && editParams.mode === "update") &&
                        <tr>
                            <td colSpan="2">
                            <CategoryEditForm sort={sort} category={category} notifyUpdate={updateCategory} cancelEdit={stopEdit}/>
                            </td>
                        </tr> }
                    {(editParams.id == category.id && editParams.mode === "delete") &&
                        <tr>
                            <td colSpan="2">
                            <CategoryRemoveForm id={category.id} sort={sort} notifyRemove={removeCategory} cancelEdit={stopEdit}/>
                            </td>
                        </tr>}
                    </>
                    
                ))}
                </tbody>
            </table>
            {loaderData && loaderData.error && <ErrorMessage message={loaderData.error}/>}
        </div>
    )

}

export async function categoriesLoader({params, request}){
    const searchParams = new URL(request.url).searchParams
    const sort = searchParams.get("sort")
    if(!sort) return undefined
    const apiAddress = apipaths.getSkillCategories + sort
    try{
        const data = await get(apiAddress);
        return {categories: data}
    }
    catch(err){
        return {error: err.message}
    }
}